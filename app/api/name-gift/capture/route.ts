import { deliver } from "@/app/lib/name-gift/delivery.mjs";
import { json, overLimit, readJson, shopSettings, trustedOrigin } from "@/app/lib/name-gift/http";
import { captureOrder, isOrderId, PaymentError } from "@/app/lib/name-gift/payments.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Called when the buyer comes back from the payment page: makes sure of the payment, then hands over the download link and emails it.
export async function POST(request: Request) {
  const settings = shopSettings();
  if (!settings) return json({ error: "closed" }, 503);
  const origin = trustedOrigin(request, settings.live);
  if (!origin) return json({ error: "forbidden" }, 403);
  if (overLimit("capture", 60)) return json({ error: "busy" }, 429);
  const body = await readJson(request);
  if (!isOrderId(settings, body?.order)) return json({ error: "unknown_order" }, 422);
  try {
    const paid = await captureOrder(settings, body!.order as string);
    const given = await deliver(settings, paid, origin, body!.locale === "ar" ? "ar" : "en");
    return given ? json(given) : json({ error: "not_paid" }, 409);
  } catch (error) {
    const code = error instanceof PaymentError ? error.code : "unavailable";
    return json({ error: code }, code === "unavailable" ? 502 : 409);
  }
}
