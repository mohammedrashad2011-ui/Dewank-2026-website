# Year-end campaign expiry: runbook

Status: documented. The switch is **manual**. Nothing in this repository changes prices by itself on 1 January 2027.

## Exact expiry

- Campaign prices are valid until **2027-01-01T00:00:00+03:00** (midnight, 1 January 2027, Asia/Riyadh). The end is exclusive: the campaign is still shown during the last second of 31 December 2026 in Riyadh.
- Source of truth: `yearEndOffer.endsAt` in `app/(ar)/offers/offer-pricing.ts`.

## How prices are chosen

- `offerPricing` holds the campaign amounts. `offerFuturePricing` holds the regular amounts.
- Brand naming is the exception: on 1 January 2027 the owner decided that its regular price stays at the campaign amount (SAR 490).
- `getPricingSnapshotTime()` reads the build-time variable `NEXT_PUBLIC_DEWANK_PRICING_SNAPSHOT`:
  - unset or `regular` (default since the January 2027 switch): the regular amounts are shown, whatever the date.
  - `campaign`: the campaign amounts are shown, whatever the date.
- The value is inlined at build time, so changing it requires a **new build and deploy**. The site does not switch on its own after the expiry date.

## Transition procedure (1 January 2027 or after)

1. Confirm the date in Asia/Riyadh is on or after 2027-01-01.
2. Merge the pull request that makes `regular` the default in `getPricingSnapshotTime()`. The variable is not set in the production hosting environment (checked 23 December 2026), so the committed default decides.
3. Build from a clean `npm ci` on Node 22 and deploy to production.
4. Verify on the live site (see the checklist below). Then record the date and the commit in this file.

## Verification checklist after the switch

- `https://dewank.com/offers` and `https://dewank.com/en/offers`: the AI product photography card shows **SAR 690** (not 490).
- `https://dewank.com/offers/ai-product-photography` and `https://dewank.com/en/offers/ai-product-photography`: the card, the WhatsApp message and the structured-data price show the regular amounts.
- The "promotional deadline" note no longer says the offer is active.
- Other campaign offers (video, landing page, etc.) follow the same switch. Check at least the video offers.

## Operational responsibility

- Delegated to the project workflow by the owner (9 December 2026). Named owner for the switch: the project operator who has production deploy rights.
- Reminders (one-time scheduled tasks, desktop app, created 9 December 2026):
  - `dewank-campaign-expiry-reminder-eve`: 31 December 2026, 09:00 Asia/Riyadh. Reminds the owner that the campaign ends at midnight.
  - `dewank-campaign-expiry-reminder-after`: 1 January 2027, 09:00 Asia/Riyadh. Checks the live prices and reports if the switch is still pending.
- The reminders are not automation: they only notify. Each runs when the desktop app is open and the computer is awake, so if the app is closed they run on next launch. The switch itself still needs a production env change and a deploy, which the named operator performs.
- Operator responsible for the switch: the project owner until a named operator is recorded here: __________ (to be filled in by the owner).

## Do not

- Do not edit `offerPricing` to lower the campaign amounts before the expiry date.
- Do not leave `NEXT_PUBLIC_DEWANK_PRICING_SNAPSHOT=campaign` in place after 1 January 2027 without a documented exception. Showing a year-end price after it has ended is a misleading price claim.
