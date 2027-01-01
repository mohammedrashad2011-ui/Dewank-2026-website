import { giftPrice } from "./product.mjs";

/** Daily dollar rates, public and free with no key (github.com/fawazahmed0/exchange-api). The second address is its mirror. */
const sources = ["https://latest.currency-api.pages.dev/v1/currencies/usd.json", "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json"];

/**
 * The dollar price in Egyptian pounds at today's rate. The server asks again every 6 hours; the visitor's browser never
 * does. The page shows it as "about": the payment company sets the charged amount on its own page.
 */
export async function giftPounds(): Promise<number> {
  for (const source of sources) {
    try {
      const response = await fetch(source, { next: { revalidate: 21_600 }, signal: AbortSignal.timeout(4_000) } as RequestInit);
      const rate = response.ok ? (await response.json())?.usd?.egp : undefined;
      // A rate far outside what the pound trades at is a fault in the source, not a price to show.
      if (typeof rate === "number" && rate > 30 && rate < 200) return Math.round(Number(giftPrice.amount) * rate);
    } catch { /* try the mirror, then the stored amount */ }
  }
  return giftPrice.pounds;
}
