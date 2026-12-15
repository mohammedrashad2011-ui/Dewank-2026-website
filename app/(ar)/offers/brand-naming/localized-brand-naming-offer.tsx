"use client";

import { useOfferPrice } from "../use-offer-price";
import { PromotionalPrice } from "../promotional-price";
import { StickyOfferBar } from "./sticky-offer-bar";
import { whatsappUrl } from "@/app/lib/whatsapp";

// Every CTA on the page builds its link here, so the wa.me URL that GTM's
// Just Links triggers match stays identical across the hero, the price block, the sticky bar and the final CTA.
function useBrandNamingWhatsAppHref() {
  const price = useOfferPrice("brand-naming");
  const text = `مرحبًا ديوانك، أرغب في بدء اختيار اسم تجاري لمشروعي، ومعرفة تفاصيل باقة الـ${price.formattedAmount} ${price.currencyLabel}.`;
  return { price, href: whatsappUrl(text) };
}

export function BrandNamingOfferPrice() {
  return <PromotionalPrice offerKey="brand-naming" />;
}

// Inline price for running text, using the same localized quote as the offer panel.
export function BrandNamingInlinePrice() {
  const price = useOfferPrice("brand-naming");
  return <b className="bn2-inline-price">{price.formattedAmount} {price.currencyLabel}</b>;
}

export function BrandNamingWhatsApp({ className, label, id }: { className: string; label: string; id?: string }) {
  const { href } = useBrandNamingWhatsAppHref();
  return <a id={id} className={className} href={href} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">←</span></a>;
}

export function BrandNamingStickyCta({ watchIds }: { watchIds: string[] }) {
  const { price, href } = useBrandNamingWhatsAppHref();
  return (
    <StickyOfferBar
      watchIds={watchIds}
      href={href}
      label="ابدأ اختيار اسمك"
      priceLabel="الباقة كاملة"
      price={`${price.formattedAmount} ${price.currencyLabel}`}
      arrow="←"
    />
  );
}
