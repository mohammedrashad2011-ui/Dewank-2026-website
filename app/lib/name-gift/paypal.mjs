// PayPal checkout for Dewank Products. Payment happens on PayPal's own page, so no card detail ever reaches this site.
// The order is captured here, on the server, and files are released only for a completed payment of the exact price.
import { giftPrice } from "./catalog.mjs";

const LIVE = "https://api-m.paypal.com";
const SANDBOX = "https://api-m.sandbox.paypal.com";
const LOCAL = /^http:\/\/127\.0\.0\.1:\d{2,5}$/;

/** Checkout settings, or null when the shop is closed. Anything missing or odd keeps it closed. */
export function shopSettings(env = process.env) {
  const { NAME_GIFT_SALES, PAYPAL_API_BASE: base, PAYPAL_CLIENT_ID: id, PAYPAL_CLIENT_SECRET: secret, NAME_GIFT_SECRET: signing } = env;
  if (NAME_GIFT_SALES !== "true" || !id || !secret || !signing || signing.length < 32) return null;
  if (base !== LIVE && base !== SANDBOX && !LOCAL.test(base ?? "")) return null;
  const live = base === LIVE;
  // A Vercel preview must never take real money.
  if (live && env.VERCEL_ENV) return null;
  return { base, id, secret, signing, live };
}

export class PaymentError extends Error {
  constructor(code) { super(code); this.code = code; }
}

const tokens = new Map();

async function call(settings, path, { method = "GET", body, headers = {}, fetcher = fetch } = {}) {
  const cached = tokens.get(settings.id);
  let token = cached && cached.until > Date.now() ? cached.token : null;
  if (!token) {
    const response = await fetcher(`${settings.base}/v1/oauth2/token`, {
      method: "POST", body: "grant_type=client_credentials", signal: AbortSignal.timeout(12000), cache: "no-store",
      headers: { Authorization: `Basic ${Buffer.from(`${settings.id}:${settings.secret}`).toString("base64")}`, "Content-Type": "application/x-www-form-urlencoded" },
    });
    if (!response.ok) throw new PaymentError("unavailable");
    const data = await response.json();
    token = data.access_token;
    tokens.set(settings.id, { token, until: Date.now() + Math.max(0, (data.expires_in ?? 0) - 120) * 1000 });
  }
  const response = await fetcher(`${settings.base}${path}`, {
    method, signal: AbortSignal.timeout(20000), cache: "no-store", body: body ? JSON.stringify(body) : undefined,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", Prefer: "return=representation", ...headers },
  });
  if (response.status === 401) tokens.delete(settings.id);
  return { status: response.status, data: await response.json().catch(() => ({})) };
}

export const isOrderId = value => typeof value === "string" && /^[A-Z0-9]{10,24}$/.test(value);

/** Creates the order and returns the PayPal page where the buyer approves it. */
export async function createOrder(settings, { slug, style, spelling, title, returnUrl, cancelUrl, locale }, options = {}) {
  const amount = { currency_code: giftPrice.currency, value: giftPrice.amount };
  const { status, data } = await call(settings, "/v2/checkout/orders", {
    ...options, method: "POST",
    body: {
      intent: "CAPTURE",
      purchase_units: [{
        custom_id: `${slug}.${style}.${spelling}`, description: title, amount: { ...amount, breakdown: { item_total: amount } },
        items: [{ name: title, quantity: "1", category: "DIGITAL_GOODS", unit_amount: amount }],
      }],
      payment_source: { paypal: { experience_context: { brand_name: "Dewank", locale, shipping_preference: "NO_SHIPPING", user_action: "PAY_NOW", return_url: returnUrl, cancel_url: cancelUrl } } },
    },
  });
  const link = data.links?.find(entry => entry.rel === "payer-action" || entry.rel === "approve")?.href;
  if (status >= 300 || !isOrderId(data.id) || !link) throw new PaymentError("unavailable");
  const { protocol, hostname, origin } = new URL(link);
  const paypal = protocol === "https:" && (hostname === "paypal.com" || hostname.endsWith(".paypal.com"));
  if (!paypal && origin !== settings.base) throw new PaymentError("unavailable");
  return { id: data.id, url: link };
}

/** Takes the payment, or reads it again if it was already taken. Returns what was bought. */
export async function captureOrder(settings, orderId, options = {}) {
  if (!isOrderId(orderId)) throw new PaymentError("unknown_order");
  let { status, data } = await call(settings, `/v2/checkout/orders/${orderId}/capture`, { ...options, method: "POST", body: {} });
  const issue = data.details?.[0]?.issue;
  let first = status < 300;
  if (issue === "ORDER_ALREADY_CAPTURED") {
    ({ status, data } = await call(settings, `/v2/checkout/orders/${orderId}`, options));
    first = false;
  }
  if (issue === "INSTRUMENT_DECLINED") throw new PaymentError("declined");
  if (issue === "ORDER_NOT_APPROVED") throw new PaymentError("not_approved");
  if (status === 404) throw new PaymentError("unknown_order");
  if (status >= 300) {
    // PayPal's reason and its debug number, for the server log. Neither says anything about the buyer.
    console.error("[name-gift] PayPal did not take a payment:", status, issue ?? data.name ?? "no reason given", data.debug_id ?? "");
    // 422 is PayPal's own refusal: it was reached, and no money moved.
    throw new PaymentError(status === 422 ? "refused" : "unavailable");
  }
  const unit = data.purchase_units?.[0], capture = unit?.payments?.captures?.[0];
  if (capture?.status === "PENDING") throw new PaymentError("pending");
  if (capture?.status === "REFUNDED" || capture?.status === "PARTIALLY_REFUNDED") throw new PaymentError("refunded");
  const paid = data.status === "COMPLETED" && capture?.status === "COMPLETED"
    && capture.amount?.currency_code === giftPrice.currency && capture.amount?.value === giftPrice.amount;
  if (!paid) throw new PaymentError("not_paid");
  const [slug, style, spelling] = String(capture.custom_id ?? unit.custom_id ?? "").split(".");
  const email = data.payer?.email_address ?? data.payment_source?.paypal?.email_address ?? null;
  return { orderId, slug, style, spelling, email, first };
}
