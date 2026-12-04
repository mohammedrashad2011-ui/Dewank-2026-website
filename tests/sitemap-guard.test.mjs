import test from "node:test";
import assert from "node:assert/strict";
import { evaluateGuard, isCalendarDate, routeOfPage, substantiveChange, triggeringLines } from "../scripts/sitemap-guard-lib.mjs";

const TODAY = "2026-12-04";
const PAGE = "app/(ar)/ai-automation/page.tsx";
const OTHER = "app/(ar)/whatsapp-automation/page.tsx";

function change(file, { added = [], removed = [], status = "M" } = {}) {
  return { file, status, added, removed };
}

function input(overrides = {}) {
  return {
    changes: [],
    files: {},
    registryHead: { reviewedUpdates: {} },
    registryBase: { reviewedUpdates: {} },
    lastmodHead: {},
    lastmodBase: {},
    mainSitemap: null,
    latestCommit: {},
    exemptions: {},
    today: TODAY,
    ...overrides,
  };
}

const titleChange = change(PAGE, {
  removed: ['const title = "أتمتة الأعمال والعمليات بالذكاء الاصطناعي في السعودية | ديوانك";'],
  added: ['const title = "أتمتة الأعمال بالذكاء الاصطناعي في السعودية: الحجز والمتابعة | ديوانك";'],
});
const pageFiles = { [PAGE]: "export default function P() { return null; }" };

// ---- calendar dates and routes -------------------------------------------------------------

test("calendar dates: real dates pass, impossible or malformed dates fail", () => {
  assert.equal(isCalendarDate("2026-12-04"), true);
  assert.equal(isCalendarDate("2024-02-29"), true);
  assert.equal(isCalendarDate("2026-02-31"), false);
  assert.equal(isCalendarDate("2026-13-01"), false);
  assert.equal(isCalendarDate("2026-1-5"), false);
  assert.equal(isCalendarDate("2026-12-04T00:00:00Z"), false);
  assert.equal(isCalendarDate(""), false);
  assert.equal(isCalendarDate(undefined), false);
});

test("routes: route groups are dropped, private and api folders are not pages", () => {
  assert.equal(routeOfPage("app/(en)/en/offers/seo-audit/page.tsx"), "/en/offers/seo-audit");
  assert.equal(routeOfPage("app/page.tsx"), "/");
  assert.equal(routeOfPage("app/api/pricing-snapshot/route.ts"), null);
  assert.equal(routeOfPage("app/_components/page.tsx"), null);
  assert.equal(routeOfPage("app/(ar)/offers/offer-pricing.ts"), null);
});

// ---- what counts as copy -------------------------------------------------------------------

test("classifier positive: a title or description rewrite is substantive", () => {
  assert.equal(substantiveChange(titleChange.added, titleChange.removed), true);
  assert.equal(substantiveChange(["  <p>Three packages with starting prices</p>"], ["  <p>Three clear packages with starting prices</p>"]), true);
  assert.equal(substantiveChange(['    { question: "Why is my CRM empty?", answer: "Because nothing is saved." },'], []), true);
});

test("classifier negative: pricing-only refactor is not substantive", () => {
  assert.equal(substantiveChange(['  priceSAR: resolveCurrentOfferPrice("video-edit", null).amount,'], ["  priceSAR: 990,"]), false);
  assert.equal(substantiveChange(['  currency: price.currency,'], ['  "ريال قطري": "QAR",']), false);
});

test("classifier negative: price digits inside copy are not substantive", () => {
  assert.equal(
    substantiveChange(['const description = "تبدأ من 990 ريال: 10–15 اسمًا مدروسًا";'], ['const description = "تبدأ من 490 ريال: 10–15 اسمًا مدروسًا";']),
    false,
  );
});

test("classifier negative: tracking-only change is not substantive", () => {
  assert.equal(substantiveChange(['  dataLayer.push({ event: "cta_clicked" });'], ['  dataLayer.push({ event: "cta_click" });']), false);
  assert.equal(substantiveChange(["  fbq('track', 'Contact');"], ["  fbq('track', 'Lead');"]), false);
});

test("classifier negative: CSS-only and class-only changes are not substantive", () => {
  assert.equal(substantiveChange(['<div className="card hero-large">'], ['<div className="card hero">']), false);
  assert.equal(substantiveChange(['  <p style={{ color: "red" }}>'], ['  <p style={{ color: "blue" }}>']), false);
  assert.equal(substantiveChange(["  display: grid;"], ["  display: flex;"]), false);
});

test("classifier negative: reorder-only (moved lines) is not substantive", () => {
  const a = '<li>Save the customer and source</li>';
  const b = '<li>Reply within one working day</li>';
  assert.equal(substantiveChange([b, a], [a, b]), false);
});

test("classifier negative: same text in a different element is not substantive", () => {
  assert.equal(substantiveChange(["<li>No monthly contract</li>"], ["<span>No monthly contract</span>"]), false);
});

test("classifier negative: punctuation-only edit is not substantive", () => {
  assert.equal(substantiveChange(['  description: "Advertising system. Find the bottleneck",'], ['  description: "Advertising system  Find the bottleneck",']), false);
});

test("classifier negative: hreflang and alternates wiring is not substantive", () => {
  assert.equal(substantiveChange(["  ...baseMetadata.alternates,"], ['  "x-default": `${siteUrl}/work/bithan`,']), false);
});

test("classifier: a changed line reports the text that triggered it", () => {
  const hits = triggeringLines(titleChange.added, titleChange.removed, PAGE);
  assert.ok(hits.length >= 1);
  assert.ok(hits.every(h => h.sign === "+" || h.sign === "-"));
});

test("classifier negative: presentational pricing modules never make a change substantive", () => {
  const label = ['  <span>{ar ? "السعر بعد انتهاء العرض" : "Price after offer ends"}</span>'];
  assert.equal(substantiveChange(label, [], "app/(ar)/offers/promotional-price.tsx"), false, "pricing module");
  assert.equal(substantiveChange(label, [], "app/(ar)/offers/seo-audit/page.tsx"), true, "a page with the same label");
});

// ---- evaluateGuard: positive and negative cases ---------------------------------------------

test("content changed but not recorded fails", () => {
  const r = evaluateGuard(input({ changes: [titleChange], files: pageFiles, lastmodHead: { "/ai-automation": "2026-12-04T10:00:00.000Z" } }));
  assert.equal(r.ok, false);
  assert.ok(r.errors.some(e => e.startsWith("/ai-automation: substantive change is not recorded")));
});

test("content changed and recorded on the same day passes", () => {
  const r = evaluateGuard(input({
    changes: [titleChange],
    files: pageFiles,
    registryHead: { reviewedUpdates: { "/ai-automation": TODAY } },
    registryBase: { reviewedUpdates: {} },
    lastmodHead: { "/ai-automation": "2026-12-04T10:00:00.000Z" },
    latestCommit: { "/ai-automation": TODAY },
    mainSitemap: new Set(["/ai-automation"]),
  }));
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.affectedRoutes, ["/ai-automation"]);
});

test("a different page recorded does not satisfy the changed page", () => {
  const r = evaluateGuard(input({
    changes: [titleChange],
    files: { ...pageFiles, [OTHER]: "export default function W() { return null; }" },
    registryHead: { reviewedUpdates: { "/whatsapp-automation": TODAY } },
    registryBase: { reviewedUpdates: {} },
    lastmodHead: { "/ai-automation": "2026-12-04T10:00:00.000Z", "/whatsapp-automation": "2026-12-04T10:00:00.000Z" },
    latestCommit: { "/whatsapp-automation": TODAY },
    mainSitemap: new Set(["/ai-automation", "/whatsapp-automation"]),
  }));
  assert.ok(r.errors.some(e => e.startsWith("/ai-automation: substantive change is not recorded")));
  assert.ok(r.errors.some(e => e.startsWith("/whatsapp-automation: registered without a substantive change")));
});

test("a shared component reaches every page that imports it", () => {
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
    registryHead: { reviewedUpdates: { "/a": TODAY } },
    lastmodHead: { "/a": "2026-12-04T00:00:00.000Z", "/b": "2026-11-20T00:00:00.000Z", "/c": "2026-11-20T00:00:00.000Z" },
    mainSitemap: new Set(["/a", "/b", "/c"]),
  }));
  assert.deepEqual(r.affectedRoutes, ["/a", "/b"]);
  assert.ok(r.errors.some(e => e.startsWith("/b: substantive change is not recorded")));
  assert.ok(!r.errors.some(e => e.startsWith("/c:")));
});

test("a layout with a copy change reaches all pages below it", () => {
  const files = {
    "app/(ar)/layout.tsx": "export default function L({ children }) { return children; }",
    "app/(ar)/a/page.tsx": "export default function A() { return null; }",
    "app/(ar)/b/c/page.tsx": "export default function C() { return null; }",
    "app/(en)/d/page.tsx": "export default function D() { return null; }",
  };
  const layout = change("app/(ar)/layout.tsx", { removed: ['  <p>دعم العملاء</p>'], added: ['  <p>خدمة العملاء</p>'] });
  const r = evaluateGuard(input({ changes: [layout], files, mainSitemap: new Set(["/a", "/b/c", "/d"]) }));
  assert.deepEqual(r.affectedRoutes, ["/a", "/b/c"]);
});

test("pricing-only change to a page needs no record", () => {
  const priceOnly = change(PAGE, {
    removed: ["  priceSAR: 990,"],
    added: ['  priceSAR: resolveCurrentOfferPrice("video-edit", null).amount,'],
  });
  const r = evaluateGuard(input({ changes: [priceOnly], files: pageFiles }));
  assert.equal(r.ok, true);
  assert.deepEqual(r.affectedRoutes, []);
});

test("a removed page must leave the registry", () => {
  const removed = change(PAGE, { status: "D", removed: ["  <p>Old</p>"] });
  const r = evaluateGuard(input({
    changes: [removed],
    registryHead: { reviewedUpdates: { "/ai-automation": "2026-11-20" } },
    registryBase: { reviewedUpdates: { "/ai-automation": "2026-11-20" } },
    lastmodHead: { "/ai-automation": "2026-11-20T00:00:00.000Z" },
  }));
  assert.ok(r.errors.some(e => e.startsWith("/ai-automation: page was removed but is still in reviewedUpdates")));
});

test("a new page is not required to be recorded", () => {
  const added = change(PAGE, { status: "A", added: ["  <h1>Brand-new page for booking</h1>"] });
  const r = evaluateGuard(input({ changes: [added], files: pageFiles }));
  assert.equal(r.ok, true);
  assert.deepEqual(r.newRoutes, ["/ai-automation"]);
});

test("invalid calendar dates fail", () => {
  for (const bad of ["2026-02-31", "2026-13-01", "2026-1-5", "04-12-2026"]) {
    const r = evaluateGuard(input({
      registryHead: { reviewedUpdates: { "/ai-automation": bad } },
      lastmodHead: { "/ai-automation": "2026-11-20T00:00:00.000Z" },
      files: pageFiles,
    }));
    assert.ok(r.errors.some(e => e === `/ai-automation: invalid calendar date "${bad}"`), bad);
  }
});

test("a future date fails", () => {
  const r = evaluateGuard(input({
    registryHead: { reviewedUpdates: { "/ai-automation": "2026-12-05" } },
    lastmodHead: { "/ai-automation": "2026-11-20T00:00:00.000Z" },
    files: pageFiles,
  }));
  assert.ok(r.errors.some(e => e.startsWith("/ai-automation: reviewed date 2026-12-05 is in the future")));
});

test("a date older than the latest substantive change fails", () => {
  const r = evaluateGuard(input({
    changes: [titleChange],
    files: pageFiles,
    registryHead: { reviewedUpdates: { "/ai-automation": "2026-12-02" } },
    registryBase: { reviewedUpdates: {} },
    lastmodHead: { "/ai-automation": "2026-12-04T00:00:00.000Z" },
    latestCommit: { "/ai-automation": "2026-12-03" },
    mainSitemap: new Set(["/ai-automation"]),
  }));
  assert.ok(r.errors.some(e => e === "/ai-automation: reviewed date 2026-12-02 is earlier than the latest change (2026-12-03)"));
});

test("a reviewed date later than the main sitemap lastmod fails", () => {
  const r = evaluateGuard(input({
    registryHead: { reviewedUpdates: { "/ai-automation": TODAY } },
    lastmodHead: { "/ai-automation": "2026-11-29T00:00:00.000Z" },
    files: pageFiles,
    mainSitemap: new Set(["/ai-automation"]),
  }));
  assert.ok(r.errors.some(e => e.startsWith("/ai-automation: main sitemap lastmod 2026-11-29 is older than reviewed date")));
});

test("a page missing from the main sitemap or marked noindex cannot be recorded", () => {
  const notInMain = evaluateGuard(input({
    registryHead: { reviewedUpdates: { "/ai-automation": TODAY } },
    lastmodHead: { "/ai-automation": "2026-12-04T00:00:00.000Z" },
    files: pageFiles,
    mainSitemap: new Set(["/"]),
  }));
  assert.ok(notInMain.errors.some(e => e === "/ai-automation: not in the main sitemap (not indexable)"));

  const noindex = evaluateGuard(input({
    registryHead: { reviewedUpdates: { "/ai-automation": TODAY } },
    lastmodHead: { "/ai-automation": "2026-12-04T00:00:00.000Z" },
    files: { [PAGE]: "export const metadata = { robots: { index: false } };" },
    mainSitemap: new Set(["/ai-automation"]),
  }));
  assert.ok(noindex.errors.some(e => e.startsWith("/ai-automation: page is not indexable")));
});

test("a registry entry for an unknown page fails", () => {
  const r = evaluateGuard(input({ registryHead: { reviewedUpdates: { "/does-not-exist": TODAY } }, lastmodHead: {} }));
  assert.ok(r.errors.some(e => e === "/does-not-exist: not a known page"));
});

test("main sitemap lastmod may not change for an unaffected page", () => {
  const r = evaluateGuard(input({
    lastmodBase: { "/contact": "2026-11-19T17:49:28.000Z" },
    lastmodHead: { "/contact": "2026-12-04T10:00:00.000Z" },
  }));
  assert.ok(r.errors.some(e => e === "/contact: lastmod changed for an unaffected page"));
});

test("an exemption with a documented reason passes; without one it fails", () => {
  const copy = titleChange;
  const ok = evaluateGuard(input({
    changes: [copy],
    files: pageFiles,
    exemptions: { "/ai-automation": { reason: "Reviewed: wording only, no SEO meaning change", date: TODAY } },
    lastmodHead: { "/ai-automation": "2026-12-04T00:00:00.000Z" },
  }));
  assert.equal(ok.ok, true, ok.errors.join("; "));
  assert.ok(ok.notes.some(n => n.startsWith("exempt: /ai-automation")));

  const shortReason = evaluateGuard(input({
    changes: [copy],
    files: pageFiles,
    exemptions: { "/ai-automation": { reason: "style", date: TODAY } },
    lastmodHead: { "/ai-automation": "2026-12-04T00:00:00.000Z" },
  }));
  assert.ok(shortReason.errors.some(e => e.startsWith("/ai-automation: substantive change is not recorded")));

  const badDate = evaluateGuard(input({
    changes: [copy],
    files: pageFiles,
    exemptions: { "/ai-automation": { reason: "Reviewed: wording only, no SEO meaning change", date: "2026-02-31" } },
    lastmodHead: { "/ai-automation": "2026-12-04T00:00:00.000Z" },
  }));
  assert.ok(badDate.errors.some(e => e.startsWith("/ai-automation: substantive change is not recorded")));
});
