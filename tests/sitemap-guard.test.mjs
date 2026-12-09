import test from "node:test";
import assert from "node:assert/strict";
import { evaluateGuard, isCalendarDate, routeOfPage, substantiveChange } from "../scripts/sitemap-guard-lib.mjs";

const TODAY = "2026-12-04";
const PAGE = "app/(ar)/ai-automation/page.tsx";
const OTHER = "app/(ar)/whatsapp-automation/page.tsx";
const COMMIT = "a".repeat(40);

function change(file, { added = [], removed = [], status = "M" } = {}) {
  return { file, status, added, removed };
}

/** Built sitemaps for the routes given, dated `date` unless overridden. */
function built(routes, { date = "2026-11-01", priority = {}, main = {} } = {}) {
  return {
    mainSitemap: new Set(routes),
    mainXml: new Map(routes.map(r => [r, main[r] ?? date])),
    priorityXml: new Map(Object.entries(priority)),
  };
}

function input(overrides = {}) {
  return {
    changes: [],
    files: {},
    registryHead: { reviewedUpdates: {}, baselinePaths: [] },
    registryBase: { reviewedUpdates: {} },
    lastmodHead: {},
    lastmodBase: {},
    latestCommit: {},
    fileLatest: {},
    rangeCommits: new Set([COMMIT]),
    exemptions: {},
    today: TODAY,
    ...built([]),
    ...overrides,
  };
}

const titleChange = change(PAGE, {
  removed: ['const title = "أتمتة الأعمال والعمليات بالذكاء الاصطناعي في السعودية | ديوانك";'],
  added: ['const title = "أتمتة الأعمال بالذكاء الاصطناعي في السعودية: الحجز والمتابعة | ديوانك";'],
});
const pageFiles = { [PAGE]: "export default function P() { return null; }" };
const recorded = (route, date = TODAY) => ({
  registryHead: { reviewedUpdates: { [route]: date }, baselinePaths: [] },
  registryBase: { reviewedUpdates: {} },
  lastmodHead: { [route]: `${date}T00:00:00.000Z` },
});

// ---- calendar dates and routes -----------------------------------------------------------------

test("calendar dates: real dates pass, impossible or malformed dates fail", () => {
  assert.equal(isCalendarDate("2026-12-04"), true);
  assert.equal(isCalendarDate("2024-02-29"), true);
  assert.equal(isCalendarDate("2026-02-31"), false);
  assert.equal(isCalendarDate("2026-13-01"), false);
  assert.equal(isCalendarDate("2026-1-5"), false);
  assert.equal(isCalendarDate("2026-12-04T00:00:00Z"), false);
  assert.equal(isCalendarDate(undefined), false);
});

test("routes: route groups are dropped, private and api folders are not pages", () => {
  assert.equal(routeOfPage("app/(en)/en/offers/seo-audit/page.tsx"), "/en/offers/seo-audit");
  assert.equal(routeOfPage("app/page.tsx"), "/");
  assert.equal(routeOfPage("app/api/pricing-snapshot/route.ts"), null);
  assert.equal(routeOfPage("app/_components/page.tsx"), null);
  assert.equal(routeOfPage("app/(ar)/offers/offer-pricing.ts"), null);
});

// ---- copy versus not copy --------------------------------------------------------------------

test("copy positive: a title, description, FAQ or copy rewrite is substantive", () => {
  assert.equal(substantiveChange(titleChange.added, titleChange.removed), true);
  assert.equal(substantiveChange(["  <p>Three packages with starting prices</p>"], ["  <p>Three clear packages with starting prices</p>"]), true);
  assert.equal(substantiveChange(['    { question: "Why is my CRM empty?", answer: "Because nothing is saved." },'], []), true);
});

test("copy negative: tracking, CSS, class names, reorder, punctuation and hreflang wiring are not substantive", () => {
  assert.equal(substantiveChange(['  dataLayer.push({ event: "cta_clicked" });'], ['  dataLayer.push({ event: "cta_click" });']), false);
  assert.equal(substantiveChange(["  fbq('track', 'Contact');"], ["  fbq('track', 'Lead');"]), false);
  assert.equal(substantiveChange(['<div className="card hero-large">'], ['<div className="card hero">']), false);
  assert.equal(substantiveChange(['  <p style={{ color: "red" }}>'], ['  <p style={{ color: "blue" }}>']), false);
  assert.equal(substantiveChange(["  display: grid;"], ["  display: flex;"]), false);
  const a = "<li>Save the customer and source</li>";
  const b = "<li>Reply within one working day</li>";
  assert.equal(substantiveChange([b, a], [a, b]), false, "reorder");
  assert.equal(substantiveChange(["<li>No monthly contract</li>"], ["<span>No monthly contract</span>"]), false, "same text, other element");
  assert.equal(substantiveChange(['  description: "Advertising system. Find the bottleneck",'], ['  description: "Advertising system  Find the bottleneck",']), false, "punctuation");
  assert.equal(substantiveChange(["  ...baseMetadata.alternates,"], ['  "x-default": `${siteUrl}/work/bithan`,']), false, "hreflang");
});

// ---- prices: actual price change versus change of how a price is shown -----------------------

test("price: a literal amount that changes is an actual price change", () => {
  assert.equal(
    substantiveChange(['const description = "تبدأ من 990 ريال: 10–15 اسمًا";'], ['const description = "تبدأ من 490 ريال: 10–15 اسمًا";']),
    true,
  );
  assert.equal(substantiveChange(['  priceSAR: 250,'], ['  priceSAR: 210,']), true, "schema price field");
});

test("price: showing the same amount from the runtime source is not an actual change", () => {
  assert.equal(
    substantiveChange(['const description = `تبدأ من ${resolveCurrentOfferPrice("brand-naming", null).amount} ريال: 10–15 اسمًا`;'],
      ['const description = "تبدأ من 490 ريال: 10–15 اسمًا";']),
    false,
  );
  assert.equal(substantiveChange(['  priceSAR: resolveCurrentOfferPrice("video-edit", null).amount,'], ["  priceSAR: 990,"]), false);
});

test("price: a presentation change of a price panel is not substantive", () => {
  const label = ['  <span>{ar ? "السعر بعد انتهاء العرض" : "Price after offer ends"}</span>'];
  assert.equal(substantiveChange(label, [], "app/(ar)/offers/promotional-price.tsx"), false, "pricing module");
  assert.equal(substantiveChange(label, [], "app/(ar)/offers/seo-audit/page.tsx"), true, "a page with the same label is copy");
});

test("price: a changed amount in a pricing module row is an actual price change; a new unused row is not", () => {
  const file = "app/(ar)/offers/offer-pricing.ts";
  assert.equal(substantiveChange(['  "video-edit": gcc(1290, 129, 107, 345),'], ['  "video-edit": gcc(990, 99, 82, 265),'], file), true);
  assert.equal(substantiveChange(['  "video-edit": gcc(990, 99, 82, 265),'], ['  "video-edit": gcc(990, 99, 82, 265),'], file), false, "unchanged row");
  assert.equal(substantiveChange(['  "new-package": gcc(500, 50, 40, 150),'], [], file), false, "new row is not shown yet");
  assert.equal(substantiveChange([], ['  "video-edit": gcc(990, 99, 82, 265),'], file), true, "removed row");
});

// ---- evaluateGuard: copy, recording and dates ---------------------------------------------------

test("copy changed but not recorded fails", () => {
  const r = evaluateGuard(input({ changes: [titleChange], files: pageFiles, ...built(["/ai-automation"]) }));
  assert.ok(r.errors.some(e => e.startsWith("/ai-automation: substantive change is not recorded")));
});

test("copy changed and recorded, several changes on the same day: passes", () => {
  const second = change(PAGE, { removed: ["  <p>Old line about booking</p>"], added: ["  <p>New line about booking follow-up</p>"] });
  const r = evaluateGuard(input({
    changes: [titleChange, second],
    files: pageFiles,
    ...recorded("/ai-automation"),
    latestCommit: { "/ai-automation": TODAY },
    ...built(["/ai-automation"], { date: TODAY, priority: { "/ai-automation": TODAY } }),
  }));
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.affectedRoutes, ["/ai-automation"]);
});

test("a different page recorded does not satisfy the changed page", () => {
  const r = evaluateGuard(input({
    changes: [titleChange],
    files: { ...pageFiles, [OTHER]: "export default function W() { return null; }" },
    ...recorded("/whatsapp-automation"),
    latestCommit: { "/whatsapp-automation": TODAY },
    ...built(["/ai-automation", "/whatsapp-automation"], { date: TODAY, priority: { "/whatsapp-automation": TODAY } }),
  }));
  assert.ok(r.errors.some(e => e.startsWith("/ai-automation: substantive change is not recorded")));
  assert.ok(r.errors.some(e => e.startsWith("/whatsapp-automation: registered without a substantive change")));
});

test("a shared component reaches every page that imports it, and its newer date bounds those pages", () => {
  const files = {
    "app/components/faq.tsx": "export function Faq() { return null; }",
    "app/(ar)/a/page.tsx": 'import { Faq } from "../../components/faq";\nexport default function A() { return null; }',
    "app/(ar)/b/page.tsx": 'import { Faq } from "../../components/faq";\nexport default function B() { return null; }',
    "app/(ar)/c/page.tsx": "export default function C() { return null; }",
  };
  const shared = change("app/components/faq.tsx", { removed: ['  question: "Old question about pricing?"'], added: ['  question: "New question about booking?"'] });
  const r = evaluateGuard(input({
    changes: [shared],
    files,
    fileLatest: { "app/components/faq.tsx": "2026-12-03" },
    registryHead: { reviewedUpdates: { "/a": "2026-12-02", "/b": "2026-12-03" }, baselinePaths: [] },
    lastmodHead: { "/a": "2026-12-04T00:00:00.000Z", "/b": "2026-12-04T00:00:00.000Z" },
    ...built(["/a", "/b", "/c"], { date: "2026-12-04", priority: { "/a": "2026-12-02", "/b": "2026-12-03" } }),
  }));
  assert.deepEqual(r.affectedRoutes, ["/a", "/b"]);
  assert.ok(r.errors.includes("/a: reviewed date 2026-12-02 is earlier than the latest change (2026-12-03)"));
  assert.ok(!r.errors.some(e => e.startsWith("/b:") || e.startsWith("/c:")));
});

test("a layout with a copy change reaches all pages below it", () => {
  const files = {
    "app/(ar)/layout.tsx": "export default function L({ children }) { return children; }",
    "app/(ar)/a/page.tsx": "export default function A() { return null; }",
    "app/(ar)/b/c/page.tsx": "export default function C() { return null; }",
    "app/(en)/d/page.tsx": "export default function D() { return null; }",
  };
  const layout = change("app/(ar)/layout.tsx", { removed: ["  <p>دعم العملاء</p>"], added: ["  <p>خدمة العملاء</p>"] });
  const r = evaluateGuard(input({ changes: [layout], files, ...built(["/a", "/b/c", "/d"]) }));
  assert.deepEqual(r.affectedRoutes, ["/a", "/b/c"]);
});

test("pricing-only change to a page needs no record", () => {
  const priceOnly = change(PAGE, { removed: ["  priceSAR: 990,"], added: ['  priceSAR: resolveCurrentOfferPrice("video-edit", null).amount,'] });
  const r = evaluateGuard(input({ changes: [priceOnly], files: pageFiles, ...built(["/ai-automation"]) }));
  assert.equal(r.ok, true, r.errors.join("; "));
  assert.deepEqual(r.affectedRoutes, []);
});

test("a changed price row in a pricing module affects the pages that import it", () => {
  const module = "app/(ar)/offers/offer-pricing.ts";
  const files = {
    [module]: "export const offerPricing = {};",
    [PAGE]: 'import { offerPricing } from "../offers/offer-pricing";\nexport default function P() { return null; }',
  };
  const priceRow = change(module, { removed: ['  "video-edit": gcc(990, 99, 82, 265),'], added: ['  "video-edit": gcc(1290, 129, 107, 345),'] });
  const r = evaluateGuard(input({ changes: [priceRow], files, fileLatest: { [module]: TODAY }, ...built(["/ai-automation"]) }));
  assert.deepEqual(r.affectedRoutes, ["/ai-automation"]);
  assert.ok(r.errors.some(e => e.startsWith("/ai-automation: substantive change is not recorded")));
});

test("a removed page must leave the registry; a new page is not required", () => {
  const removed = change(PAGE, { status: "D", removed: ["  <p>Old</p>"] });
  const r = evaluateGuard(input({
    changes: [removed],
    registryHead: { reviewedUpdates: { "/ai-automation": "2026-11-20" }, baselinePaths: [] },
    registryBase: { reviewedUpdates: { "/ai-automation": "2026-11-20" } },
    lastmodHead: { "/ai-automation": "2026-11-20T00:00:00.000Z" },
    ...built([]),
  }));
  assert.ok(r.errors.some(e => e.startsWith("/ai-automation: page was removed but is still in reviewedUpdates")));

  const added = change(PAGE, { status: "A", added: ["  <h1>Brand-new page for booking</h1>"] });
  const n = evaluateGuard(input({ changes: [added], files: pageFiles, ...built([]) }));
  assert.equal(n.ok, true, n.errors.join("; "));
  assert.deepEqual(n.newRoutes, ["/ai-automation"]);
});

test("invalid calendar dates and future dates fail", () => {
  for (const bad of ["2026-02-31", "2026-13-01", "2026-1-5", "04-12-2026"]) {
    const r = evaluateGuard(input({
      registryHead: { reviewedUpdates: { "/ai-automation": bad }, baselinePaths: [] },
      lastmodHead: { "/ai-automation": "2026-11-20T00:00:00.000Z" },
      files: pageFiles,
      ...built(["/ai-automation"]),
    }));
    assert.ok(r.errors.includes(`/ai-automation: invalid calendar date "${bad}"`), bad);
  }
  const future = evaluateGuard(input({
    registryHead: { reviewedUpdates: { "/ai-automation": "2026-12-05" }, baselinePaths: [] },
    lastmodHead: { "/ai-automation": "2026-11-20T00:00:00.000Z" },
    files: pageFiles,
    ...built(["/ai-automation"], { priority: { "/ai-automation": "2026-12-05" } }),
  }));
  assert.ok(future.errors.some(e => e.startsWith("/ai-automation: reviewed date 2026-12-05 is in the future")));
});

test("a date older than the latest substantive change fails", () => {
  const r = evaluateGuard(input({
    changes: [titleChange],
    files: pageFiles,
    ...recorded("/ai-automation", "2026-12-02"),
    latestCommit: { "/ai-automation": "2026-12-03" },
    ...built(["/ai-automation"], { date: "2026-12-04", priority: { "/ai-automation": "2026-12-02" } }),
  }));
  assert.ok(r.errors.includes("/ai-automation: reviewed date 2026-12-02 is earlier than the latest change (2026-12-03)"));
});

test("a page missing from the main sitemap or marked noindex cannot be recorded", () => {
  const notInMain = evaluateGuard(input({
    ...recorded("/ai-automation"),
    files: pageFiles,
    ...built(["/"], { priority: { "/ai-automation": TODAY } }),
  }));
  assert.ok(notInMain.errors.includes("/ai-automation: not in the main sitemap (not indexable)"));

  const noindex = evaluateGuard(input({
    ...recorded("/ai-automation"),
    files: { [PAGE]: "export const metadata = { robots: { index: false } };" },
    ...built(["/ai-automation"], { date: TODAY, priority: { "/ai-automation": TODAY } }),
  }));
  assert.ok(noindex.errors.some(e => e.startsWith("/ai-automation: page is not indexable")));
});

test("a registry entry for an unknown page fails", () => {
  const r = evaluateGuard(input({ registryHead: { reviewedUpdates: { "/does-not-exist": TODAY }, baselinePaths: [] }, ...built([]) }));
  assert.ok(r.errors.includes("/does-not-exist: not a known page"));
});

test("main sitemap lastmod may not change for an unaffected page", () => {
  const r = evaluateGuard(input({
    lastmodBase: { "/contact": "2026-11-19T17:49:28.000Z" },
    lastmodHead: { "/contact": "2026-12-04T10:00:00.000Z" },
    ...built(["/contact"]),
  }));
  assert.ok(r.errors.includes("/contact: lastmod changed for an unaffected page"));
});

// ---- built sitemaps: the XML that ships ---------------------------------------------------------

test("the build is required: missing main or priority XML fails", () => {
  const r = evaluateGuard(input({ mainSitemap: null, mainXml: null, priorityXml: null }));
  assert.ok(r.errors.includes("main sitemap XML not found in the build: run npm run build first"));
  assert.ok(r.errors.includes("priority sitemap XML not found in the build: run npm run build first"));
});

test("priority XML must carry the reviewed date, and the main XML must not be older than it", () => {
  const base = {
    ...recorded("/ai-automation"),
    files: pageFiles,
  };
  const wrongPriority = evaluateGuard(input({ ...base, ...built(["/ai-automation"], { date: TODAY, priority: { "/ai-automation": "2026-11-01" } }) }));
  assert.ok(wrongPriority.errors.includes("/ai-automation: priority sitemap lastmod 2026-11-01 does not match reviewed date 2026-12-04"));

  const missingPriority = evaluateGuard(input({ ...base, ...built(["/ai-automation"], { date: TODAY }) }));
  assert.ok(missingPriority.errors.includes("/ai-automation: missing from the priority sitemap"));

  const olderMain = evaluateGuard(input({ ...base, ...built(["/ai-automation"], { date: "2026-11-29", priority: { "/ai-automation": TODAY } }) }));
  assert.ok(olderMain.errors.includes("/ai-automation: main sitemap lastmod 2026-11-29 is older than reviewed date 2026-12-04"));
});

test("a baseline page in the priority sitemap without a record fails", () => {
  const r = evaluateGuard(input({
    registryHead: { reviewedUpdates: {}, baselinePaths: ["/about"] },
    ...built(["/about"], { priority: { "/about": "2026-11-01" } }),
  }));
  assert.ok(r.errors.includes("/about: baseline page in the priority sitemap without a record"));
});

// ---- exemptions: bound to this change, never permanent ------------------------------------------

const exemptionFor = (overrides = {}) => ({ "/ai-automation": { reason: "Wording only, no SEO meaning change", date: TODAY, commit: COMMIT, ...overrides } });

test("an exemption bound to a commit of this change, with a reason, passes", () => {
  const r = evaluateGuard(input({
    changes: [titleChange], files: pageFiles, exemptions: exemptionFor(),
    ...built(["/ai-automation"], { date: TODAY }),
  }));
  assert.equal(r.ok, true, r.errors.join("; "));
  assert.ok(r.notes.some(n => n.startsWith("exempt: /ai-automation")));
});

test("an exemption fails without a reason, with a bad date, for an unaffected page, or for a commit outside this change", () => {
  const common = { changes: [titleChange], files: pageFiles, ...built(["/ai-automation"], { date: TODAY }) };
  const shortReason = evaluateGuard(input({ ...common, exemptions: exemptionFor({ reason: "style" }) }));
  assert.ok(shortReason.errors.some(e => e.startsWith("/ai-automation: exemption needs a reason")));
  const badDate = evaluateGuard(input({ ...common, exemptions: exemptionFor({ date: "2026-02-31" }) }));
  assert.ok(badDate.errors.some(e => e.startsWith("/ai-automation: exemption needs a reason")));
  const outside = evaluateGuard(input({ ...common, rangeCommits: new Set(["b".repeat(40)]), exemptions: exemptionFor() }));
  assert.ok(outside.errors.some(e => e === "/ai-automation: exemption is bound to a commit that is not in this change; remove it"));
  const unused = evaluateGuard(input({ changes: [], files: pageFiles, exemptions: exemptionFor(), ...built(["/ai-automation"]) }));
  assert.ok(unused.errors.some(e => e === "/ai-automation: exemption is not needed in this change; remove it"));
});

test("an exemption does not hide a different page's change", () => {
  const r = evaluateGuard(input({
    changes: [titleChange, change(OTHER, { removed: ["  <p>Old</p>"], added: ["  <p>New copy about the CRM</p>"] })],
    files: { ...pageFiles, [OTHER]: "export default function W() { return null; }" },
    exemptions: exemptionFor(),
    ...built(["/ai-automation", "/whatsapp-automation"], { date: TODAY }),
  }));
  assert.ok(r.errors.some(e => e.startsWith("/whatsapp-automation: substantive change is not recorded")));
});

// ---- route-map additions: URL wiring is not copy (regression for the seo-launch false positive) -----

test("route map: adding a route pair is not substantive, but a bare path token or a sentence containing a path still is", () => {
  assert.equal(substantiveChange(['  "/en/offers/ai-product-photography": "/offers/ai-product-photography",'], []), false);
  assert.equal(substantiveChange(['  "/en/offers/ai-product-photography",'], []), false, "bare route in a list");
  assert.equal(substantiveChange(['  "/month",'], []), true, "single-segment unit token stays copy");
  assert.equal(substantiveChange(['  "Book a call at /en/offers/seo-audit now",'], []), true, "copy with a path stays copy");
  assert.equal(substantiveChange(['  "Book a call at /en/offers/seo-audit now",'], ['  "Book a call at /en/offers/seo-audit today",']), true, "copy change beside a path stays copy");
});

test("route map: a shared route map that only gains a pair does not mark the pages that import it", () => {
  const files = {
    "app/(en)/en/_en/lib/seo-launch.ts": "export const englishToArabic = {};",
    "app/(en)/en/a/page.tsx": 'import { englishToArabic } from "../_en/lib/seo-launch";\nexport default function A() { return null; }',
    "app/(ar)/b/page.tsx": 'import { englishToArabic } from "../../(en)/en/_en/lib/seo-launch";\nexport default function B() { return null; }',
  };
  const mapChange = change("app/(en)/en/_en/lib/seo-launch.ts", {
    added: ['  "/en/offers/ai-product-photography": "/offers/ai-product-photography",'],
    status: "M",
  });
  const r = evaluateGuard(input({
    changes: [mapChange],
    files,
    fileLatest: { "app/(en)/en/_en/lib/seo-launch.ts": "2026-12-04" },
    lastmodHead: {},
    ...built(["/en/a", "/b"], { date: "2026-11-01" }),
  }));
  assert.deepEqual(r.affectedRoutes, []);
  assert.deepEqual(r.errors, []);
});

test("route map: a genuine title change in a shared module is still detected and still needs a record", () => {
  const files = {
    "app/components/meta.tsx": "export const meta = {};",
    "app/(ar)/a/page.tsx": 'import { meta } from "../../components/meta";\nexport default function A() { return null; }',
  };
  const titleChange = change("app/components/meta.tsx", {
    removed: ['  title: "Remote product photography"'],
    added: ['  title: "Remote product photography studio"'],
  });
  const r = evaluateGuard(input({
    changes: [titleChange],
    files,
    fileLatest: { "app/components/meta.tsx": "2026-12-04" },
    ...built(["/a"], { date: "2026-11-01" }),
  }));
  assert.deepEqual(r.affectedRoutes, ["/a"]);
  assert.ok(r.errors.some(e => e.startsWith("/a: substantive change is not recorded in reviewedUpdates")));
});

test("route map: a shared module with a route pair and a real copy change still marks every importing page", () => {
  const files = {
    "app/(en)/en/_en/lib/seo-launch.ts": "export const englishToArabic = {};",
    "app/(en)/en/a/page.tsx": 'import { englishToArabic } from "../_en/lib/seo-launch";\nexport default function A() { return null; }',
    "app/(ar)/b/page.tsx": 'import { englishToArabic } from "../../(en)/en/_en/lib/seo-launch";\nexport default function B() { return null; }',
  };
  const mixed = change("app/(en)/en/_en/lib/seo-launch.ts", {
    added: ['  "/en/offers/ai-product-photography": "/offers/ai-product-photography",', '  description: "Remote product photography studio",'],
    status: "M",
  });
  const r = evaluateGuard(input({
    changes: [mixed],
    files,
    fileLatest: { "app/(en)/en/_en/lib/seo-launch.ts": "2026-12-04" },
    ...built(["/en/a", "/b"], { date: "2026-11-01" }),
  }));
  assert.deepEqual(r.affectedRoutes, ["/b", "/en/a"]);
  assert.ok(r.errors.some(e => e.startsWith("/en/a: substantive change is not recorded")));
  assert.ok(r.errors.some(e => e.startsWith("/b: substantive change is not recorded")));
});

test("route map: a route pair with a copy value is still substantive; a top-level pair is not", () => {
  assert.equal(substantiveChange(['  "/en/work": "Some title",'], []), true, "copy value");
  assert.equal(substantiveChange(['  "/en": "/",'], []), false, "top-level pair");
  assert.equal(substantiveChange(['  "/en/work": "/work",'], []), false, "single-segment pair");
});

test("route map: non-slug paths are copy, not wiring", () => {
  assert.equal(substantiveChange(['  "/offers/خصم_50",'], []), true, "Arabic path");
  assert.equal(substantiveChange(['  "/a/Limited!",'], []), true, "upper case and punctuation");
});

test("route map: a route-map-only change plus a lastmod bump on an importing page still fails", () => {
  const files = {
    "app/(en)/en/_en/lib/seo-launch.ts": "export const englishToArabic = {};",
    "app/(en)/en/a/page.tsx": 'import { englishToArabic } from "../_en/lib/seo-launch";\nexport default function A() { return null; }',
  };
  const mapOnly = change("app/(en)/en/_en/lib/seo-launch.ts", {
    added: ['  "/en/offers/ai-product-photography": "/offers/ai-product-photography",'],
    status: "M",
  });
  const r = evaluateGuard(input({
    changes: [mapOnly],
    files,
    fileLatest: { "app/(en)/en/_en/lib/seo-launch.ts": "2026-12-04" },
    lastmodBase: { "/en/a": "2026-11-01T00:00:00.000Z" },
    lastmodHead: { "/en/a": "2026-12-04T10:00:00.000Z" },
    ...built(["/en/a"], { date: "2026-12-04" }),
  }));
  assert.deepEqual(r.affectedRoutes, []);
  assert.ok(r.errors.includes("/en/a: lastmod changed for an unaffected page"));
});

// ---- visible last-updated labels --------------------------------------------------------------

test("a last-updated date label changed alone is not substantive", () => {
  assert.equal(substantiveChange(['<span>آخر تحديث: 4 ديسمبر 2026</span>'], ['<span>آخر تحديث: 24 نوفمبر 2026</span>']), false);
});

test("a date label on the same line as other copy still counts as substantive", () => {
  assert.equal(
    substantiveChange(['<p>آخر تحديث: 4 ديسمبر 2026 سعر جديد للباقة الأساسية</p>'], ['<p>آخر تحديث: 24 نوفمبر 2026</p>']),
    true,
  );
});
