import { getName, isApproved, isStyle, giftPath } from "@/app/lib/name-gift/catalog.mjs";
import { json, overLimit, readJson, shopSettings, trustedOrigin } from "@/app/lib/name-gift/http";
import { createOrder } from "@/app/lib/name-gift/payments.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Starts a purchase: creates the order and returns the payment page. No money moves here.
export async function POST(request: Request) {
  const settings = shopSettings();
  if (!settings) return json({ error: "closed" }, 503);
  const origin = trustedOrigin(request, settings.live);
  if (!origin) return json({ error: "forbidden" }, 403);
  if (overLimit("order", 30)) return json({ error: "busy" }, 429);
  const body = await readJson(request);
  const name = getName(body?.name as string, body?.spelling as string), style = body?.style as string;
  if (!name || !isStyle(style) || body?.agreed !== true) return json({ error: "invalid" }, 422);
  if (settings.live && !isApproved(name.slug)) return json({ error: "not_ready" }, 409);
  const arabic = body.locale === "ar", page = `${origin}${arabic ? "" : "/en"}${giftPath}`;
  try {
    const order = await createOrder(settings, {
      slug: name.slug, style, spelling: name.en, title: arabic ? `اسم ${name.en} بالخط العربي، ملفات رقمية` : `${name.en} in Arabic calligraphy, digital files`, arabic, locale: arabic ? "ar-EG" : "en-US",
      returnUrl: `${page}/download`, cancelUrl: `${page}?name=${encodeURIComponent(name.en)}&style=${style}&cancelled=1#order`,
    });
    return json({ url: order.url });
  } catch { return json({ error: "unavailable" }, 502); }
}
