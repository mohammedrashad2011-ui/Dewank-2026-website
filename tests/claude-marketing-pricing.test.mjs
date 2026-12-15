import test from "node:test";
import assert from "node:assert/strict";
import { getOfferQuote, yearEndOffer } from "../app/(ar)/offers/offer-pricing.ts";

const tiers = ["claude-insights", "claude-priorities", "claude-execution"];
const deadline = Date.parse(yearEndOffer.endsAt);
for (const [market, currency, ...prices] of [
  [null, "SAR", 2250, 3950, 6450],
  ["SA", "SAR", 2250, 3950, 6450],
  ["AE", "AED", 2250, 3950, 6450],
  ["QA", "QAR", 2250, 3950, 6450],
  ["BH", "BHD", 225, 395, 645],
  ["OM", "OMR", 225, 395, 645],
  ["KW", "KWD", 187, 328, 535],
  ["US", "USD", 600, 1055, 1720],
]) {
  test(`Claude setup prices stay fixed across campaign expiry in ${market ?? "initial render"}`, () => {
    tiers.forEach((key, index) => {
      for (const at of [deadline - 1, deadline]) {
        const quote = getOfferQuote(key, market, at);
        assert.equal(quote.amount, prices[index]);
        assert.equal(quote.currency, currency);
        assert.equal(quote.active, false);
        assert.equal(quote.savings, 0);
        assert.equal(quote.futureAmount, quote.amount);
      }
    });
  });
}
