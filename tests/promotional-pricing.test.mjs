import test from "node:test";
import assert from "node:assert/strict";
import { offerPricing, offerFuturePricing, getOfferQuote, yearEndOffer, resolveCurrentOfferPrice, normalizeOfferCountry, getNameIdentityBundleSaving, getPricingSnapshotTime, pricingSnapshotTime } from "../app/(ar)/offers/offer-pricing.ts";

const expiry = Date.parse(yearEndOffer.endsAt);
const countries = [null, "SA", "AE", "BH", "KW", "QA", "OM", "US", "EG"];

test("all twenty packages have an approved current price and a future market price", () => {
  // 17 existing packages + 3 AI product photography tiers (preview only; see offer-pricing.ts).
  assert.equal(Object.keys(offerPricing).length, 20);
  assert.deepEqual(Object.keys(offerFuturePricing).sort(), Object.keys(offerPricing).sort());
  for (const key of Object.keys(offerPricing)) {
    for (const country of countries) {
      const before = getOfferQuote(key, country, expiry - 1);
      const after = getOfferQuote(key, country, expiry);
      const config = offerPricing[key];
      const original = country ? config.prices[country] ?? config.fallback : config.initial;
      assert.equal(before.amount, original.amount);
      assert.equal(before.currencyLabel, original.currencyLabel);
      assert.equal(before.active, true);
      assert.equal(before.savings, after.amount - before.amount);
      // Brand naming kept its price after the campaign (owner decision, 1 January 2027).
      assert.equal(before.savings > 0, key !== "brand-naming");
      assert.equal(before.savingsPercent, Math.round(before.savings / after.amount * 100));
      assert.equal(after.active, false);
      assert.equal(after.savings, 0);
      assert.equal(after.savingsPercent, 0);
      assert.equal(before.futureAmount, after.amount);
      assert.equal(before.currencyLabel, after.currencyLabel);
    }
  }
});

test("Riyadh midnight is the expiry boundary and naming keeps its price after it", () => {
  assert.equal(new Date(expiry).toISOString(), "2026-12-31T21:00:00.000Z");
  const quote = getOfferQuote("brand-naming", "SA", expiry - 1);
  assert.equal(quote.amount, 490);
  assert.equal(quote.futureAmount, 490);
  assert.equal(quote.savings, 0);
  assert.equal(quote.savingsPercent, 0);
  assert.equal(getOfferQuote("brand-naming", "SA", expiry).amount, 490);
  assert.equal(getOfferQuote("brand-naming", "EG", expiry - 1).amount, 130);
});

test("name and identity bundle remains cheaper than separate packages in every market", () => {
  for (const country of countries) {
    for (const at of [expiry - 1, expiry]) {
      assert.ok(getOfferQuote("name-identity-bundle", country, at).amount <
        getOfferQuote("brand-naming", country, at).amount +
        getOfferQuote("mini-visual-identity", country, at).amount);
    }
  }
});

test("shared localization preserves current amounts and currency across all packages and markets", () => {
  const codes = ["SAR", "SAR", "AED", "BHD", "KWD", "QAR", "OMR", "USD", "USD"];
  for (const key of Object.keys(offerPricing)) {
    countries.forEach((country, index) => {
      const current = resolveCurrentOfferPrice(key, country);
      const quote = getOfferQuote(key, country, getPricingSnapshotTime());
      assert.equal(current.amount, quote.amount);
      assert.equal(current.currencyLabel, quote.currencyLabel);
      assert.equal(current.currency, codes[index]);
    });
  }
});

test("country normalization and unsupported market fallback", () => {
  assert.equal(normalizeOfferCountry(" sa "), "SA");
  assert.equal(normalizeOfferCountry("invalid"), null);
  assert.equal(normalizeOfferCountry(null), null);
  assert.equal(resolveCurrentOfferPrice("brand-naming", " eg ").currency, "USD");
  assert.equal(resolveCurrentOfferPrice("brand-naming", " eg ").amount, getOfferQuote("brand-naming", "EG", getPricingSnapshotTime()).amount);
  assert.equal(resolveCurrentOfferPrice("brand-naming", null).currency, "SAR");
});

test("campaign and bundle savings remain independent at expiry", () => {
  for (const country of countries) {
    for (const at of [expiry - 1, expiry, expiry + 1]) {
      const bundle = getOfferQuote("name-identity-bundle", country, at);
      const savings = getNameIdentityBundleSaving(country, at);
      assert.equal(savings.separate - bundle.amount, savings.saving);
      assert.equal(savings.currency, bundle.currency);
      assert.ok(savings.saving > 0);
    }
  }
  assert.equal(getOfferQuote("brand-naming", " sa ", expiry).currency, "SAR");
  assert.equal(getOfferQuote("brand-naming", "EG", expiry).currency, "USD");
  assert.equal(getOfferQuote("brand-naming", "invalid", expiry).currency, "SAR");
});

test("build snapshot selects one consistent pricing epoch", () => {
  assert.equal(pricingSnapshotTime("campaign"), expiry - 1);
  assert.equal(pricingSnapshotTime("regular"), expiry);
  assert.throws(() => pricingSnapshotTime("invalid"), RangeError);
  const expected = process.env.NEXT_PUBLIC_DEWANK_PRICING_SNAPSHOT === "campaign" ? expiry - 1 : expiry;
  assert.equal(getPricingSnapshotTime(), expected);
  for (const key of Object.keys(offerPricing)) {
    for (const country of countries) {
      assert.deepEqual(resolveCurrentOfferPrice(key, country), getOfferQuote(key, country, expected));
    }
  }
});
