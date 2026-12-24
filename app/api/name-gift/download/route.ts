import { readDownloadToken } from "@/app/lib/name-gift/delivery.mjs";
import { json, overLimit, shopSettings } from "@/app/lib/name-gift/http";
import { buildPack } from "@/app/lib/name-gift/pack.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// The last few packs stay in memory, so a second click on the same link is instant.
const recent = new Map<string, Promise<Buffer>>();

export async function GET(request: Request) {
  const settings = shopSettings();
  if (!settings) return json({ error: "closed" }, 503);
  const paid = readDownloadToken(settings.signing, new URL(request.url).searchParams.get("t") ?? "");
  if (!paid) return json({ error: "This link is not valid or has expired. Write to hello@dewank.com with your PayPal order number and we will send a new one." }, 403);
  const key = `${paid.slug}.${paid.style}.${paid.spelling}`;
  let pack = recent.get(key);
  if (!pack) {
    if (overLimit("download", 20)) return json({ error: "Many downloads at once. Please try again in a minute." }, 429);
    pack = buildPack(paid.slug, paid.style, paid.spelling) as Promise<Buffer>;
    recent.set(key, pack);
    pack.catch(() => recent.delete(key));
    if (recent.size > 8) recent.delete(recent.keys().next().value!);
  }
  try {
    const zip = await pack;
    return new Response(new Uint8Array(zip), { headers: {
      "Content-Type": "application/zip", "Content-Length": String(zip.length), "Cache-Control": "private, no-store",
      "Content-Disposition": `attachment; filename="${paid.slug}-in-arabic-dewank.zip"`, "X-Robots-Tag": "noindex",
    } });
  } catch { return json({ error: "Something went wrong while preparing your files. Please try again." }, 500); }
}
