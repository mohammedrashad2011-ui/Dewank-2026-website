import { deliver } from "@/app/lib/name-gift/delivery.mjs";
import { json, shopSettings } from "@/app/lib/name-gift/http";
import { captureOrder, PaymentError } from "@/app/lib/name-gift/payments.mjs";
import { readNotice } from "@/app/lib/name-gift/xpay.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// XPay calls this when a payment arrives. It is how a buyer who paid and closed the page still gets the files by email.
// Any answer other than a success makes XPay try again later.
export async function POST(request: Request) {
  const settings = shopSettings();
  if (settings?.provider !== "xpay" || !settings.hook) return json({ error: "closed" }, 503);
  if (Number(request.headers.get("content-length") ?? 0) > 200000) return json({ error: "too_large" }, 413);
  const raw = await request.text();
  let order: string | null;
  try { order = readNotice(settings, request.headers.get("xpay-signature"), raw); } catch { return json({ error: "forbidden" }, 400); }
  if (!order) return json({ received: true });
  try {
    const paid = await captureOrder(settings, order);
    const given = await deliver(settings, paid, settings.live ? "https://dewank.com" : new URL(request.url).origin, paid.locale === "ar" ? "ar" : "en");
    if (given && paid.email && !given.emailed) {
      console.error("[name-gift] A paid order could not be emailed:", order);
      return json({ error: "not_emailed" }, 503);
    }
  } catch (error) {
    if (!(error instanceof PaymentError) || error.code === "unavailable" || error.code === "pending") return json({ error: "unavailable" }, 503);
  }
  return json({ received: true });
}
