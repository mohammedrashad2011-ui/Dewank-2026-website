"use client";

import { useOfferPrice } from "../use-offer-price";
import { StickyOfferBar } from "../brand-naming/sticky-offer-bar";
import "../offer-sticky-cta.css";
import { whatsappUrl } from "@/app/lib/whatsapp";
import { orderText } from "./site-order";

export function SmallWebsitePrice() {
  const price = useOfferPrice("small-business-website");
  return <div className="offer-price"><strong>{price.formattedAmount}</strong><span>{price.currencyLabel}</span></div>;
}

export function SmallWebsiteWhatsApp({ className, label, id }: { className: string; label: string; id?: string }) {
  const price = useOfferPrice("small-business-website");
  const href = whatsappUrl(orderText("ar", `${price.formattedAmount} ${price.currencyLabel}`));
  return <a id={id} className={className} href={href} target="_blank" rel="noreferrer">{label} <span>←</span></a>;
}

export function SmallWebsiteSticky({ watchIds }: { watchIds: string[] }) {
  const price = useOfferPrice("small-business-website");
  const href = whatsappUrl(orderText("ar", `${price.formattedAmount} ${price.currencyLabel}`));
  return (
    <div className="offer-sticky">
      <StickyOfferBar
        watchIds={watchIds}
        alwaysWhenHidden
        ctaMinVisibleRatio={0.5}
        href={href}
        label="ابدأ موقعك"
        priceLabel="الباقة كاملة من"
        price={`${price.formattedAmount} ${price.currencyLabel}`}
        arrow="←"
      />
    </div>
  );
}
