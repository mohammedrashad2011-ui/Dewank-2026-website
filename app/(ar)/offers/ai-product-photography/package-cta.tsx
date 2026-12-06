"use client";

import { resolveCurrentOfferPrice, type OfferPriceKey } from "../offer-pricing";
import { useLocalizedOfferCountry } from "../use-offer-price";

const whatsappNumber = "97339066649"; // same business number as the existing offer pages

type Props = { offerKey: OfferPriceKey; name: string; locale?: "ar" | "en" };

/**
 * WhatsApp CTA with the amount taken from the same market quote as the displayed price
 * (central offer-pricing.ts, same hook and delay as PromotionalPrice). The message never
 * shows a different amount from the card above it.
 */
export function PackageWhatsAppCta({ offerKey, name, locale = "ar" }: Props) {
  const country = useLocalizedOfferCountry(locale === "en" ? 6500 : 2200);
  const quote = resolveCurrentOfferPrice(offerKey, country);
  const ar = locale === "ar";
  const amount = new Intl.NumberFormat(locale, { numberingSystem: "latn", maximumFractionDigits: 0 }).format(quote.amount);
  const currency = ar ? quote.currencyLabel : quote.currency;
  const text = ar
    ? `مرحبًا ديوانك، أرغب في باقة ${name} للتصوير بالذكاء الاصطناعي بسعر ${amount} ${currency}. نشاطي: `
    : `Hello Dewank, I would like the ${name} AI product photography package at ${amount} ${currency}. My business: `;
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  return (
    <a className="aipp-package-cta" href={href} target="_blank" rel="noreferrer">
      {ar ? "اطلب هذه الباقة عبر واتساب" : "Request this package on WhatsApp"}
    </a>
  );
}
