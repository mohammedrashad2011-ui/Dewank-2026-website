import test from "node:test";
import assert from "node:assert/strict";
import { checkBrandName, findKnownBrandMatch, withoutGenericWords, domainLabel } from "../app/lib/brand-name-check.ts";

test("empty or symbol-only input is reported as empty", () => {
  assert.equal(checkBrandName("").empty, true);
  assert.equal(checkBrandName("  !!  ").empty, true);
});

test("a short clean name scores as good", () => {
  const r = checkBrandName("بيان");
  assert.equal(r.empty, false);
  assert.equal(r.band, "good");
  assert.ok(r.score >= 80);
});

test("a purely generic descriptive name scores weak and flags generic", () => {
  const r = checkBrandName("شركة التجارة العالمية");
  assert.equal(r.band, "weak");
  assert.equal(r.results.find((x) => x.id === "generic").status, "fail");
});

test("digits, symbols and no-vowel Latin names are penalised", () => {
  const r = checkBrandName("Xk7!!");
  assert.equal(r.results.find((x) => x.id === "symbols").status, "fail");
  assert.equal(r.band, "weak");
  assert.equal(checkBrandName("Brndr").results.find((x) => x.id === "pronunciation").status, "fail");
});

test("mixed Arabic and Latin is a warning, one script is not", () => {
  assert.equal(checkBrandName("ديوانك Studio").results.find((x) => x.id === "script").status, "warn");
  assert.equal(checkBrandName("Dewank").results.find((x) => x.id === "script").status, "pass");
});

test("raw score is the sum of the criteria, the shown score never exceeds it and stays within 0 to 100", () => {
  for (const name of ["نور", "Luma", "مؤسسة الأفق الذهبي للتجارة العامة", "aaa", "قمة قمة"]) {
    const r = checkBrandName(name);
    assert.equal(r.rawScore, r.results.reduce((s, x) => s + x.points, 0));
    assert.ok(r.score <= r.rawScore && r.score >= 0 && r.score <= 100);
  }
});

test("a failed core criterion caps the score below good", () => {
  const generic = checkBrandName("شركة التجارة العالمية");
  assert.ok(generic.score <= 54 && generic.capped);
  const tiny = checkBrandName("Xk7!!");
  assert.ok(tiny.score <= 54);
});

test("the same input always gives the same result", () => {
  assert.deepEqual(checkBrandName("لمسة"), checkBrandName("لمسة"));
});

test("a famous brand is matched by Arabic, Latin and close spellings", () => {
  assert.equal(findKnownBrandMatch("المراعي").kind, "same");
  assert.equal(findKnownBrandMatch("Nike").brand, "nike");
  assert.equal(findKnownBrandMatch("Nikee").kind, "close");
  assert.equal(findKnownBrandMatch("نسيم", "Nasim"), null);
  assert.equal(findKnownBrandMatch("نون", "Noon").kind, "same");
});

test("generic words can be stripped only when something distinctive remains", () => {
  assert.equal(withoutGenericWords("نسيم للتجارة"), "نسيم");
  assert.equal(withoutGenericWords("شركة التجارة"), null);
  assert.equal(withoutGenericWords("نسيم"), null);
});

test("domain label keeps only lowercase letters and digits", () => {
  assert.equal(domainLabel("Nasim Co."), "nasimco");
});
