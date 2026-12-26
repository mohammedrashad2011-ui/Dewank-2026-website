import { shopSettings } from "./payments.mjs";

export const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** The address the buyer is on: the live site, or this computer while testing without real money. */
export function trustedOrigin(request: Request, live: boolean) {
  const origin = request.headers.get("origin") ?? "";
  if (origin === "https://dewank.com" || origin === "https://www.dewank.com") return "https://dewank.com";
  if (!live && /^http:\/\/(localhost|127\.0\.0\.1):\d{2,5}$/.test(origin)) return origin;
  return null;
}

// A shared cap per minute for the whole site. It is a brake against floods, not a per-visitor limit.
const windows = new Map<string, { minute: number; hits: number }>();
export function overLimit(key: string, limit: number) {
  const minute = Math.floor(Date.now() / 60000), current = windows.get(key);
  if (!current || current.minute !== minute) { windows.set(key, { minute, hits: 1 }); return false; }
  current.hits += 1;
  return current.hits > limit;
}

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) return null;
  if (Number(request.headers.get("content-length") ?? 0) > 2048) return null;
  try {
    const text = await request.text();
    if (text.length > 2048) return null;
    const value = JSON.parse(text);
    return value && typeof value === "object" ? value : null;
  } catch { return null; }
}

export { shopSettings };
