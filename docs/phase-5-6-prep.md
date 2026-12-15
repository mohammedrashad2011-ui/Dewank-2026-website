# Phases 5 and 6: baseline and merge plan (prepared, not executed)

Written 15 Dec 2026 on branch `feat/phase2-shared-contact`. Nothing here is published.

## Mobile baseline on current main (375px, 15 Dec 2026)

Horizontal overflow checked on 11 key pages, Arabic and English:

- No overflow: `/`, `/services`, `/website-design`, `/offers`, `/offers/seo-audit`, `/conversion-rate-optimization`, `/contact`, `/en`, `/en/contact`.
- 3px overflow on `/offers/brand-naming` and `/en/offers/brand-naming`, caused by `.bn3-review-grid` (scroll width 378px). It is on live main already, not caused by this branch. This is the protected naming offer, so it needs the owner's decision before any change.

Floating WhatsApp widget on mobile: hidden on `/`, `/services`, `/offers`, `/offers/*`, `/conversion-rate-optimization`, `/contact` and every `/en` page (existing rules). Shown on service pages such as `/website-design`, where it covers no page button.

Not measured: Lighthouse performance and Core Web Vitals. They must be run on the merged code, because the page designs are still changing.

## Merge plan (Phase 6)

1. ChatGPT's local copy is based on main commit 91f3c98, before #251 to #266. Move its changes onto current main first. On any pricing file (`offer-pricing.ts` and consumers, changed by #264 and #265), main wins unless reviewed.
2. Put this branch on top. Files this branch changes that ChatGPT's copy also changes: `app/(en)/en/_en/contact-form.tsx` and `app/(ar)/offers/ai-product-photography/package-cta.tsx`. Re-apply those two edits by hand (import `whatsappUrl`, remove the local number).
3. Keep the class names `.sitewide-whatsapp-wrap` and `.sitewide-whatsapp-collapsed`. GTM variable `CJS - wa_lead_source` reads them to label sitewide clicks.
4. Run `npm ci` and `npm run build` on Node 22 (Hostinger runs 22; the local machine runs 26) or in CI.
5. Run all tests, compare wa.me links with live on the affected pages, check mobile and desktop, then ask the owner for merge approval.
