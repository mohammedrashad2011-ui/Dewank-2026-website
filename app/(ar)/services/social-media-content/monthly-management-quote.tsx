"use client";

import type { ReactNode } from "react";
import { useLocalizedOfferCountry } from "../../offers/use-offer-price";
import { whatsappHref } from "../../../(en)/en/_en/lib/site";
import { monthlyManagementQuote } from "./monthly-management-pricing";

export function MonthlyManagementQuote({ locale, children }: { locale: "ar" | "en"; children: ReactNode }) {
  const country = useLocalizedOfferCountry();
  const { priceText, message, cta } = monthlyManagementQuote(country, locale);
  return (
    <>
      <p className="sm-path-price">{priceText}</p>
      {children}
      <a className="button primary offer-consultation-cta" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">{cta} <span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span></a>
    </>
  );
}
