# Priority sitemap V1

Production URL: https://dewank.com/sitemap-priority.xml

The main sitemap remains unchanged. The additional sitemap uses the same eligible canonical URLs and English launch gate, is generated statically, and returns 404/noindex in preview. Submit it once in Search Console only after production deployment. This is a discovery/monitoring aid, not a Google crawl-priority or indexing guarantee.

## Updating it

- New canonical paths added to the main sitemap after the 90-path baseline are included automatically. Use the existing lastmod workflow (`npm run sitemap:lastmod` in a full clone) before merging.
- **Mandatory for every SEO PR:** update `reviewedUpdates` in the same PR with the actual change date, and run the registry test (below). This is a repository rule (see `CLAUDE.md`, "SEO pull requests"), not an optional step.
- For a substantial SEO change to an existing URL, the author of the SEO PR must record its actual reviewed content-change date (YYYY-MM-DD) in `app/lib/priority-sitemap.json` under `reviewedUpdates`. Include content, search intent, title/description, meaningful FAQ/schema changes; exclude style, tracking and unrelated fixes. This explicit review is deliberate: a Git timestamp alone cannot classify semantic changes. It is not fully automatic detection of SEO edits.
- Do not modify the baseline for newly introduced URLs merely to remove them from the list. Removed or redirected paths disappear when removed from the main sitemap.
- Reviewed dates override later incidental page-folder timestamps. Do not set dates to the current build date or repeatedly resubmit unchanged sitemaps.
- The registry covers 40 reviewed paths as of 4 Dec 2026 (see `reviewedUpdates`). Each date is the commit date of the latest change to that page's copy since PR #240, as computed by the guard. Pricing-display, layout-only and hreflang-only changes were excluded and are not recorded.
- The registry test (`tests/priority-sitemap.test.mjs`) fails on duplicate keys, on a path that is not a known page, and on a malformed or future date.
- The **SEO Sitemap Guard** (`scripts/sitemap-guard.mjs`, rules in `scripts/sitemap-guard-lib.mjs`, CI job "SEO Sitemap Guard") checks each PR against its base: a page whose copy changed must be recorded; a date must be a real, current calendar date, not older than the page's latest copy change, and only for an indexable page in the main sitemap; a page must not be registered without a copy change; and main sitemap lastmod changes are limited to affected pages. Its unit tests are `tests/sitemap-guard.test.mjs`. Exemptions for technical-only SEO edits are documented in `scripts/sitemap-guard-exemptions.json`.
- A reviewed date raises that page's lastmod in `app/lib/sitemap-lastmod.json` (`scripts/sitemap-lastmod.mjs`), so the main and priority sitemaps agree. It never lowers a lastmod.
- Keep the full sitemap as the source of truth. No need to use the general-purpose Indexing API.

## Verification before merge
1. `node --experimental-strip-types --test tests/priority-sitemap.test.mjs` (Node 22).
2. Run type check and production build; with production site env, confirm valid XML, unique canonical URLs (one per reviewed path, plus any new non-baseline pages), real dates matching `reviewedUpdates`, no noindex/redirect URLs, and all URLs in the main sitemap. Verify deployed HTML status and canonicals.
3. Preview must return 404/noindex for the priority route. Confirm existing sitemap and robots.txt remain unchanged.
4. After production deployment, check the live XML and submit `sitemap-priority.xml` in Search Console. No automated submission or production deployment in this PR.
