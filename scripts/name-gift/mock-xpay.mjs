// A stand-in for XPay on this computer, for testing the whole purchase without an account and without money.
//   node scripts/name-gift/mock-xpay.mjs            listens on http://127.0.0.1:8898
// Start the site with XPAY_API_BASE=http://127.0.0.1:8898 (see README in this folder).
// Set MOCK_XPAY_NOTICE to the site's notice address, and XPAY_WEBHOOK_SECRET, to receive signed notices as well.
import { createServer } from "node:http";
import { createHmac, randomBytes } from "node:crypto";

const port = Number(process.env.MOCK_XPAY_PORT || 8898), base = `http://127.0.0.1:${port}`, rate = 53.9;
const { MOCK_XPAY_NOTICE: notice, XPAY_WEBHOOK_SECRET: secret } = process.env;
const sessions = new Map(), safe = text => String(text).replace(/[<&"]/g, "");

async function tell(session) {
  if (!notice || !secret) return;
  const raw = JSON.stringify({ id: "evt_" + session.id, type: "checkout.session.completed", data: { object: session } }), t = Math.floor(Date.now() / 1000);
  const answer = await fetch(notice, { method: "POST", body: raw, headers: { "Content-Type": "application/json", "XPay-Signature": `t=${t},v1=${createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex")}` } }).catch(error => error);
  console.log("notice:", answer.status ?? answer.message);
}

createServer(async (request, response) => {
  const url = new URL(request.url, base);
  let text = "";
  for await (const chunk of request) text += chunk;
  const send = (status, body) => { response.writeHead(status, { "Content-Type": "application/json" }); response.end(JSON.stringify(body)); };
  const page = body => { response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); response.end(`<!doctype html><meta name="viewport" content="width=device-width"><title>Test payment</title><body style="font:18px/1.6 system-ui;max-width:420px;margin:12vh auto;padding:0 20px"><h1>Test payment</h1><p>This page stands in for XPay. No money moves.</p>${body}`); };
  const [, first, second, third] = url.pathname.split("/");
  if (first === "checkout" && second === "sessions") {
    if (!/^Bearer sk_test_/.test(request.headers.authorization ?? "")) return send(401, { error: { type: "authentication_error", code: "invalid_api_key" } });
    if (request.method === "GET") return sessions.has(third) ? send(200, sessions.get(third)) : send(404, { error: { code: "resource_missing" } });
    const body = JSON.parse(text), id = "cs_test_" + randomBytes(12).toString("hex"), item = body.lineItems[0], total = item.priceData.unitAmount * item.quantity;
    const session = { id, object: "checkout.session", status: "open", paymentStatus: "unpaid", livemode: false, currency: body.currency, amountTotal: total, metadata: body.metadata, url: `${base}/c/${id}`, paymentIntent: null, lineItems: [{ description: item.priceData.productData.name }],
      presentmentDetails: { presentmentAmount: Math.round(total * rate), presentmentCurrency: "EGP", exchangeRate: rate },
      afterCompletion: { type: "redirect", redirect: { url: body.afterCompletion.redirect.url.replace("{CHECKOUT_SESSION_ID}", id) } } };
    sessions.set(id, session);
    return send(201, session);
  }
  const session = sessions.get(second);
  if (first === "c" && session) return page(`<p><b>${safe(session.lineItems[0].description)}</b><br>${session.amountTotal / 100} ${session.currency}</p>${session.paymentIntent?.lastPaymentError ? `<p role="alert">The card was declined. Try another card.</p>` : ""}<p><a id="pay" href="/pay/${session.id}">Pay</a> &nbsp; <a id="decline" href="/decline/${session.id}">Pay with a card that fails</a> &nbsp; <a id="slow" href="/slow/${session.id}">Pay, confirmed 4 seconds late</a> &nbsp; <a id="close" href="/close/${session.id}">Pay and close the page</a></p><p>You'll be charged EGP ${session.presentmentDetails.presentmentAmount / 100}</p>`);
  const finish = () => { Object.assign(session, { status: "complete", paymentStatus: "paid", customer: { email: "buyer@example.com" }, paymentIntent: { status: "succeeded", latestCharge: { refunded: false, amountRefunded: 0 } } }); void tell(session); };
  const go = to => { response.writeHead(302, { Location: to }); response.end(); };
  if (!session) return send(404, {});
  if (first === "decline") { session.paymentIntent = { status: "requires_payment_method", lastPaymentError: { code: "card_declined" } }; return go(`/c/${session.id}`); }
  if (first === "slow") { session.paymentIntent = { status: "processing" }; setTimeout(finish, 4000); return go(session.afterCompletion.redirect.url); }
  if (first === "close") { finish(); return page("<p>Paid. The buyer never went back to the site.</p>"); }
  if (first === "pay") { finish(); return go(session.afterCompletion.redirect.url); }
  send(404, {});
}).listen(port, "127.0.0.1", () => console.log(`Test payments on ${base}`));
