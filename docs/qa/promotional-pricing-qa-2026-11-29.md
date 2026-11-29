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
