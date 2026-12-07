# Shared CSS performance backlog

Status: future project. Not part of the `feat/ai-product-photography-offer` branch. No code or CSS was changed to write this note.

Legend: **[M]** measured, **[I]** inferred, not yet verified.

## Problem

- [M, round-4 perf work] Mobile FCP on the offer page is about 2.7 s. About 109 KB of render-blocking global CSS plus several small CSS files cause it.
- [M, round-4] The LCP element is the hero portrait poster (about 47 KB). LCP is about 3.3 s on the mobile profile.
- Goal: LCP under 2.5 s on mobile.

## Evidence gathered

**Global CSS in the root layouts** (`app/(ar)/layout.tsx`, `app/(en)/layout.tsx`), imported on every page of both languages [M, from source]:

| File | Raw size |
|---|---|
| `fonts.css` | 1.6 KB |
| `globals.css` (Tailwind v4 plus site styles) | 106 KB |
| `service-pages-fix.css` | 5.0 KB |
| `mobile-refinement.css` | 8.6 KB |
| `desktop-cleanup.css` | 0.3 KB |
| `home-final-cta-label-fix.css` | 0.7 KB |
| `arabic-site-heading-polish.css` / `english-site-heading-polish.css` | 13.0 / 5.8 KB |
| `review-visual-rhythm.css` | 5.1 KB |

The AR offer page adds `offers-page.css` (9.4 KB) and `ai-product-photography.css` (16 KB) [M, from source].

**Built output** [M]: the production build emits one 108,318-byte bundle (`e164e332cf4a74ca.css`, about 23.5 KB gzip) that holds the Tailwind and `globals.css` rules. The AR offer page requests 12 `rel=stylesheet` files in `<head>` (13 sheets with the inline style). The EN page requests 14. All are marked `data-precedence="next"` and block render.

**Coverage run** [M]: Playwright `page.coverage.startCSSCoverage()`, Chromium, 390x844 mobile viewport, local `next start` of the existing build, after load, networkidle and a full-page scroll. A load-only run gave the same numbers.

| Page | Sheets | Total CSS | Used | Unused |
|---|---|---|---|---|
| AR `/offers/ai-product-photography` | 13 | 182,825 B | 22,958 B (12.6%) | 87.4% |
| EN `/en/offers/ai-product-photography` | 15 | 178,022 B | 22,716 B (12.8%) | 87.2% |

The global bundle alone is 8.2% used (8.9 KB of 108.3 KB) on both languages. Five to six small sheets (1 to 9.5 KB each) are 0% used on the offer page, including a popup stylesheet (`.instagram-guides-popup`) and `html[lang=ar]` heading overrides for other page types.

**Caveats** [M]: the figures are conservative for one route and one viewport. Hover, focus, open-menu, desktop-breakpoint and other-route rules count as unused. They are not removable. Treat 87% as an upper bound on removable CSS. The run used no network or CPU throttling.

## Above the fold vs deferrable

[I] Needed to paint the first screen: tokens and Tailwind base or properties, header and nav, the hero block, the hero poster and typography, font-face rules, and the first CTA. Deferrable: the popup, footer, review and FAQ sections, other service-page rules, desktop-only rules, and anything under `html[lang=...]` for a page type that is not on screen.

## Options and trade-offs

1. **Critical CSS inlining.** Inline the first-screen rules for the offer page and load the rest without blocking. Largest FCP gain, and it gets the poster painting sooner. Cost: build tooling, a duplicated-rules risk, and a flash-of-unstyled risk if extraction misses a rule. Next.js has no built-in support, so this needs a custom step or experimental flag.
2. **Split global CSS per route group.** Move offer, service and blog rules out of `globals.css` into route-level imports. Most durable fix and it shrinks every page. Cost: highest regression risk, because `globals.css` is entangled with several override files (`*-fix`, `*-polish`). Needs visual regression across all routes.
3. **Remove unused rules.** Safe-list-driven purge or manual deletion of dead sheets and rules. Low effort for the 0%-used sheets. Cost: coverage is per page, so dynamic classes and states can be removed by mistake.
4. **Font loading.** Fonts are already self-hosted with `font-display: swap` and preloaded (`app/fonts.css`, layout `preload`). [I] Little CSS-blocking gain. A possible small gain is trimming preloads that are not used above the fold. Low risk, low impact on LCP.

## Recommended first step

Option 3 on the safe subset: delete or route-scope the sheets that are 0% used on the offer page (about 25 KB across the AR and EN pages), then re-measure. It is small, reversible and needs no tooling. After that, prototype option 1 for the offer route only, behind a branch. Defer option 2 until measurements justify it. [I] Expected effect is a partial FCP gain only. Reaching LCP under 2.5 s probably also needs the poster `<link rel=preload>` and image sizing, which is separate work.

## Test plan

- Lighthouse mobile, 3 runs each, median reported: LCP and FCP before and after, on the AR and EN offer pages and on the home page.
- Re-run the CSS coverage script (390 px, AR and EN) and record used bytes and sheet count.
- Visual regression (screenshots at 390 and 1280 px, AR and EN) on home and offer pages, plus one service page per route group when touching shared files.
- Check tracking events, RTL layout, focus states and the popup still behave.
- Acceptance: LCP below 2.5 s on mobile, no visual diffs outside tolerance.
