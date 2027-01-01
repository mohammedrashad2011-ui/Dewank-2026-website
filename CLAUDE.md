# CLAUDE.md

Operating rules for Claude Code in this repository. Durable execution rules only; business context lives outside the repo.

## Before starting

- Before any important task (revenue, CRO, website, SEO, mobile, analytics, production), inspect the available skills and tools and use every relevant one.
- If a missing skill or tool would materially affect quality, safety, measurement or revenue impact, say so before implementing.
- Never install untrusted third-party skills or plugins without explicit approval.

## Priorities

- Prioritize changes by revenue and conversion impact.
- Make the smallest safe change that achieves the goal.
- No unrelated refactors, cleanups or redesigns in the same change.

## Regression safety

- Mobile-first by default: design and verify for phone widths first, then desktop.
- Preserve existing working behavior, including:
  - tracking (dataLayer events, GTM/GA4, Meta Pixel, WhatsApp click tracking)
  - offer pricing and currency logic (`app/offers/offer-pricing.ts` and its consumers)
  - SEO (titles, meta descriptions, canonicals, structured data, internal links, sitemap)
  - accessibility (semantics, labels, focus states, contrast)
- State explicitly what a change does not touch.

## SEO pull requests

- Every PR that changes SEO or substantive content on a canonical page (title, meta description, FAQ, structured data, or copy that changes search intent) must update `app/lib/priority-sitemap.json` → `reviewedUpdates` with that change's actual date, in the same PR. Style, tracking, pricing display and layout-only changes are excluded.
- Run `npm run sitemap:lastmod` in a full clone and `node --experimental-strip-types --test tests/priority-sitemap.test.mjs` before requesting review. Details: `docs/priority-sitemap.md`.
- **SEO Sitemap Guard (required CI check, job "SEO Sitemap Guard")** runs on every PR into `main`. It compares the PR with its base and fails when:
  - a page's reader-facing copy changed (text in titles, descriptions, FAQ, headings, body copy) and the page is not in `reviewedUpdates`, including pages that import a changed shared component or sit under a changed layout;
  - a registered date is not a real calendar date, is in the future, is older than the page's latest substantive change, or is for a page that is not a known, indexable page in the main sitemap;
  - a page is registered without a substantive change in the PR, or a removed page is still registered;
  - the main sitemap `lastmod` changed for a page the PR did not affect.
- Not copy, so no record is needed: pricing and currency code, price amounts inside copy, tracking, styling and class names, imports, comments, reordered or re-tagged text, punctuation-only edits. Presentational pricing modules are listed in `scripts/sitemap-guard-lib.mjs` (`PRICING_MODULE_RE`).
- Technical SEO edits with no copy change (for example an hreflang or canonical fix) are not recorded. If the guard flags one, add a documented entry to `scripts/sitemap-guard-exemptions.json` with a reason of at least 10 characters and a valid date, in the same PR.
- After a registry change, run `npm run sitemap:lastmod` and then revert any lastmod entry the guard reports as "lastmod changed for an unaffected page". A reviewed date always raises that page's lastmod, so both sitemaps agree.

## Before merge

- Work on a separate branch and open a pull request; never commit directly to `main`.
- Run a production build (`npm run build`) with dependencies installed from the lockfile (`npm ci`), not a stale `node_modules`.
- Check the rendered HTML or a preview for every affected page.
- Test affected flows on mobile and desktop.
- If `package.json` or `package-lock.json` changes, `node scripts/dependency-check.mjs` must pass. Add a library only when the task needs it. An advisory may be left open only in that script's `accepted` list, with a reason and an expiry date.
- Do not merge until the change has been built, tested and previewed, and merging has been explicitly approved.
