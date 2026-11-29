import { offerPricing, getOfferQuote, yearEndOffer } from "../../app/(ar)/offers/offer-pricing.ts";
const expiry = Date.parse(yearEndOffer.endsAt);
const rows: string[] = ["| الباقة | الدولة/العملة | السعر الحالي | السعر المستقبلي | التوفير | النسبة |", "|---|---|---|---|---|---|"];
for (const key of Object.keys(offerPricing)) {
  for (const country of ["SA", "AE", "BH", "KW", "QA", "OM", "US"]) {
    const before = getOfferQuote(key, country, expiry - 1);
    const after = getOfferQuote(key, country, expiry);
    rows.push(`| ${key} | ${country} ${before.currency ?? ""} | ${before.amount} | ${after.amount} | ${before.savings} | ${before.savingsPercent}% |`);
  }
}
console.log(rows.join("\n"));
