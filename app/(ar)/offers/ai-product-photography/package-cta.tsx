"use client";

import { resolveCurrentOfferPrice, type OfferPriceKey } from "../offer-pricing";
import { useLocalizedOfferCountry } from "../use-offer-price";

const whatsappNumber = "97339066649"; // same business number as the existing offer pages

type Props = { offerKey: OfferPriceKey; name: string; locale?: "ar" | "en"; placement?: "package_card" | "closing_band" };

// One whatsapp_click per click on the CTA. Only offer, package, placement, language, market, currency and the displayed
// amount are sent: no personal data, no message text, no query string.
function trackWhatsAppClick(p: { offerKey: string; placement: string; language: string; market: string; currency: string; amount: number }) {
  const win = window as Window & { dataLayer?: Record<string, unknown>[] };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({
    event: "whatsapp_click",
    offer_id: "ai-product-photography",
    package_id: p.offerKey,
    cta_placement: p.placement,
    language: p.language,
    market: p.market,
    currency: p.currency,
    displayed_price: p.amount,
    page_path: window.location.pathname,
  });
}

/**
 * WhatsApp CTA with the amount taken from the same market quote as the displayed price
 * (central offer-pricing.ts, same hook and delay as PromotionalPrice). The message never
 * shows a different amount from the card above it.
 */
export function PackageWhatsAppCta({ offerKey, name, locale = "ar", placement = "package_card" }: Props) {
  const country = useLocalizedOfferCountry(locale === "en" ? 6500 : 2200);
  const quote = resolveCurrentOfferPrice(offerKey, country);
  const ar = locale === "ar";
  const amount = new Intl.NumberFormat(locale, { numberingSystem: "latn", maximumFractionDigits: 0 }).format(quote.amount);
  const currency = ar ? quote.currencyLabel : quote.currency;
  const text = ar
    ? `مرحبًا ديوانك، أرغب في باقة ${name} للتصوير التجاري للمنتجات بسعر ${amount} ${currency}. نشاطي: `
    : `Hello Dewank, I would like the ${name} product photography package at ${amount} ${currency}. My business: `;
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  return (
    <a
      className="aipp-package-cta"
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackWhatsAppClick({ offerKey, placement, language: locale, market: country ?? "unknown", currency: quote.currency, amount: quote.amount })}
    >
      {ar ? "اطلب هذه الباقة عبر واتساب" : "Request this package on WhatsApp"}
    </a>
  );
}
