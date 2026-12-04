// SEO Sitemap Guard: pure rules, no git or file-system access.
// The CLI (scripts/sitemap-guard.mjs) collects the inputs and calls evaluateGuard().
import path from "node:path";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** A real calendar date in YYYY-MM-DD form (rejects 2026-02-31 and similar). */
export function isCalendarDate(value) {
  if (typeof value !== "string" || !DATE_RE.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

/** Public route of a page file, using the same rules as the lastmod script; null if not a public page. */
export function routeOfPage(file) {
  const m = /^app\/(?:(.*)\/)?page\.tsx$/.exec(file);
  if (!m) return null;
  const segments = (m[1] ?? "").split("/").filter(s => s && !(s.startsWith("(") && s.endsWith(")")));
  if (segments.some(s => s.startsWith("_") || s === "api")) return null;
  return "/" + segments.join("/");
}

// Code that handles prices, currency, country detection, price caching, tracking or styling.
// These lines are owned by the pricing, tracking and design tracks and never count as SEO copy.
// Limit: a visible sentence that happens to contain one of these identifiers is ignored too,
// so reviewers must still read the diff of any page whose copy is edited in the same line.
// Code-only pricing and country-detection identifiers. Price amounts and offer names are handled per text
// fragment instead, so a price change never hides a copy change on the same line.
const PRICING_RE = new RegExp([
  "offerPricing", "priceCurrency", "priceSAR", "[Ss]torageKey", "updateEvent", "fallbackCurrencyCode",
  "api\\.country\\.is", "useOfferPrice", "useOfferCountry", "useLocalizedOfferCountry", "setOfferCountry",
  "normalizeOfferCountry", "pricing-snapshot", "pricingSnapshot", "getPricingSnapshotTime",
  "getNameIdentityBundleSaving", "isYearEndOfferActive", "yearEndOffer", "gcc\\(", "currency:",
  "\"[A-Z]{3}\"", "export const (dynamic|revalidate|runtime)", "\\bsnapshot\\b", "visibilityState",
  "PricingSnapshot",
].join("|"));

// Presentational pricing modules: price panels, country and currency handling, price caching.
// Every copy string in these files is pricing presentation and is excluded. Reviewed list; add a file here
// only after confirming it holds no SEO copy. Changes to these files never make a page affected.
const PRICING_MODULE_RE = /(^|\/)(offer-pricing|promotional-price|use-offer-price|localized-offer|localized-price|video-localized-price|pricing-snapshot-refresh)\.(ts|tsx)$|(^|\/)pricing-snapshot\/route\.ts$/;

// Code that runs logic (checks, errors, browser APIs, formatting). Its quoted strings are not copy.
const CODE_RE = /typeof |===|!==|\bthrow\b|Error\(|EventListener|window\.|document\.|response\.|\.ok\b|fetch\(|Number\.|DateTimeFormat|Intl\.|timeZone|Cache-Control|localStorage|sessionStorage|JSON\.|Object\.|\.catch\(|\.then\(|\bawait\b|\basync\b|RangeError|isFinite|new Date\(|toISOString\(|getTime\(|FractionDigits|numberingSystem/;

// Layout and styling: class names, inline styles and CSS properties.
const STYLE_RE = /\b(color|background(-color)?|font(-size|-family|-weight)?|padding|margin|display|gap|grid-template-columns|transform|opacity|border(-radius)?|max-width|min-height|align-items|justify-content|z-index|line-height|letter-spacing|box-shadow|text-align|position|overflow(-x|-y)?|aspect-ratio|scroll-margin-top|scroll-behavior|animation|transition)\s*:/;

// Attributes that carry no reader-facing copy. alt, title and aria-label stay in the check.
const NON_COPY_ATTR = /\b(className|class|style|id|href|src|srcSet|sizes|loading|fetchPriority|rel|target|role|type|width|height|key|tabIndex|data-[\w-]+)\s*=\s*("[^"\n]*"|'[^'\n]*'|\{[^{}]*\})/g;

// Currency words: amounts can change without any copy change, so currency names are not compared.
const CURRENCY_WORDS_RE = /ريال سعودي|ريال|دولار|\b(SAR|USD|EGP|QAR|AED|KWD|BHD|OMR)\b/g;

// Quoted identifiers and slugs (routes, keys, file names) and bare JavaScript keywords are not copy.
const IDENTIFIER_RE = /^[a-z0-9]+([-_./][a-z0-9]+)+$/;
const KEYWORD_RE = /^(null|true|false|undefined|rtl|ltr|ar|en|button|link|string|number|object|none|block|flex|grid)$/i;

/** Lines that never carry visible copy or SEO meaning: comments, imports, directives, tracking, code, styling. */
function isIgnorable(line) {
  const t = line.trim();
  if (!t) return true;
  if (/^(\/\/|\/\*|\*)/.test(t)) return true;
  if (/^import\s/.test(t)) return true;
  if (/^["']use (client|server)["'];?$/.test(t)) return true;
  if (/^(\.\.\.)?[\w.$]+,?$/.test(t)) return true; // a bare identifier such as `...price,`
  if (/dataLayer|gtag\(|fbq\(|data-track|trackEvent|track[A-Z]\w*\(/.test(t)) return true;
  if (PRICING_RE.test(t)) return true;
  if (CODE_RE.test(t)) return true;
  if (STYLE_RE.test(t)) return true;
  return false;
}

/** Text a reader or search engine can see in one line: quoted strings, JSX text, and code-free text. */
export function textFragments(line) {
  let stripped = line.replace(NON_COPY_ATTR, " ");
  if (/<[A-Za-z]/.test(stripped)) stripped = stripped.replace(/=\s*\{[^{}]*\}/g, " ");
  stripped = stripped
    .replace(/\$\{[^}]*\}/g, " ")
    .replace(/\{\s*[A-Za-z_$][\w$.[\]"'-]*\s*\}/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/(^|[\s([,])\/?[\w.-]+(\/[\w.-]+)+/g, " ")
    .replace(/\/\/.*$/, " ");
  const out = [];
  for (const m of stripped.matchAll(/"([^"\n]*)"|'([^'\n\\]*)'|`([^`\n]*)`/g)) out.push(m[1] ?? m[2] ?? m[3] ?? "");
  for (const m of stripped.matchAll(/>([^<>{}\n]+)</g)) out.push(m[1]);
  if (!/[<>{}=;()[\]"'`]/.test(stripped.trim())) out.push(stripped);
  return out.filter(f => {
    const v = f.trim();
    return !IDENTIFIER_RE.test(v) && !KEYWORD_RE.test(v);
  });
}

/** True when a line contains reader-facing text with at least one three-letter word. */
export function hasVisibleText(line) {
  return textFragments(line).some(f => /\p{L}{3,}/u.test(fragmentKey(f)));
}

/** Comparison key for a text fragment: lower case, no digits or punctuation, single spaces. */
function fragmentKey(text) {
  return text
    .replace(CURRENCY_WORDS_RE, " ")
    .toLowerCase()
    .replace(/[0-9٠-٩۰-۹]+/g, "")
    .replace(/[.,:;!?،؛؟()"'`\-–—_*&|/\\]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Changed copy that makes a change substantive. Text fragments that move, get re-wrapped or
 * re-tagged cancel out; only copy that was added or removed remains. Empty when not substantive.
 * @returns {{sign:"+"|"-", line:string, text:string}[]}
 */
export function triggeringLines(added, removed, file = null) {
  if (file && PRICING_MODULE_RE.test(file)) return [];
  const plus = new Map();
  const minus = new Map();
  const tally = (map, text, line) => {
    const key = fragmentKey(text);
    if (!key) return;
    const entry = map.get(key) ?? { text: text.trim(), line: line.trim(), count: 0 };
    entry.count += 1;
    map.set(key, entry);
  };
  for (const line of added) if (!isIgnorable(line)) for (const f of textFragments(line)) tally(plus, f, line);
  for (const line of removed) if (!isIgnorable(line)) for (const f of textFragments(line)) tally(minus, f, line);
  const out = [];
  for (const key of new Set([...plus.keys(), ...minus.keys()])) {
    const diff = (plus.get(key)?.count ?? 0) - (minus.get(key)?.count ?? 0);
    if (diff === 0 || !/\p{L}{3,}/u.test(key)) continue;
    const entry = plus.get(key) ?? minus.get(key);
    out.push({ sign: diff > 0 ? "+" : "-", line: entry.line, text: entry.text });
  }
  return out;
}

/** Substantive when reader-facing copy was added or removed, after moved text cancels out. */
export function substantiveChange(added, removed, file = null) {
  return triggeringLines(added, removed, file).length > 0;
}

function resolveSpecifier(fromFile, spec, fileSet) {
  let base;
  if (spec.startsWith("@/")) base = spec.slice(2);
  else if (spec.startsWith(".")) base = path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), spec));
  else return null;
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`, `${base}/page.tsx`]) {
    if (fileSet.has(candidate)) return candidate;
  }
  return null;
}

function specifiers(source) {
  const out = [];
  for (const m of source.matchAll(/(?:import|export)\s+(?:[^'"`;]*?\s+from\s+)?["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g)) {
    out.push(m[1] ?? m[2]);
  }
  return out;
}

const NOINDEX_RE = /noindex|index:\s*false|\bredirect\(/;

/**
 * Evaluate the guard.
 * @param {object} input
 * @param {{file:string,status:string,added:string[],removed:string[]}[]} input.changes  changes in the range
 * @param {Record<string,string>} input.files  current source of every app .ts/.tsx file
 * @param {{reviewedUpdates:Record<string,string>}} input.registryHead
 * @param {{reviewedUpdates:Record<string,string>}} input.registryBase
 * @param {Record<string,string>} input.lastmodHead  route -> ISO timestamp (known pages)
 * @param {Record<string,string>} input.lastmodBase
 * @param {Set<string>|null} input.mainSitemap  routes in the built main sitemap, or null when not built
 * @param {Record<string,string>} input.latestCommit  route -> YYYY-MM-DD of the latest substantive commit to its folder in the range
 * @param {Record<string,{reason:string,date:string}>} input.exemptions
 * @param {string} input.today  YYYY-MM-DD (UTC)
 */
export function evaluateGuard(input) {
  const {
    changes = [], files = {}, registryHead = { reviewedUpdates: {} }, registryBase = { reviewedUpdates: {} },
    lastmodHead = {}, lastmodBase = {}, mainSitemap = null, latestCommit = {}, exemptions = {}, today,
  } = input;
  const errors = [];
  const notes = [];
  const fileSet = new Set(Object.keys(files));
  const statusOf = new Map(changes.map(c => [c.file, c.status]));

  // 1. Which modules changed substantively in the range.
  const substantive = new Set();
  const removedRoutes = new Set();
  for (const c of changes) {
    if (!/\.(tsx?|mjs)$/.test(c.file) || !c.file.startsWith("app/")) continue;
    if (c.status === "D") {
      substantive.add(c.file);
      const route = routeOfPage(c.file);
      if (route) removedRoutes.add(route);
    } else if (substantiveChange(c.added, c.status === "A" ? [] : c.removed, c.file)) {
      substantive.add(c.file);
    }
  }

  // 2. Reverse import graph, so a shared component reaches every page that renders it.
  const importers = new Map();
  for (const [file, source] of Object.entries(files)) {
    for (const spec of specifiers(source)) {
      const target = resolveSpecifier(file, spec, fileSet);
      if (!target) continue;
      if (!importers.has(target)) importers.set(target, new Set());
      importers.get(target).add(file);
    }
  }
  const pageFiles = [...fileSet].filter(f => routeOfPage(f) !== null);
  const seeds = [...substantive];
  // Layouts and templates wrap every page below them, so they reach all of them.
  for (const f of substantive) {
    if (/(^|\/)(layout|template)\.tsx$/.test(f)) {
      const dir = path.posix.dirname(f);
      for (const p of pageFiles) if (p.startsWith(`${dir}/`)) seeds.push(p);
    }
  }
  const seen = new Set();
  const affectedPageFiles = new Set();
  const queue = [...seeds];
  while (queue.length) {
    const f = queue.pop();
    if (seen.has(f)) continue;
    seen.add(f);
    if (routeOfPage(f) !== null) affectedPageFiles.add(f);
    for (const importer of importers.get(f) ?? []) queue.push(importer);
  }

  const routeFile = new Map();
  for (const f of pageFiles) routeFile.set(routeOfPage(f), f);
  const newRoutes = new Set();
  for (const f of affectedPageFiles) {
    const route = routeOfPage(f);
    if (statusOf.get(f) === "A") newRoutes.add(route);
  }
  const affectedRoutes = new Set([...affectedPageFiles].map(routeOfPage).filter(r => !newRoutes.has(r)));

  // 3. Every affected page must be recorded, unless exempted with a documented reason.
  const exempt = new Set();
  for (const route of affectedRoutes) {
    const ex = exemptions[route];
    if (ex && typeof ex.reason === "string" && ex.reason.trim().length >= 10 && isCalendarDate(ex.date)) {
      exempt.add(route);
      notes.push(`exempt: ${route} (${ex.reason})`);
    } else if (!(route in registryHead.reviewedUpdates)) {
      const hint = latestCommit[route] ? ` (latest substantive change ${latestCommit[route]})` : "";
      errors.push(`${route}: substantive change is not recorded in reviewedUpdates${hint}`);
    }
  }
  for (const route of removedRoutes) {
    if (route in registryHead.reviewedUpdates) errors.push(`${route}: page was removed but is still in reviewedUpdates`);
  }

  // 4. Every registered date must be valid, current, eligible, and consistent with the main sitemap.
  for (const [route, date] of Object.entries(registryHead.reviewedUpdates)) {
    if (!isCalendarDate(date)) { errors.push(`${route}: invalid calendar date "${date}"`); continue; }
    if (date > today) errors.push(`${route}: reviewed date ${date} is in the future`);
    if (!(route in lastmodHead)) { errors.push(`${route}: not a known page`); continue; }
    const changedInPr = registryBase.reviewedUpdates[route] !== date;
    if (changedInPr && !affectedRoutes.has(route) && !exempt.has(route)) {
      errors.push(`${route}: registered without a substantive change in this range`);
    }
    if (affectedRoutes.has(route) && latestCommit[route] && date < latestCommit[route]) {
      errors.push(`${route}: reviewed date ${date} is earlier than the latest change (${latestCommit[route]})`);
    }
    if (mainSitemap && !mainSitemap.has(route)) errors.push(`${route}: not in the main sitemap (not indexable)`);
    const file = routeFile.get(route);
    if (file && NOINDEX_RE.test(files[file] ?? "")) errors.push(`${route}: page is not indexable (noindex or redirect)`);
    const lastmod = lastmodHead[route];
    if (lastmod && lastmod.slice(0, 10) < date) {
      errors.push(`${route}: main sitemap lastmod ${lastmod.slice(0, 10)} is older than reviewed date ${date}`);
    }
  }

  // 5. Main sitemap lastmod may change only for affected or newly reviewed pages.
  const keys = new Set([...Object.keys(lastmodBase), ...Object.keys(lastmodHead)]);
  for (const route of keys) {
    if (lastmodBase[route] === lastmodHead[route]) continue;
    if (!(route in lastmodBase) || !(route in lastmodHead)) continue; // new or removed page
    if (affectedRoutes.has(route) || exempt.has(route)) continue;
    if (registryBase.reviewedUpdates[route] !== registryHead.reviewedUpdates[route]) continue;
    errors.push(`${route}: lastmod changed for an unaffected page`);
  }

  return {
    ok: errors.length === 0,
    errors,
    notes,
    affectedRoutes: [...affectedRoutes].sort(),
    newRoutes: [...newRoutes].sort(),
  };
}
