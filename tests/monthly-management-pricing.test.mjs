import assert from "node:assert/strict";
import test from "node:test";
import { resolveMonthlySocialManagementPrice } from "../app/(ar)/offers/offer-pricing.ts";

test("Monthly management uses the site's fixed local market and USD fallback rules", () => {
  const rows = [
    ["SA", 3450, "SAR", "ريال سعودي"], ["QA", 3450, "QAR", "ريال قطري"],
    ["AE", 3450, "AED", "درهم إماراتي"], ["BH", 345, "BHD", "دينار بحريني"],
    ["KW", 285, "KWD", "دينار كويتي"], ["OM", 345, "OMR", "ريال عُماني"],
    ["EG", 920, "USD", "دولار أمريكي"], ["US", 920, "USD", "دولار أمريكي"],
    [null, 3450, "SAR", "ريال سعودي"], [" qa ", 3450, "QAR", "ريال قطري"],
  ];
  for (const [country, amount, currency, currencyLabel] of rows) {
    assert.deepEqual(resolveMonthlySocialManagementPrice(country), { amount, currency, currencyLabel }, country);
  }
});
