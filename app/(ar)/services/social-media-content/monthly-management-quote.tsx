"use client";

import type { SocialManagementTier } from "../../offers/offer-pricing";

import type { ReactNode } from "react";
import { useLocalizedOfferCountry } from "../../offers/use-offer-price";
import { whatsappHref } from "../../../(en)/en/_en/lib/site";
import { monthlyManagementQuote } from "./monthly-management-pricing";

export function MonthlyManagementQuote({ locale, tier, planName, children }: { locale: "ar" | "en"; tier: SocialManagementTier; planName: string; children: ReactNode }) {
  const country = useLocalizedOfferCountry();
  const { priceText, message, cta } = monthlyManagementQuote(country, locale, tier, planName);
  return (
    <>
      <p className="sm-path-price">{priceText}</p>
      {children}
      <a className="button primary offer-consultation-cta" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" aria-label={`${cta}: ${planName}`}>{cta} <span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span></a>
    </>
  );
}
