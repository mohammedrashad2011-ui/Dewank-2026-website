// A stand-in for PayPal on this computer, for testing the whole purchase without an account and without money.
//   node scripts/name-gift/mock-paypal.mjs            listens on http://127.0.0.1:8899
// Start the site with PAYPAL_API_BASE=http://127.0.0.1:8899 (see README in this folder).
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";

const port = Number(process.env.MOCK_PAYPAL_PORT || 8899), base = `http://127.0.0.1:${port}`;
const orders = new Map();
const issue = (name, status = 422) => [status, { name: "UNPROCESSABLE_ENTITY", details: [{ issue: name }] }];
const view = order => ({ id: order.id, status: order.status, purchase_units: [{ ...order.unit, payments: order.capture ? { captures: [order.capture] } : undefined }], payer: order.capture ? { email_address: "buyer@example.com" } : undefined });

createServer(async (request, response) => {
  const url = new URL(request.url, base);
  let text = "";
  for await (const chunk of request) text += chunk;
  const send = (status, body) => { response.writeHead(status, { "Content-Type": "application/json" }); response.end(JSON.stringify(body)); };
  if (url.pathname === "/v1/oauth2/token") return send(200, { access_token: "test", expires_in: 3600 });
  if (url.pathname === "/v2/checkout/orders" && request.method === "POST") {
    const body = JSON.parse(text), id = "TEST" + randomBytes(6).toString("hex").toUpperCase().slice(0, 12);
    orders.set(id, { id, status: "PAYER_ACTION_REQUIRED", unit: body.purchase_units[0], back: body.payment_source.paypal.experience_context });
    return send(200, { id, status: "PAYER_ACTION_REQUIRED", links: [{ rel: "payer-action", href: `${base}/checkoutnow?token=${id}` }] });
  }
  const [, , , , id, action] = url.pathname.split("/");
  if (url.pathname.startsWith("/v2/checkout/orders/")) {
    const order = orders.get(id);
    if (!order) return send(404, { name: "RESOURCE_NOT_FOUND" });
    if (action !== "capture") return send(200, view(order));
    if (order.capture) return send(...issue("ORDER_ALREADY_CAPTURED"));
    if (order.status !== "APPROVED") return send(...issue("ORDER_NOT_APPROVED"));
    if (order.decline) return send(...issue("INSTRUMENT_DECLINED"));
    order.status = "COMPLETED";
    order.capture = { id: "CAP" + id, status: "COMPLETED", amount: { currency_code: order.unit.amount.currency_code, value: order.unit.amount.value }, custom_id: order.unit.custom_id };
    return send(201, view(order));
  }
  const order = orders.get(url.searchParams.get("token"));
  if (url.pathname === "/checkoutnow" && order) {
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return response.end(`<!doctype html><meta name="viewport" content="width=device-width"><title>Test payment</title><body style="font:18px/1.6 system-ui;max-width:420px;margin:12vh auto;padding:0 20px"><h1>Test payment</h1><p>This page stands in for PayPal. No money moves.</p><p><b>${order.unit.description.replace(/[<&]/g, "")}</b><br>${order.unit.amount.value} ${order.unit.amount.currency_code}</p><p><a id="pay" href="/approve?token=${order.id}">Pay</a> &nbsp; <a id="decline" href="/approve?token=${order.id}&decline=1">Pay with a card that fails</a> &nbsp; <a id="cancel" href="${order.back.cancel_url.replace(/&/g, "&amp;")}">Cancel</a></p>`);
  }
  if (url.pathname === "/approve" && order) {
    order.status = "APPROVED"; order.decline = url.searchParams.has("decline");
    response.writeHead(302, { Location: `${order.back.return_url}?token=${order.id}&PayerID=TESTPAYER` });
    return response.end();
  }
  send(404, {});
}).listen(port, "127.0.0.1", () => console.log(`Test payments on ${base}`));
