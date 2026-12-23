import test from "node:test";
import assert from "node:assert/strict";
import { getOfferQuote, yearEndOffer } from "../app/(ar)/offers/offer-pricing.ts";
import { planCopy, planOrder, planPrice, productShare, stageCopy, storeOrder } from "../app/(ar)/offers/online-store/store-data.ts";

const deadline = Date.parse(yearEndOffer.endsAt);
for (const [market, currency, ...prices] of [
  [null, "SAR", 1490, 2490, 3990],
  ["AE", "AED", 1490, 2490, 3990],
  ["BH", "BHD", 149, 249, 399],
  ["KW", "KWD", 125, 207, 333],
  ["US", "USD", 399, 665, 1065],
]) {
  test(`Online store packages keep one price across the campaign end in ${market ?? "initial render"}`, () => {
    planOrder.forEach((plan, index) => {
      for (const at of [deadline - 1, deadline]) {
        const quote = getOfferQuote(planPrice[plan], market, at);
        assert.equal(quote.amount, prices[index]);
        assert.equal(quote.currency, currency);
        assert.equal(quote.savings, 0);
        assert.equal(quote.futureAmount, quote.amount);
      }
    });
  });
}

test("Online store copy is complete in both languages and never types a package price", () => {
  for (const locale of ["ar", "en"]) {
    const copy = planCopy[locale];
    assert.deepEqual(Object.keys(copy.plans), [...planOrder]);
    for (const row of copy.rows) assert.equal(row.values.length, planOrder.length);
    for (const store of storeOrder) assert.equal(stageCopy[locale].stores[store].products.length, productShare[store].length);
    assert.doesNotMatch(JSON.stringify([copy, stageCopy[locale]]), /1,?490|2,?490|3,?990|SAR|ريال/);
  }
  assert.equal(planCopy.ar.rows.length, planCopy.en.rows.length);
});
