"use client";

import { whatsappUrl } from "@/app/lib/whatsapp";
import { StickyOfferBar } from "../brand-naming/sticky-offer-bar";
import { resolveCurrentOfferPrice } from "../offer-pricing";
import { useLocalizedOfferCountry } from "../use-offer-price";
import "../offer-sticky-cta.css";
import { planCopy, planPrice, type Locale, type PlanKey } from "./store-data";

// WhatsApp links and prices of the online store offer. The amount in a message is always the amount shown on the page.

function useAmount(plan: PlanKey, locale: Locale) {
  const quote = resolveCurrentOfferPrice(planPrice[plan], useLocalizedOfferCountry(locale === "ar" ? 2200 : 6500));
  const amount = new Intl.NumberFormat("en", { maximumFractionDigits: 0 }).format(quote.amount);
  return { amount, currency: locale === "ar" ? quote.currencyLabel : quote.currency };
}

export function StorePrice({ plan, locale }: { plan: PlanKey; locale: Locale }) {
  const { amount, currency } = useAmount(plan, locale);
  return <span className="os-amount"><strong>{amount}</strong> <span>{currency}</span></span>;
}

/** Without a plan the message asks about the offer in general. */
function useOrderHref(locale: Locale, plan?: PlanKey) {
  const { amount, currency } = useAmount(plan ?? "start", locale);
  const name = plan ? planCopy[locale].plans[plan].message : "";
  if (locale === "ar") {
    return whatsappUrl(plan
      ? `مرحبًا ديوانك، أرغب في ${name} لإنشاء متجر إلكتروني بسعر ${amount} ${currency}. نشاطي: `
      : "مرحبًا ديوانك، أرغب في إنشاء متجر إلكتروني وأريد معرفة الباقة المناسبة. نشاطي: ");
  }
  return whatsappUrl(plan
    ? `Hello Dewank, I would like the online store ${name} at ${amount} ${currency}. My business is: `
    : "Hello Dewank, I would like to open an online store and know which package suits me. My business is: ");
}

type LinkProps = { locale: Locale; className: string; label: string; plan?: PlanKey; id?: string; masked?: boolean };

export function StoreOrderLink({ locale, className, label, plan, id, masked }: LinkProps) {
  const href = useOrderHref(locale, plan);
  return <a id={id} className={className} href={href} target="_blank" rel="noopener noreferrer"><bdi data-clarity-mask={masked ? "true" : undefined}>{label}</bdi> <span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span></a>;
}

export function StoreSticky({ locale, watchIds }: { locale: Locale; watchIds: string[] }) {
  const { amount, currency } = useAmount("start", locale);
  const href = useOrderHref(locale);
  return (
    <div className="offer-sticky">
      <StickyOfferBar watchIds={watchIds} alwaysWhenHidden ctaMinVisibleRatio={0.5} href={href}
        label={locale === "ar" ? "ابدأ متجرك" : "Start your store"} priceLabel={locale === "ar" ? "الباقات من" : "Packages from"}
        price={`${amount} ${currency}`} arrow={locale === "ar" ? "←" : "→"} />
    </div>
  );
}
