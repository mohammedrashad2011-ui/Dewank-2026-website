import assert from "node:assert/strict";
import test from "node:test";
import { monthlyManagementQuote } from "../app/(ar)/services/social-media-content/monthly-management-pricing.ts";

test("Saudi quote uses the same approved starting price in both languages and WhatsApp", () => {
  for (const locale of ["ar", "en"]) {
    const quote = monthlyManagementQuote("SA", locale);
    assert.match(quote.priceText, /3[,٬]450/);
    assert.ok(quote.message.includes(quote.priceText));
    assert.match(quote.priceText, locale === "ar" ? /ريال سعودي شهريًا/ : /SAR .* per month/);
  }
});

test("Unpriced and unresolved markets do not inherit the Saudi price", () => {
  for (const country of [null, "QA", "AE", "EG", "US"]) {
    for (const locale of ["ar", "en"]) {
      const quote = monthlyManagementQuote(country, locale);
      assert.doesNotMatch(quote.priceText + quote.message, /3[,٬]450|SAR|ريال سعودي/);
    }
  }
});
