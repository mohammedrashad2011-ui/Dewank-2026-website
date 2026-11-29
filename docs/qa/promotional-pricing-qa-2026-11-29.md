# Promotional pricing QA — PR #241

- Branch: feat/year-end-promotional-pricing
- Head commit: 2ee1c831b168c113582d6e8c8802eee5959e4679
- Date: 2026-11-29
- Status: IN PROGRESS (Batch 1 done; Batches 2–6 pending)

## Batch 1 — Central pricing integrity and localization
- Command: `node --test tests/promotional-pricing.test.mjs`
- Result: 7/7 pass, 0 fail.
- Covers: 17 package keys; 9 market inputs (null, SA, AE, BH, KW, QA, OM, US, EG) at expiry−1 and expiry; savings = future − current; percent rounding; zero savings after expiry; Riyadh expiry boundary = 2026-12-31T21:00:00Z (= 2027-01-01 00:00 UTC+3); bundle cheaper than separate packages; unsupported market falls back to USD; campaign/regular snapshot selection.
- Not yet covered: live rendered pages per locale (Batch 2–3), future non-SAR amounts approval (owner decision pending).

## Owner decisions open
- Future prices in non-SAR currencies: not yet confirmed as approved.

## Batches pending
2. Back navigation, WhatsApp, sticky CTA, tracking
3. Responsive design, pricing cards, FAQ
4. SEO and performance regression
5. Expiry and Hostinger staging dry run (no production change)
6. Final regression, then Phase 7 preview review

## Preview access
- Latest Vercel preview for head 864fa0d: https://dewank-2026-website-40eaueyaj-dewank-marketing.vercel.app
- Status: protected by Vercel Authentication (every path returns 302 to login). Not usable for automated QA without an authorized Vercel session.
- Fallback used: local production build of the same commit, served on port 3982 (`scripts/build-next.mjs`, then `next start`).

## Batch 2 — results (local build, browser pane)
- Saudi market (localStorage dewank_offer_country=SA), /offers/brand-naming: shows 490 ريال, future 690, savings 200. WhatsApp text states "باقة الـ490 ريال سعودي". PASS.
- Unknown/EG market: shows 130 USD. PASS (matches test expectation).
- Back navigation /offers → /offers/brand-naming → Back: first price element identical (16px, same colour) to a fresh load. PASS for this card only; other detail pages not yet checked.
- WhatsApp CTA click with navigation blocked: no dataLayer events recorded. INCONCLUSIVE — the local build and consent state (analytics off) may suppress events; needs a baseline comparison with main before any conclusion.

## Future-price table (commercial approval required)
- File: docs/qa/future-price-table-2026-11-29.md (17 packages × SA, AE, BH, KW, QA, OM, US).
- Flag for owner: several non-SAR amounts equal the SAR number (e.g. 790 SAR and 790 AED). Owner must confirm each currency value. No price was changed.

## Batch 2 — follow-up (local builds: PR head vs main)
- Consent accepted (analytics + advertising): WhatsApp CTA click on /offers/brand-naming produced 0 dataLayer events on PR head. Local build has no GTM loaded (vendors off outside production), so events are not observable here.
- Consent rejected: same result, 0 events.
- Baseline main (ddce16b, same local method): WhatsApp CTA also produced 0 dataLayer events with consent accepted. Conclusion: the missing event is NOT introduced by PR #241 (pre-existing or local-build limitation); not a regression.
- Price on main with dewank_offer_country=SA: shows fixed "130 دولار أمريكي". PR head shows 490 ريال for the same stored country. This is the intended localization change of PR #241, not a regression, but it confirms the Saudi price now differs from main.
- Not done in this pass: full back-navigation sweep over all offers in both languages, sticky CTA visibility at scroll positions, cookie banner UI interaction (accept/reject tested via stored consent only), and browser checks in Chromium/Firefox/WebKit.

## Batch 2 — completed sweep (local production build of head 3038ecc, browser pane)
- Back navigation, hub /offers (AR): all 11 offer links visited and returned. Hub price elements (font-size, colour, weight, text) identical after Back for all 11. Note: the first 5 AR offers (ai-video, brand-naming, 30-day, visual-identity, small-business) were checked with a single-element signature; the rest with the full hub-price signature. Re-run with full signature recommended.
- Back navigation, hub /en/offers (EN): all 11 offer links visited and returned. Full hub-price signature identical for all 11.
- Sticky CTA (AR brand-naming, mobile 375): present in DOM. Visibility at scroll positions not yet asserted.
- WhatsApp CTA: href text matches displayed package amount (SA: 490 ريال سعودي). Click tracking: 0 dataLayer events on both PR head and main → shared behaviour in this test environment, not a PR-specific regression. GTM was not modified.
- Consent: stored accept and reject both tested; no change in events. Real banner clicks not exercised.

## Batch 3 — partial (mobile 375)
- Horizontal overflow: 0 px on /offers (AR), /offers/brand-naming, /en/offers/name-identity, /offers/instagram-14-day-upgrade.
- Not yet: 320/360/390/430/768/1024/1280/1440/1920 widths, pricing-card layout, FAQ accordion keyboard behaviour, Firefox and WebKit.

## Resume point
Continue from Batch 3 (remaining widths, pricing cards, FAQ), then Batch 4 (SEO/perf vs main), Batch 5 (expiry logic test already in tests/promotional-pricing.test.mjs; Hostinger staging dry run pending owner-approved staging access), Batch 6, Phase 7 preview review (preview protected by Vercel auth — use local build), Phase 8 gate (do not merge).
