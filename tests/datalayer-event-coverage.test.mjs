import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

// Static check, no network. Every dataLayer event the code pushes must be listed here, so a new event cannot
// ship without someone deciding whether GTM needs a trigger for it.
// Source of truth for "covered": GTM container GTM-PG525ZFN live version 15 (26 Nov 2026). Update this list when GTM is published.
const COVERED_BY_GTM_V15 = new Set([
  "contact_whatsapp_submit", // trigger "CE - contact_whatsapp_submit" -> contact_intent
  "whatsapp_click", // link-click trigger on wa.me (canonical tag); the pushed event is an extra signal
  "prompt_gift_click",
  "offer_select",
  "home_offer_select",
  "cro_package_select",
]);

// Draft exists in GTM workspace 17 (trigger 53, tag 54) but is NOT published and NOT tested yet.
const PENDING_GTM_PUBLISH = new Set(["generate_lead"]);

// Pushed on purpose without a GTM tag. Each needs a reason.
const INTENTIONALLY_UNTRACKED = {
  sitewide_whatsapp_click: "the same click is counted through the wa.me link-click trigger",
  article_share: "no reporting need decided yet; add a GTM trigger before relying on it",
  bithan_cta_click: "case-study page events, passed as a prop name; not a conversion",
  bithan_service_click: "case-study page events, passed as a prop name; not a conversion",
  gift_download: "free guide or free tool file taken (download or copy); no GTM tag yet, add a trigger before reporting on it; never carries typed text",
  product_name_view: "digital product step, no GTM tag until the owner approves one; never carries the typed name",
  product_checkout_start: "digital product step, no GTM tag until the owner approves one",
  product_checkout_cancel: "digital product step, no GTM tag until the owner approves one",
  product_purchase: "digital product sale, counted by the payment provider; add a GTM trigger before reporting on it in GA4",
  product_file_download: "digital product step, no GTM tag until the owner approves one",
  product_notify_click: "interest while checkout is closed; the click itself is already counted by the wa.me link-click trigger, this adds style and language only",
  brand_name_check_run: "free-tool preview, no GTM tag until the owner approves publishing it; carries score band only, never the typed name",
  brand_name_check_cta_click: "free-tool preview, no GTM tag until the owner approves publishing it",
  brand_name_check_whatsapp_click: "free-tool preview; the click itself is already counted by the wa.me link-click trigger, this adds verdict and sector only",
};

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const info = statSync(path);
    if (info.isDirectory()) walk(path, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(path);
  }
  return out;
}

function pushedEvents() {
  const found = new Set();
  for (const file of walk("app")) {
    const source = readFileSync(file, "utf8");
    for (const match of source.matchAll(/\bevent:\s*["']([a-z0-9_]+)["']/g)) found.add(match[1]);
    for (const match of source.matchAll(/eventName=["']([a-z0-9_]+)["']/g)) found.add(match[1]);
  }
  return [...found].sort();
}

test("every dataLayer event in the code is classified", () => {
  const known = new Set([...COVERED_BY_GTM_V15, ...PENDING_GTM_PUBLISH, ...Object.keys(INTENTIONALLY_UNTRACKED)]);
  const unclassified = pushedEvents().filter((name) => !known.has(name));
  assert.deepEqual(unclassified, [], `Unclassified dataLayer events: ${unclassified.join(", ")}. Add a GTM trigger or list them with a reason.`);
});

test("classification list has no stale entries", () => {
  const present = new Set(pushedEvents());
  const all = [...COVERED_BY_GTM_V15, ...PENDING_GTM_PUBLISH, ...Object.keys(INTENTIONALLY_UNTRACKED)];
  const stale = all.filter((name) => !present.has(name));
  assert.deepEqual(stale, [], `Listed but no longer pushed by the code: ${stale.join(", ")}`);
});

test("generate_lead stays flagged until it is published and tested in GTM", () => {
  assert.ok(PENDING_GTM_PUBLISH.has("generate_lead"));
});

// GTM v15 trigger "EV - home offers grid" (home_offers_view) watches the CSS selector .home-offer-grid on "/".
// If the homepage no longer renders it, the event silently stops. This was lost once in the redesign.
test("the homepage keeps the .home-offer-grid element GTM watches", () => {
  const source = readFileSync("app/components/sculpted/home.tsx", "utf8");
  assert.ok(/className="home-offer-grid"/.test(source), "home.tsx must render an element with class home-offer-grid");
});
