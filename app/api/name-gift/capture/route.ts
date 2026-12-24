import { getName, isStyle } from "@/app/lib/name-gift/catalog.mjs";
import { createDownloadToken, giftEmail, sendGiftEmail } from "@/app/lib/name-gift/delivery.mjs";
import { json, overLimit, readJson, shopSettings, trustedOrigin } from "@/app/lib/name-gift/http";
import { captureOrder, isOrderId, PaymentError } from "@/app/lib/name-gift/paypal.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Called when the buyer comes back from PayPal: takes the payment, then hands over the download link and emails it.
export async function POST(request: Request) {
  const settings = shopSettings();
  if (!settings) return json({ error: "closed" }, 503);
  const origin = trustedOrigin(request, settings.live);
  if (!origin) return json({ error: "forbidden" }, 403);
  if (overLimit("capture", 60)) return json({ error: "busy" }, 429);
  const body = await readJson(request);
  if (!isOrderId(body?.order)) return json({ error: "unknown_order" }, 422);
  try {
    const paid = await captureOrder(settings, body!.order as string);
    const name = getName(paid.slug, paid.spelling);
    if (!name || !isStyle(paid.style)) return json({ error: "not_paid" }, 409);
    const link = `/api/name-gift/download?t=${createDownloadToken(settings.signing, paid)}`;
    const emailed = paid.first && paid.email
      ? await sendGiftEmail(paid.email, giftEmail({ name, link: origin + link, orderId: paid.orderId, locale: body!.locale === "ar" ? "ar" : "en" }))
      : false;
    return json({ name: name.slug, spelling: name.en, arabic: name.ar, style: paid.style, link, order: paid.orderId, emailed, first: paid.first });
  } catch (error) {
    const code = error instanceof PaymentError ? error.code : "unavailable";
    return json({ error: code }, code === "unavailable" ? 502 : 409);
  }
}
