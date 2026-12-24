// Who takes the payment. NAME_GIFT_PAYMENTS=xpay chooses XPay; without it the shop uses PayPal.
// The routes and pages ask here, so they do not need to know which one is on.
import * as paypal from "./paypal.mjs";
import * as xpay from "./xpay.mjs";

const providers = { paypal, xpay };
export { PaymentError } from "./paypal.mjs";

/** The chosen provider's name. The pages use it for their wording, also while the shop is closed. */
export const paymentProvider = (env = process.env) => env.NAME_GIFT_PAYMENTS === "xpay" ? "xpay" : "paypal";

/** Checkout settings, or null when the shop is closed. */
export function shopSettings(env = process.env) {
  const settings = providers[paymentProvider(env)].shopSettings(env);
  return settings && { provider: paymentProvider(env), hook: null, ...settings };
}
export const isOrderId = (settings, value) => providers[settings.provider].isOrderId(value);
export const createOrder = (settings, order, options) => providers[settings.provider].createOrder(settings, order, options);
export const captureOrder = (settings, orderId, options) => providers[settings.provider].captureOrder(settings, orderId, options);
