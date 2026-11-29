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

## Playwright diagnosis (resolved without admin rights)
- Node: v26.0.0 (Playwright evaluated under Node 22 via npx). Playwright client: playwright-core 1.56.0 (installed outside the repo at %TEMP%\pwtools).
- The bundled chromium-1248 executable in %LOCALAPPDATA%\ms-playwright is 4.5 MB and fails to spawn (`spawn UNKNOWN`). Not a sandbox or permission issue; the bundled binary is incomplete.
- Installed Google Chrome 158.0.8127.88 at "C:\Program Files\Google\Chrome\Application\chrome.exe" launches headless from PowerShell (exit 0) and from Playwright with `channel: "chrome"`.
- Permanent fix for future projects: use `chromium.launch({ channel: "chrome" })` and do not depend on the bundled Chromium.
- No administrator rights, Defender exclusion or security setting changed.
- The Claude Tools Registry has only a pinned Playwright MCP entry (0.0.86) and no Playwright library entry; the library was installed in a scratch folder, not in the repo.

## Automated matrix (local build of head 1477532, Chrome 158)
- Routes: 24 (AR/EN hubs + 11 offers each). Widths: 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920. Total 240 page loads.
- Results: 240/240 HTTP 200; 0 horizontal overflow; 0 price-less pages; 0 real console errors.
- 33 entries show one console "ERR_FAILED" each. These are third-party requests intentionally aborted by the test route filter, not application errors.
- Evidence: docs/qa/evidence/matrix-pr241-2026-11-29.json and matrix.js.

## Batch 3 — completed (automated)
- Matrix above covers widths and routes.
- FAQ accordion (6 routes, both languages): summaries focusable, keyboard Enter opens and closes. PASS.
- Pricing card visual hierarchy: not verified by automated assertion; only structure and layout overflow checked. Visual sign-off remains a manual owner review.
- Firefox and WebKit: not run. Playwright can use channel "chrome" only; other browsers were not installed.

## Batch 4 — SEO and performance (main vs PR, local builds)
- SEO diff on 24 routes (title, meta description, canonical, hreflang count, robots, JSON-LD count, H1 count): 0 differences. Evidence: docs/qa/evidence/seo-diff.js.
- Lab performance, mobile 390 (single run each, no throttling, LCP not captured): PR adds about 1.6–2 KB HTML on /offers and 5 KB JS on /offers. Load times within run-to-run noise. Not a field measurement.

## Batch 5 — expiry and Hostinger: NOT COMPLETED
- Expiry logic: covered by the 7 unit tests (boundary 2026-12-31T21:00:00Z = 2027-01-01 00:00 UTC+3).
- Hostinger staging dry run: NOT performed. No authorized Hostinger staging access, supervisor inspection or scheduler verification is available. Per the release-gate document, the production switch is not implemented.

## Batch 6 — final regression
- Unit tests: 7/7 PASS at this head (no code changes since the test run).
- Build: local production build passed at the PR code head. Docs-only commits since then.

## Phase 8 verdict: NOT READY
Blocking items:
1. Hostinger expiry switch and staging dry run not done (Batch 5).
2. Future non-SAR prices: owner approved the table; keep as approved.
3. Visual sign-off of the pricing cards is manual and not yet done.
4. Firefox and WebKit not tested.
5. Real-user Core Web Vitals not measured (lab only).

## Final gate report (commit 7dc47ec + this section)

### Done and evidenced
- Playwright: permanent solution = Chrome channel "chrome" (no admin). Shared launcher at %USERPROFILE%\tools\playwright-shared, registered in Claude Tools Registry (row lib.playwright-shared).
- Cross-browser CI (GitHub Actions, ubuntu-24.04): Chromium and Firefox pass on 24 routes × 2 widths. WebKit fails with React #418 on all 24 Arabic routes.
- WebKit #418 is pre-existing: the same workflow on main (temporary branch, deleted afterwards) fails identically on all 24 Arabic routes. Not fixed; no PR opened, per owner instruction. Recommend a separate fix.
- Visual evidence: 14 screenshots in docs/qa/screenshots (AR/EN × mobile/desktop: hub, hub price card, brand-naming top, FAQ open).
- Sticky CTA (mobile): hidden at top, visible after scrolling. Desktop: not shown (mobile-only design).
- WhatsApp: AR messages state the displayed package amount (490 ريال سعودي). EN messages are generic (no price), identical on main.
- Automated matrix: 240/240 HTTP 200, 0 horizontal overflow, 0 real console errors (33 aborted third-party requests excluded).
- SEO diff main vs PR: 0 differences on 24 routes.
- Performance (lab, mobile, single run, LCP not captured): PR adds ~2 KB HTML and ~5 KB JS on /offers. Within noise. Field CWV not measured.

### Consent and tracking (no changes made)
- Per owner decision (22 Nov), no consent banner is shown in the current design. With no stored choice, analytics and advertising measurement are ON by default; a stored choice replaces this.
- Recommendation (not implemented): confirm that default-on advertising measurement without a banner is the intended privacy position for the EU/UK-facing audience. Risk: privacy and consent-policy exposure. Owner decision required before any change.
- No changes made to Consent Banner, Consent Mode, cookie defaults, GTM, GA4, Google Ads tracking, Clarity, dataLayer event names or conversion mechanisms.

### Hostinger (read-only plan)
- SSH: no stored target (user/host/port) was found in settings, registry, docs or memory. Earlier attempts with the default key were rejected (publickey) for M.Rashad on the two known hosts. The target and user must be provided by the owner. Not guessed.
- Documented hosting facts (runbook, 13 Oct, read-only in hPanel): GitHub-connected auto-deploy from main, Node 22, npm install, no environment variables, CDN s-maxage one year (purge needed for visible changes), Redeploy rebuilds current branch head (not a historical commit), rollback = git revert.
- Isolated test plan for the campaign→regular switch (not executed): build two immutable artifacts from the same commit with the snapshot variable set explicitly; verify each on a staging copy with check-pricing-snapshot.mjs and the matrix; schedule a switch only after owner approval; purge CDN HTML caches only after approval; keep a rollback artifact. No scheduler installed, no restart, no cache change.

### Found issues (not fixed; need your approval)
1. WebKit React #418 hydration mismatch on Arabic pages (pre-existing on main).
2. No consent banner with default-on measurement (privacy decision).
3. Hostinger SSH target not on file.
4. Future non-SAR price table: approved by owner; kept as is.

### Readiness for merge
**NOT READY.** Blocking: (a) the owner has not approved the visual design; (b) the Hostinger staging dry run is not done (needs SSH target); (c) the WebKit hydration issue is pre-existing but is a real defect; the owner must decide whether it blocks. Non-blocking: field Core Web Vitals (post-deploy monitoring plan needed).

### Commits
- Latest head: 7dc47ec (CI fixes and evidence). This report section adds one docs commit.

## Isolated switch test (local only, no server touched)
- Built the same commit twice locally: NEXT_PUBLIC_DEWANK_PRICING_SNAPSHOT=campaign (port 3982) and =regular (port 3984).
- /api/pricing-snapshot: campaign → {"snapshot":"campaign"}; regular → {"snapshot":"regular"}.
- Saudi brand-naming, mobile, stored country SA:
  - campaign: shows 490 (current), 690 (future), savings 200; WhatsApp text uses 490. Correct.
  - regular: shows 690, no 490, no savings 200; WhatsApp text uses 690. Correct.
- Unit tests (7/7) cover the expiry boundary 2026-12-31T21:00:00Z.
- Not done: any Hostinger action (no SSH target), scheduler, cache purge, restart. Those need owner approval and the SSH target.
