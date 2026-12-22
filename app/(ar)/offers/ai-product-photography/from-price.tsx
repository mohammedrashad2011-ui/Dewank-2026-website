"use client";

import { resolveCurrentOfferPrice, type OfferPriceKey } from "../offer-pricing";
import { useLocalizedOfferCountry } from "../use-offer-price";
import type { Locale } from "./studio-data";

/** The current price of a package inside running text, from the same quote and country delay as the package cards. */
export function FromPrice({ offerKey = "ai-photo-essential", locale }: { offerKey?: OfferPriceKey; locale: Locale }) {
  const quote = resolveCurrentOfferPrice(offerKey, useLocalizedOfferCountry(locale === "en" ? 6500 : 2200));
  const amount = new Intl.NumberFormat(locale, { numberingSystem: "latn", maximumFractionDigits: 0 }).format(quote.amount);
  return <bdi className="aipp-from-price">{amount} {locale === "ar" ? quote.currencyLabel : quote.currency}</bdi>;
}
