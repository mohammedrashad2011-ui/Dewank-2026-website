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

// ---- what is not copy ---------------------------------------------------------------------------

// Code-only identifiers for pricing, country detection, price caching and rendering config. Lines that
// contain them carry no reader-facing text. Prices are compared separately (see priceTokens), so a
// price change is never hidden by these identifiers.
const PRICING_RE = new RegExp([
  "offerPricing", "priceCurrency", "[Ss]torageKey", "updateEvent", "fallbackCurrencyCode",
  "api\\.country\\.is", "useOfferPrice", "useOfferCountry", "useLocalizedOfferCountry", "setOfferCountry",
  "normalizeOfferCountry", "pricing-snapshot", "pricingSnapshot", "getPricingSnapshotTime",
  "getNameIdentityBundleSaving", "isYearEndOfferActive", "yearEndOffer", "gcc\\(", "currency:",
  "\"[A-Z]{3}\"", "export const (dynamic|revalidate|runtime)", "\\bsnapshot\\b", "visibilityState",
  "PricingSnapshot",
].join("|"));

// Presentational pricing modules: price panels, labels, country and currency handling, price caching.
// Their copy is pricing presentation and is excluded. A change in these files is substantive only when a
// price value changes (see priceValueTriggers). Reviewed list: add a file only after confirming it holds no SEO copy.
const PRICING_MODULE_RE = /(^|\/)(offer-pricing|promotional-price|use-offer-price|localized-offer|localized-price|video-localized-price|pricing-snapshot-refresh)\.(ts|tsx)$|(^|\/)pricing-snapshot\/route\.ts$/;

// Code that runs logic (checks, errors, browser APIs, formatting). Its quoted strings are not copy.
const CODE_RE = /typeof |===|!==|\bthrow\b|Error\(|EventListener|window\.|document\.|response\.|\.ok\b|fetch\(|Number\.|DateTimeFormat|Intl\.|timeZone|Cache-Control|localStorage|sessionStorage|JSON\.|Object\.|\.catch\(|\.then\(|\bawait\b|\basync\b|RangeError|isFinite|new Date\(|toISOString\(|getTime\(|FractionDigits|numberingSystem/;

// Layout and styling: class names, inline styles and CSS properties.
const STYLE_RE = /\b(color|background(-color)?|font(-size|-family|-weight)?|padding|margin|display|gap|grid-template-columns|transform|opacity|border(-radius)?|max-width|min-height|align-items|justify-content|z-index|line-height|letter-spacing|box-shadow|text-align|position|overflow(-x|-y)?|aspect-ratio|scroll-margin-top|scroll-behavior|animation|transition)\s*:/;

// Attributes that carry no reader-facing copy. alt, title and aria-label stay in the check.
const NON_COPY_ATTR = /\b(className|class|style|id|href|src|srcSet|sizes|loading|fetchPriority|rel|target|role|type|width|height|key|tabIndex|data-[\w-]+)\s*=\s*("[^"\n]*"|'[^'\n]*'|\{[^{}]*\})/g;

// Currency words are not compared as copy: the amount is compared as a price token instead.
const CURRENCY_WORDS_RE = /ريال سعودي|ريال|دولار|\b(SAR|USD|EGP|QAR|AED|KWD|BHD|OMR)\b/g;

// Quoted identifiers and slugs (routes, keys, file names) and bare JavaScript keywords are not copy.
const IDENTIFIER_RE = /^[a-z0-9]+([-_./][a-z0-9]+)+$/;
const KEYWORD_RE = /^(null|true|false|undefined|rtl|ltr|ar|en|button|link|string|number|object|none|block|flex|grid)$/i;

/** Lines that never carry visible copy or SEO meaning: comments, imports, directives, tracking, code, styling. */
// A route-map entry: one quoted root-relative path mapped to another, e.g. `"/en/offers/x": "/offers/x",`, or a bare
// quoted path in a list. These are URL wiring (hreflang, sitemap and language maps), not reader-facing copy. Both
// sides must be paths with no whitespace, so a sentence that happens to contain a path is still copy.
// Route slugs are lower-case ASCII (`/en/offers/x`). A pair may map single-segment routes (`"/en": "/"`); a bare list
// item needs at least two segments, so a single token such as `"/month"` is still copy.
const SLUG = String.raw`[a-z0-9._~-]`;
const PAIR_PATH = String.raw`["'\`]\/(?:${SLUG}+(?:\/${SLUG}*)*)?["'\`]`;
const BARE_PATH = String.raw`["'\`]\/${SLUG}+(?:\/${SLUG}*)+["'\`]`;
const ROUTE_MAP_ENTRY_RE = new RegExp(String.raw`^(${PAIR_PATH}\s*:\s*${PAIR_PATH}|${BARE_PATH})\s*,?$`);

function isIgnorable(line) {
  const t = line.trim();
  if (!t) return true;
  if (ROUTE_MAP_ENTRY_RE.test(t)) return true;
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

// ---- prices: an actual price change is substantive; a change of how a price is shown is not -------

const LITERAL_PRICE_TEXT_RE = /(\d[\d,.]*)\s*(?:ريال(?:\s+سعودي)?|SAR|USD|EGP|QAR|AED|دولار)/g;
const DYNAMIC_PRICE_TEXT_RE = /\$\{[^}]*\}\s*(?:ريال(?:\s+سعودي)?|SAR|USD|EGP|QAR|AED|دولار)/g;
const PRICE_FIELD_RE = /\bprice(?:SAR|USD|EGP)?\s*:\s*(?:"(\d[\d,.]*)"|(\d[\d,.]*)|([^,}\n]+))/g;

/**
 * Price tokens of one line: "N:<amount>" for a literal amount, "D" for an amount read at runtime.
 * Comment lines are skipped. These are collected even when the line is otherwise ignored.
 */
export function priceTokens(line) {
  const t = line.trim();
  if (!t || /^(\/\/|\/\*|\*)/.test(t)) return [];
  const out = [];
  for (const m of line.matchAll(LITERAL_PRICE_TEXT_RE)) out.push(`N:${m[1].replace(/,/g, "")}`);
  for (const _ of line.matchAll(DYNAMIC_PRICE_TEXT_RE)) out.push("D");
  for (const m of line.matchAll(PRICE_FIELD_RE)) {
    const literal = m[1] ?? m[2];
    if (literal) out.push(`N:${literal.replace(/,/g, "")}`);
    else if (/resolve|amount|Price|offer/i.test(m[3] ?? "")) out.push("D");
  }
  return out;
}

/** Unmatched price tokens. A runtime amount cancels a literal amount on the other side (source change only). */
function priceTriggers(plusTokens, minusTokens) {
  const p = [...plusTokens];
  const m = [...minusTokens];
  const removeOne = (arr, value) => {
    const i = arr.indexOf(value);
    if (i >= 0) { arr.splice(i, 1); return true; }
    return false;
  };
  for (const tok of [...p]) if (removeOne(m, tok)) removeOne(p, tok);
  for (const tok of [...p]) if (tok === "D" && m.some(x => x.startsWith("N:"))) { removeOne(m, m.find(x => x.startsWith("N:"))); removeOne(p, tok); }
  for (const tok of [...m]) if (tok === "D" && p.some(x => x.startsWith("N:"))) { removeOne(p, p.find(x => x.startsWith("N:"))); removeOne(m, tok); }
  return [
    ...p.map(tok => ({ sign: "+", line: "", text: `price ${tok}` })),
    ...m.map(tok => ({ sign: "-", line: "", text: `price ${tok}` })),
  ];
}

/**
 * Price rows of a pricing module, keyed by offer: `"key": gcc(a, b, c, d)`.
 * A row whose amounts changed, or a row that was removed, is an actual price change.
 * A new row is not: it is not shown anywhere until the pricing release gate uses it.
 */
const PRICE_ROW_RE = /^\s*"?([\w-]+)"?\s*:\s*gcc\(([^)]*)\)/;
function priceRows(lines) {
  const rows = new Map();
  for (const line of lines) {
    const m = PRICE_ROW_RE.exec(line);
    if (m) rows.set(m[1], m[2].replace(/\s+/g, ""));
  }
  return rows;
}
function priceValueTriggers(added, removed) {
  const plus = priceRows(added);
  const minus = priceRows(removed);
  const out = [];
  for (const [key, values] of minus) {
    if (!plus.has(key)) out.push({ sign: "-", line: key, text: `price row ${key}` });
    else if (plus.get(key) !== values) out.push({ sign: "+", line: key, text: `price changed ${key}` });
  }
  return out;
}

// ---- copy ----------------------------------------------------------------------------------------

/**
 * A visible "last updated" label with its date. Changing only this label is not a content change: the date
 * must follow the last substantive change, which the guard checks through the registry instead.
 */
const DATE_LABEL_RE = /آخر تحديث|Last updated|Updated on/i;
const DATE_TOKEN_RE = /\d|يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر|January|February|March|April|May|June|July|August|September|October|November|December/i;
/** One text fragment that is only a last-updated label with its date (no other words of three letters or more). */
export function isDateFragment(fragment) {
  if (!DATE_LABEL_RE.test(fragment)) return false;
  const rest = fragment
    .replace(/آخر تحديث|Last updated|Updated on/gi, " ")
    .replace(new RegExp(DATE_TOKEN_RE.source, "gi"), " ")
    .replace(/[^\p{L}]+/gu, " ");
  return rest.trim().split(/\s+/).every(w => w.length < 3);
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
  if (!/[<>{}=;()[\]"'`:]/.test(stripped.trim())) out.push(stripped);
  return out.filter(f => {
    const v = f.trim();
    return !IDENTIFIER_RE.test(v) && !KEYWORD_RE.test(v);
  });
}

/** True when a line contains reader-facing text with at least one three-letter word. */
export function hasVisibleText(line) {
  return textFragments(line).some(f => /\p{L}{3,}/u.test(fragmentKey(f)));
}

/** Comparison key for a text fragment: lower case, no digits, currency words or punctuation. */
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
 * What makes a change substantive: reader-facing copy added or removed (moved or re-tagged text cancels out),
 * and actual price changes (literal amounts that changed; a runtime amount replacing a literal one is a
 * change of how the price is sourced, not of the price). Empty when not substantive.
 * @returns {{sign:"+"|"-", line:string, text:string}[]}
 */
export function triggeringLines(added, removed, file = null) {
  if (file && PRICING_MODULE_RE.test(file)) return priceValueTriggers(added, removed);
  const plus = new Map();
  const minus = new Map();
  const tally = (map, text, line) => {
    const key = fragmentKey(text);
    if (!key) return;
    const entry = map.get(key) ?? { text: text.trim(), line: line.trim(), count: 0 };
    entry.count += 1;
    map.set(key, entry);
  };
  for (const line of added) if (!isIgnorable(line)) for (const f of textFragments(line)) if (!isDateFragment(f)) tally(plus, f, line);
  for (const line of removed) if (!isIgnorable(line)) for (const f of textFragments(line)) if (!isDateFragment(f)) tally(minus, f, line);
  const out = [];
  for (const key of new Set([...plus.keys(), ...minus.keys()])) {
    const diff = (plus.get(key)?.count ?? 0) - (minus.get(key)?.count ?? 0);
    if (diff === 0 || !/\p{L}{3,}/u.test(key)) continue;
    const entry = plus.get(key) ?? minus.get(key);
    out.push({ sign: diff > 0 ? "+" : "-", line: entry.line, text: entry.text });
  }
  const plusPrices = added.flatMap(priceTokens);
  const minusPrices = removed.flatMap(priceTokens);
  out.push(...priceTriggers(plusPrices, minusPrices).map(t => ({ ...t, line: t.text })));
  return out;
}

/** Substantive when reader-facing copy or an actual price changed, after moved text cancels out. */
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
const EXEMPTION_REASON_MIN = 10;

/**
 * Evaluate the guard.
 * @param {object} input
 * @param {{file:string,status:string,added:string[],removed:string[]}[]} input.changes  changes in the range
 * @param {Record<string,string>} input.files  current source of every app .ts/.tsx file
 * @param {{reviewedUpdates:Record<string,string>, baselinePaths?:string[]}} input.registryHead
 * @param {{reviewedUpdates:Record<string,string>}} input.registryBase
 * @param {Record<string,string>} input.lastmodHead  route -> ISO timestamp (committed fallback)
 * @param {Record<string,string>} input.lastmodBase
 * @param {Set<string>|null} input.mainSitemap  routes in the built main sitemap XML (null when not built)
 * @param {Map<string,string>|null} input.mainXml  route -> YYYY-MM-DD <lastmod> in the built main sitemap XML
 * @param {Map<string,string>|null} input.priorityXml  route -> YYYY-MM-DD <lastmod> in the built priority sitemap XML
 * @param {Record<string,string>} input.latestCommit  route -> YYYY-MM-DD of the latest substantive commit to its own folder
 * @param {Record<string,string>} input.fileLatest  changed file -> YYYY-MM-DD of its latest substantive commit in range
 * @param {Set<string>} input.rangeCommits  full SHAs of the commits in this change
 * @param {Record<string,{reason:string,date:string,commit:string}>} input.exemptions
 * @param {string} input.today  YYYY-MM-DD (UTC)
 */
export function evaluateGuard(input) {
  const {
    changes = [], files = {}, registryHead = { reviewedUpdates: {}, baselinePaths: [] }, registryBase = { reviewedUpdates: {} },
    lastmodHead = {}, lastmodBase = {}, mainSitemap = null, mainXml = null, priorityXml = null,
    latestCommit = {}, fileLatest = {}, rangeCommits = new Set(), exemptions = {}, today,
  } = input;
  const reviewed = registryHead.reviewedUpdates;
  const baseline = new Set(registryHead.baselinePaths ?? []);
  const errors = [];
  const notes = [];
  const fileSet = new Set(Object.keys(files));
  const statusOf = new Map(changes.map(c => [c.file, c.status]));

  // 0. The guard only passes on a built site: the sitemaps it checks are the ones that ship.
  if (mainSitemap === null || mainXml === null) errors.push("main sitemap XML not found in the build: run npm run build first");
  if (priorityXml === null) errors.push("priority sitemap XML not found in the build: run npm run build first");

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
  const reach = (start) => {
    const seen = new Set();
    const queue = [start];
    while (queue.length) {
      const f = queue.pop();
      if (seen.has(f)) continue;
      seen.add(f);
      for (const importer of importers.get(f) ?? []) queue.push(importer);
    }
    return seen;
  };
  // Each substantive module, and each layout or template, reaches the pages below or importing it.
  const routeDate = new Map(); // route -> latest date of any substantive change that reaches it
  const affectedPageFiles = new Set();
  const bump = (route, date) => { if (date && (!routeDate.get(route) || date > routeDate.get(route))) routeDate.set(route, date); };
  for (const seed of substantive) {
    const sources = [seed];
    if (/(^|\/)(layout|template)\.tsx$/.test(seed)) {
      const dir = path.posix.dirname(seed);
      for (const p of pageFiles) if (p.startsWith(`${dir}/`)) sources.push(p);
    }
    for (const src of sources) {
      for (const f of reach(src)) {
        const route = routeOfPage(f);
        if (route === null) continue;
        affectedPageFiles.add(f);
        bump(route, fileLatest[seed]);
      }
    }
  }

  const routeFile = new Map();
  for (const f of pageFiles) routeFile.set(routeOfPage(f), f);
  const newRoutes = new Set();
  for (const f of affectedPageFiles) {
    const route = routeOfPage(f);
    if (statusOf.get(f) === "A") newRoutes.add(route);
  }
  const affectedRoutes = new Set([...affectedPageFiles].map(routeOfPage).filter(r => !newRoutes.has(r)));
  // The latest substantive change of a page: its own folder, or a shared module that reaches it.
  const effectiveLatest = new Map();
  for (const route of affectedRoutes) {
    const candidates = [latestCommit[route], routeDate.get(route)].filter(Boolean);
    if (candidates.length) effectiveLatest.set(route, candidates.sort().at(-1));
  }

  // 3. Every affected page must be recorded. An exemption is valid only for this change (its commit is in
  //    this range), only with a documented reason, and only for a page this change actually affects.
  const exempt = new Set();
  for (const [route, ex] of Object.entries(exemptions)) {
    const commitInRange = typeof ex?.commit === "string" && rangeCommits.has(ex.commit);
    if (!commitInRange) {
      errors.push(`${route}: exemption is bound to a commit that is not in this change; remove it`);
      continue;
    }
    if (!affectedRoutes.has(route)) {
      errors.push(`${route}: exemption is not needed in this change; remove it`);
      continue;
    }
    if (typeof ex.reason !== "string" || ex.reason.trim().length < EXEMPTION_REASON_MIN || !isCalendarDate(ex.date)) {
      errors.push(`${route}: exemption needs a reason of at least ${EXEMPTION_REASON_MIN} characters and a valid date`);
      continue;
    }
    exempt.add(route);
    notes.push(`exempt: ${route} (${ex.reason}, commit ${ex.commit.slice(0, 7)})`);
  }
  for (const route of affectedRoutes) {
    if (exempt.has(route) || route in reviewed) continue;
    const hint = effectiveLatest.get(route) ? ` (latest substantive change ${effectiveLatest.get(route)})` : "";
    errors.push(`${route}: substantive change is not recorded in reviewedUpdates${hint}`);
  }
  for (const route of removedRoutes) {
    if (route in reviewed) errors.push(`${route}: page was removed but is still in reviewedUpdates`);
  }

  // 4. Every registered date must be valid, current, eligible, and consistent with the built sitemaps.
  for (const [route, date] of Object.entries(reviewed)) {
    if (!isCalendarDate(date)) { errors.push(`${route}: invalid calendar date "${date}"`); continue; }
    if (date > today) errors.push(`${route}: reviewed date ${date} is in the future`);
    if (!(route in lastmodHead)) { errors.push(`${route}: not a known page`); continue; }
    const changedInPr = registryBase.reviewedUpdates[route] !== date;
    if (changedInPr && !affectedRoutes.has(route) && !exempt.has(route)) {
      errors.push(`${route}: registered without a substantive change in this change`);
    }
    if (affectedRoutes.has(route) && effectiveLatest.get(route) && date < effectiveLatest.get(route)) {
      errors.push(`${route}: reviewed date ${date} is earlier than the latest change (${effectiveLatest.get(route)})`);
    }
    if (mainSitemap && !mainSitemap.has(route)) errors.push(`${route}: not in the main sitemap (not indexable)`);
    const file = routeFile.get(route);
    if (file && NOINDEX_RE.test(files[file] ?? "")) errors.push(`${route}: page is not indexable (noindex or redirect)`);
    // Built XML: the main sitemap lastmod and the priority sitemap lastmod must carry the reviewed date.
    const mainDate = mainXml?.get(route);
    if (mainXml && mainDate && mainDate < date) {
      errors.push(`${route}: main sitemap lastmod ${mainDate} is older than reviewed date ${date}`);
    }
    if (priorityXml) {
      const prio = priorityXml.get(route);
      if (prio === undefined) errors.push(`${route}: missing from the priority sitemap`);
      else if (prio !== date) errors.push(`${route}: priority sitemap lastmod ${prio} does not match reviewed date ${date}`);
    }
  }
  // The built main sitemap must not be older than a page's latest change, in the XML that ships.
  for (const route of affectedRoutes) {
    const mainDate = mainXml?.get(route);
    const latest = effectiveLatest.get(route);
    if (mainDate && latest && mainDate < latest) errors.push(`${route}: main sitemap lastmod ${mainDate} is older than the latest change (${latest})`);
  }
  // The priority sitemap lists exactly the reviewed pages, plus new pages that are not in the baseline.
  if (priorityXml) {
    for (const [route] of priorityXml) {
      if (!(route in reviewed) && baseline.has(route)) errors.push(`${route}: baseline page in the priority sitemap without a record`);
    }
  }

  // 5. Main sitemap lastmod may change only for affected or newly reviewed pages.
  const keys = new Set([...Object.keys(lastmodBase), ...Object.keys(lastmodHead)]);
  for (const route of keys) {
    if (lastmodBase[route] === lastmodHead[route]) continue;
    if (!(route in lastmodBase) || !(route in lastmodHead)) continue; // new or removed page
    if (affectedRoutes.has(route) || exempt.has(route)) continue;
    if (registryBase.reviewedUpdates[route] !== reviewed[route]) continue;
    errors.push(`${route}: lastmod changed for an unaffected page`);
  }

  return {
    ok: errors.length === 0,
    errors,
    notes,
    affectedRoutes: [...affectedRoutes].sort(),
    newRoutes: [...newRoutes].sort(),
    effectiveLatest: Object.fromEntries([...effectiveLatest].sort()),
  };
}
