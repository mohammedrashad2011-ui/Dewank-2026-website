// XPay checkout for Dewank Products. The buyer pays by card on XPay's own page, so no card detail ever reaches this site.
// The price is in US dollars. XPay charges the card in Egyptian pounds and shows that amount before the buyer pays.
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { giftPrice } from "./catalog.mjs";
import { PaymentError } from "./paypal.mjs";

const API = "https://api.xpay.app";
const LOCAL = /^http:\/\/127\.0\.0\.1:\d{2,5}$/;
const PRODUCT = "arabic-name-gift";
const cents = Math.round(Number(giftPrice.amount) * 100);

/** Checkout settings, or null when the shop is closed. Anything missing or odd keeps it closed. */
export function shopSettings(env = process.env) {
  const { NAME_GIFT_SALES, XPAY_SECRET_KEY: secret, XPAY_WEBHOOK_SECRET: hook, NAME_GIFT_SECRET: signing } = env;
  const base = env.XPAY_API_BASE || API, mode = /^[sr]k_(live|test)_\w{8,}$/.exec(secret ?? "")?.[1];
  if (NAME_GIFT_SALES !== "true" || !mode || !signing || signing.length < 32) return null;
  if (base !== API && !LOCAL.test(base)) return null;
  const live = mode === "live", signed = /^whsec_\w{8,}$/.test(hook ?? "");
  // XPay's notice is what reaches a buyer who paid and closed the page, so real sales need it.
  if (live && (base !== API || env.VERCEL_ENV || !signed)) return null;
  // XPay's test cards are public. A test key works only in a preview build on this computer, or anyone could take the files.
  if (!live && (env.DEWANK_SITE_ENV !== "preview" || env.VERCEL_ENV)) return null;
  return { provider: "xpay", base, secret, signing, live, hook: signed ? hook : null };
}

async function call(settings, path, { method = "GET", body, fetcher = fetch } = {}) {
  const response = await fetcher(`${settings.base}${path}`, {
    method, signal: AbortSignal.timeout(20000), cache: "no-store", body: body ? JSON.stringify(body) : undefined,
    headers: { Authorization: `Bearer ${settings.secret}`, "Content-Type": "application/json", ...(method === "POST" ? { "Idempotency-Key": randomUUID() } : {}) },
  });
  const data = await response.json().catch(() => ({}));
  // XPay's reason and its request number, for the server log. Neither says anything about the buyer.
  if (!response.ok) console.error("[name-gift] XPay did not answer as expected:", response.status, data.error?.code ?? "no reason given", data.error?.param ?? "", data.request_id ?? "");
  return { status: response.status, data };
}

export const isOrderId = value => typeof value === "string" && /^cs_(?:test|live)_[\w-]{6,100}$/.test(value);

/** Opens a checkout and returns the XPay page where the buyer pays. */
export async function createOrder(settings, { slug, style, spelling, title, returnUrl, arabic }, options = {}) {
  const { status, data } = await call(settings, "/checkout/sessions", {
    ...options, method: "POST",
    body: {
      currency: giftPrice.currency, locale: arabic ? "ar" : "en", paymentMethodTypes: ["card"],
      lineItems: [{ quantity: 1, priceData: { currency: giftPrice.currency, unitAmount: cents, productData: { name: title } } }],
      // XPay puts the order number in place of the word in braces. There is no cancelUrl on purpose: with one, a declined
      // card would leave the page. Without it the buyer sees the reason there and can try another card.
      afterCompletion: { type: "redirect", redirect: { url: `${returnUrl}?session={CHECKOUT_SESSION_ID}` } },
      // Keeps the total at the advertised price, whatever the account's own fee settings are.
      feeConfig: { feesPassThrough: false, vatCollectionEnabled: false },
      metadata: { product: PRODUCT, slug, style, spelling, locale: arabic ? "ar" : "en" },
    },
  });
  if (status >= 300 || !isOrderId(data.id) || typeof data.url !== "string") throw new PaymentError("unavailable");
  const { protocol, hostname, origin } = new URL(data.url);
  if (!(protocol === "https:" && hostname === "checkout.xpay.app") && origin !== settings.base) throw new PaymentError("unavailable");
  return { id: data.id, url: data.url };
}

function readOrder(settings, data) {
  const { paymentIntent: payment, metadata = {} } = data, charge = payment?.latestCharge;
  if (metadata?.product !== PRODUCT) throw new PaymentError("unknown_order");
  if (data.paymentStatus !== "paid") {
    if (data.status === "expired") throw new PaymentError("not_approved");
    // A finished failure is certain. Anything else may still go through, and a buyer told "failed" would pay twice.
    throw new PaymentError(payment?.status === "requires_payment_method" && payment.lastPaymentError ? "declined" : "pending");
  }
  if (charge?.refunded || charge?.amountRefunded > 0) throw new PaymentError("refunded");
  if (data.livemode !== settings.live || data.currency !== giftPrice.currency || data.amountTotal !== cents) throw new PaymentError("not_paid");
  return { orderId: data.id, slug: metadata.slug, style: metadata.style, spelling: metadata.spelling, locale: metadata.locale, email: data.customer?.email ?? data.customerDetails?.email ?? null, first: true };
}

/** Asks XPay whether the order is paid. Returns what was bought. XPay takes the payment itself, so nothing is charged here. */
export async function captureOrder(settings, orderId, { wait = 2500, ...options } = {}) {
  if (!isOrderId(orderId)) throw new PaymentError("unknown_order");
  for (let last = false; ; last = true) {
    const { status, data } = await call(settings, `/checkout/sessions/${orderId}`, options);
    if (status === 404) throw new PaymentError("unknown_order");
    if (status >= 300) throw new PaymentError("unavailable");
    try { return readOrder(settings, data); } catch (error) {
      // Buyers often arrive a moment before the payment is confirmed. One more look, never a loop: XPay asks not to be polled.
      if (last || error.code !== "pending") throw error;
      await new Promise(resolve => setTimeout(resolve, wait));
    }
  }
}

/** The order number in a notice from XPay when it says a payment arrived. Null for other notices. Throws when the notice is not XPay's. */
export function readNotice(settings, header, raw, now = Date.now()) {
  const parts = Object.fromEntries(String(header ?? "").split(",").map(part => part.trim().split("="))), time = Number(parts.t);
  const expected = Buffer.from(createHmac("sha256", settings.hook).update(`${parts.t}.${raw}`).digest("hex")), given = Buffer.from(parts.v1 ?? "");
  if (!Number.isInteger(time) || Math.abs(now / 1000 - time) > 300 || expected.length !== given.length || !timingSafeEqual(expected, given)) throw new Error("not signed by XPay");
  const event = JSON.parse(raw), session = event.data?.object;
  const arrived = event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded";
  return arrived && session?.paymentStatus === "paid" && session.metadata?.product === PRODUCT ? session.id : null;
}
