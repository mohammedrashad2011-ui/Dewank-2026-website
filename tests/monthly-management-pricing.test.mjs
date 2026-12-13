import assert from "node:assert/strict";
import test from "node:test";
import { getOfferQuote, pricingSnapshotTime, resolveMonthlySocialManagementPrice } from "../app/(ar)/offers/offer-pricing.ts";

test("Monthly management uses the site's fixed local market and USD fallback rules", () => {
  const rows = [
    ["SA", 3450, "SAR", "ريال سعودي"], ["QA", 3450, "QAR", "ريال قطري"],
    ["AE", 3450, "AED", "درهم إماراتي"], ["BH", 345, "BHD", "دينار بحريني"],
    ["KW", 285, "KWD", "دينار كويتي"], ["OM", 345, "OMR", "ريال عُماني"],
    ["EG", 920, "USD", "دولار أمريكي"], ["US", 920, "USD", "دولار أمريكي"],
    [null, 3450, "SAR", "ريال سعودي"], [" qa ", 3450, "QAR", "ريال قطري"],
  ];
  for (const [country, amount, currency, currencyLabel] of rows) {
    assert.deepEqual(resolveMonthlySocialManagementPrice(country, "growth"), { amount, currency, currencyLabel }, country);
  }
});

test("All tiers use the selected market", () => {
  const prices = (country) => ["presence", "growth", "acquisition"].map((tier) => {
    const p = resolveMonthlySocialManagementPrice(country, tier);
    return [p.amount, p.currency];
  });
  assert.deepEqual(prices("SA"), [[1950, "SAR"], [3450, "SAR"], [5450, "SAR"]]);
  assert.deepEqual(prices("QA"), [[1950, "QAR"], [3450, "QAR"], [5450, "QAR"]]);
  assert.deepEqual(prices("AE"), [[1950, "AED"], [3450, "AED"], [5450, "AED"]]);
  assert.deepEqual(prices("BH"), [[195, "BHD"], [345, "BHD"], [545, "BHD"]]);
  assert.deepEqual(prices("OM"), [[195, "OMR"], [345, "OMR"], [545, "OMR"]]);
  assert.deepEqual(prices("KW"), [[160, "KWD"], [285, "KWD"], [450, "KWD"]]);
  assert.deepEqual(prices("EG"), [[520, "USD"], [920, "USD"], [1455, "USD"]]);
});

test("One-time content delivery keeps its existing promotion and regular price", () => {
  const prices = ["campaign", "regular"].map((snapshot) =>
    getOfferQuote("30-day-content-package", "SA", pricingSnapshotTime(snapshot)).amount,
  );
  assert.deepEqual(prices, [790, 970]);
});
