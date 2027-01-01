export type LocalPrice = {
  amount: number;
  currencyLabel: string;
};

export type OfferPriceConfig = {
  prices: Record<string, LocalPrice>;
  initial: LocalPrice;
  fallback: LocalPrice;
};

const gcc = (sa: number, bh: number, kw: number, fallback: number): OfferPriceConfig => ({
  prices: {
    SA: { amount: sa, currencyLabel: "ريال سعودي" },
    AE: { amount: sa, currencyLabel: "درهم إماراتي" },
    BH: { amount: bh, currencyLabel: "دينار بحريني" },
    KW: { amount: kw, currencyLabel: "دينار كويتي" },
    QA: { amount: sa, currencyLabel: "ريال قطري" },
    OM: { amount: bh, currencyLabel: "ريال عُماني" },
  },
  initial: { amount: sa, currencyLabel: "ريال سعودي" },
  fallback: { amount: fallback, currencyLabel: "دولار أمريكي" },
});

export const offerPricing = {
  "30-day-content-package": gcc(790, 79, 65, 210),
  // Video packages: fixed-scope pilot prices; no live FX conversion.
  "video-edit": gcc(990, 99, 82, 265),
  "video-ai": gcc(1290, 129, 107, 345),
  "video-ads": gcc(1890, 189, 156, 505),
  "landing-page-package": gcc(1490, 149, 125, 399),
  "landing-page-package-full": gcc(1890, 189, 159, 505),
  "seo-audit": gcc(490, 49, 39, 130),
  "brand-naming": gcc(490, 49, 39, 130),
  "whatsapp-automation-starter": gcc(890, 89, 73, 235),
  "mini-visual-identity": gcc(1190, 119, 99, 318),
  // Brand naming + essential visual identity bundle, approved by the owner 2026-11-19 (less than 490 + 1,190 separately).
  "name-identity-bundle": gcc(1490, 149, 125, 399),
  "google-ads-launch": gcc(790, 79, 65, 211),
  "instagram-14-day-upgrade": gcc(590, 59, 49, 158),
  "small-business-website": gcc(1990, 199, 165, 530),
  "cro-snapshot": gcc(290, 29, 23, 79),
  "cro-audit": gcc(590, 59, 49, 159),
  "cro-growth-diagnostic": gcc(1190, 119, 99, 319),
  // AI product photography. SAR figures are owner-approved. Non-SAR amounts follow the existing market ratios and were
  // finalised under the owner's delegation on 2026-12-09 (see docs/projects/ai-product-photography/campaign-expiry.md).
  "ai-photo-essential": gcc(490, 49, 39, 130),
  "ai-photo-signature": gcc(990, 99, 82, 265),
  "ai-photo-campaign": gcc(1990, 199, 165, 530),
} as const satisfies Record<string, OfferPriceConfig>;

// One-time setups with one fixed price, outside the seasonal promotion: they never show a saving or a later price.
const setupPricing = {
  "claude-insights": gcc(1490, 149, 125, 399),
  "claude-priorities": gcc(2490, 249, 207, 665),
  "claude-execution": gcc(6450, 645, 535, 1720),
  // Online store packages, proposed to the owner on 2026-12-23. Non-SAR amounts follow the ratios used above.
  "store-start": gcc(1490, 149, 125, 399),
  "store-sell": gcc(2490, 249, 207, 665),
  "store-launch": gcc(3990, 399, 333, 1065),
} as const satisfies Record<string, OfferPriceConfig>;
type SetupKey = keyof typeof setupPricing;
export type OfferPriceKey = keyof typeof offerPricing | SetupKey;
function isSetup(key: OfferPriceKey): key is SetupKey {
  return Object.hasOwn(setupPricing, key);
}

// Monthly service follows the same fixed market table as other prices, but has no promotional deadline.
export const socialManagementTiers = ["presence", "growth", "acquisition"] as const;
export type SocialManagementTier = typeof socialManagementTiers[number];
const monthlySocialManagementPricing = {
  presence: gcc(1950, 195, 160, 520),
  growth: gcc(3450, 345, 285, 920),
  acquisition: gcc(5450, 545, 450, 1455),
} satisfies Record<SocialManagementTier, OfferPriceConfig>;

export function resolveMonthlySocialManagementPrice(country: string | null, tier: SocialManagementTier) {
  const market = normalizeOfferCountry(country);
  return { ...marketPrice(monthlySocialManagementPricing[tier], market), currency: marketCurrency(market) };
}

export function getOfferPriceConfig(key: OfferPriceKey): OfferPriceConfig {
  return isSetup(key) ? setupPricing[key] : offerPricing[key];
}

/**
 * Year-end campaign. The approved SAR prices are explicit; the other market prices
 * below are proposed fixed amounts, preserving the existing local pricing ratios
 * (whole units for BH/OM and KW, nearest 5 for USD). No exchange-rate API.
 * This table and offerPricing are the only sources of package amounts.
 *
 * Integration gate: the legacy exports above deliberately still return the current
 * amounts until ALL display, message, metadata and cache paths use the same quote.
 * Do not publish/merge a partially integrated campaign.
 */
export const offerFuturePricing = {
  "30-day-content-package": gcc(970, 97, 80, 260),
  "video-edit": gcc(1270, 127, 105, 340),
  "video-ai": gcc(1670, 167, 139, 445),
  "video-ads": gcc(2470, 247, 204, 660),
  "landing-page-package": gcc(1740, 174, 146, 465),
  "landing-page-package-full": gcc(2240, 224, 188, 600),
  "seo-audit": gcc(650, 65, 52, 170),
  "brand-naming": gcc(690, 69, 55, 185),
  "whatsapp-automation-starter": gcc(1170, 117, 96, 310),
  "mini-visual-identity": gcc(1470, 147, 122, 395),
  "name-identity-bundle": gcc(1870, 187, 157, 500),
  "google-ads-launch": gcc(1070, 107, 88, 285),
  "instagram-14-day-upgrade": gcc(740, 74, 61, 200),
  "small-business-website": gcc(2470, 247, 205, 660),
  "cro-snapshot": gcc(390, 39, 31, 105),
  "cro-audit": gcc(770, 77, 64, 210),
  "cro-growth-diagnostic": gcc(1470, 147, 122, 395),
  // Regular prices from the master specification (SAR 690 / 1,390 / 2,790). Non-SAR values finalised 2026-12-09 (same ratios).
  "ai-photo-essential": gcc(690, 69, 55, 185),
  "ai-photo-signature": gcc(1390, 139, 115, 370),
  "ai-photo-campaign": gcc(2790, 279, 231, 745),
} as const satisfies Record<keyof typeof offerPricing, OfferPriceConfig>;

export const yearEndOffer = {
  endDate: "2026-12-31",
  // Exclusive end: midnight on 1 January in Asia/Riyadh.
  endsAt: "2027-01-01T00:00:00+03:00",
  timeZone: "Asia/Riyadh",
} as const;

export function isYearEndOfferActive(at: number): boolean {
  if (!Number.isFinite(at)) throw new RangeError("Invalid quote timestamp");
  return at < Date.parse(yearEndOffer.endsAt);
}

function marketPrice(config: OfferPriceConfig, country: string | null): LocalPrice {
  if (!country) return config.initial;
  const code = country.trim().toUpperCase();
  return Object.prototype.hasOwnProperty.call(config.prices, code)
    ? config.prices[code]
    : config.fallback;
}

/** Explicit time input lets server, client and tests share a consistent quote. */
export function getOfferQuote(key: OfferPriceKey, country: string | null, at: number) {
  const normalized = normalizeOfferCountry(country);
  const campaignPrice = marketPrice(getOfferPriceConfig(key), normalized);
  // Owner decision, 1 January 2027: brand naming keeps its campaign price; its offerFuturePricing row is not used.
  const keepsPrice = isSetup(key) || key === "brand-naming";
  const futurePrice = keepsPrice ? campaignPrice : marketPrice(offerFuturePricing[key as keyof typeof offerFuturePricing], normalized);
  const active = !isSetup(key) && isYearEndOfferActive(at);
  const price = active ? campaignPrice : futurePrice;
  const savings = active ? futurePrice.amount - campaignPrice.amount : 0;
  return {
    ...price,
    currency: marketCurrency(normalized),
    active,
    futureAmount: futurePrice.amount,
    savings,
    savingsPercent: active ? Math.round(savings / futurePrice.amount * 100) : 0,
    endDate: yearEndOffer.endDate,
  };
}

/** Shared market selection, deliberately pinned to current pricing until the release gate is complete. */
export function normalizeOfferCountry(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const code = value.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(code) ? code : null;
}

const marketCurrencyCodes: Record<string, string> = { SA: "SAR", AE: "AED", BH: "BHD", KW: "KWD", QA: "QAR", OM: "OMR" };

function marketCurrency(country: string | null): string {
  return country ? (marketCurrencyCodes[country] ?? "USD") : "SAR";
}

/** The integration gate keeps every reader on the same campaign snapshot.
 * Switch to a request-scoped timestamp only after SSR, cache and hydration tests pass.
 */
export function resolveCurrentOfferPrice(key: OfferPriceKey, country: string | null) {
  return getOfferQuote(key, country, getPricingSnapshotTime());
}

/** Bundle savings are distinct from campaign savings and use one market/time snapshot. */
export function getNameIdentityBundleSaving(country: string | null, at: number) {
  const bundle = getOfferQuote("name-identity-bundle", country, at);
  const naming = getOfferQuote("brand-naming", country, at);
  const identity = getOfferQuote("mini-visual-identity", country, at);
  const separate = naming.amount + identity.amount;
  return { separate, saving: separate - bundle.amount, currency: bundle.currency, currencyLabel: bundle.currencyLabel };
}

export type PricingSnapshot = "campaign" | "regular";

/** Pure snapshot selection for deterministic builds and tests. */
export function pricingSnapshotTime(snapshot: PricingSnapshot): number {
  const expiry = Date.parse(yearEndOffer.endsAt);
  if (snapshot === "campaign") return expiry - 1;
  if (snapshot === "regular") return expiry;
  throw new RangeError("Invalid pricing snapshot");
}

/** Public build-time setting is inlined by Next.js in both server and browser bundles.
 * Default is regular: the year-end campaign ended on 1 January 2027 (Asia/Riyadh).
 */
export function getPricingSnapshotTime(): number {
  const configured = process.env.NEXT_PUBLIC_DEWANK_PRICING_SNAPSHOT;
  if (configured === undefined || configured === "") return pricingSnapshotTime("regular");
  if (configured !== "campaign" && configured !== "regular") {
    throw new RangeError("Invalid NEXT_PUBLIC_DEWANK_PRICING_SNAPSHOT");
  }
  return pricingSnapshotTime(configured);
}
