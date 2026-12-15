import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { WHATSAPP_NUMBER, whatsappUrl } from "../app/lib/whatsapp.ts";

// The GTM WhatsApp triggers match links that contain "wa.me", and the old inline builders produced exactly this shape.
const legacyBuilder = (message) => `https://wa.me/97339066649?text=${encodeURIComponent(message)}`;

test("the shared WhatsApp number is the Dewank business number", () => {
  assert.equal(WHATSAPP_NUMBER, "97339066649");
});

test("shared links are byte-identical to the links the site used before", () => {
  const messages = [
    "مرحبًا ديوانك، وصلت من الموقع",
    "Hello Dewank, I came from the SEO page.\n\nPage: /en/seo-geo-aeo",
    "طلب جديد\nالاسم: أحمد & شركاه؟ 100% #1",
    "",
  ];
  for (const message of messages) assert.equal(whatsappUrl(message), legacyBuilder(message));
});

test("links keep the wa.me host that the GTM triggers rely on", () => {
  assert.match(whatsappUrl("x"), /^https:\/\/wa\.me\/97339066649\?text=/);
});

test("the shared builder is the only place that defines the number and the link shape in these files", () => {
  const files = [
    "app/(ar)/contact/contact-form.tsx",
    "app/(en)/en/_en/contact-form.tsx",
    "app/(en)/en/_en/lib/site.ts",
    "app/(ar)/offers/ai-product-photography/package-cta.tsx",
    "app/components/sitewide-whatsapp-bridge.tsx",
  ];
  for (const file of files) {
    const source = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    // A quoted literal only: the Arabic contact form has an unrelated phone placeholder that contains these digits.
    assert.ok(!source.includes('"97339066649"'), `${file} still hardcodes the number`);
    assert.ok(!/https:\/\/wa\.me\//.test(source), `${file} still builds a wa.me link inline`);
    assert.ok(source.includes("app/lib/whatsapp"), `${file} does not use the shared builder`);
  }
});
