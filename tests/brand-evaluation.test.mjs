import test from "node:test";
import assert from "node:assert/strict";
import { evaluateName, nameCheckWhatsappMessage } from "../app/lib/brand-name-check.ts";
import pool from "../app/lib/known-brands.json" with { type: "json" };

const run = (name, sector = "none", latin = "") => evaluateName({ name, latin, sector }, pool);

test("the bundled brand data is a non-trivial list of strings", () => {
  assert.ok(Array.isArray(pool) && pool.length > 3000);
  assert.ok(pool.every((x) => typeof x === "string" && x.length >= 3));
});

test("famous names that scored 100 before are now flagged as risk", () => {
  for (const name of ["كارفور", "Spotify", "Shein", "Lenovo", "المراعي", "الدانوب", "فقيه"]) assert.equal(run(name).verdict, "risk", name);
});

test("a name made only of generic words is a risk", () => {
  assert.equal(run("اسم").verdict, "risk");
  assert.equal(run("شركة التجارة العالمية").verdict, "risk");
});

test("a name that only describes the chosen sector is a risk, a partly descriptive one needs revision", () => {
  assert.equal(run("قهوة", "food").verdict, "risk");
  assert.equal(run("بيت القهوة", "food").verdict, "revise");
});

test("the same descriptive word is not a risk in an unrelated sector", () => {
  assert.notEqual(run("قهوة", "tech").verdict, "risk");
});

test("a coined, easy name with no match is ready for the official check, never a guarantee", () => {
  const r = run("ليمونيل", "food");
  assert.equal(r.verdict, "ready");
  assert.equal(r.match, null);
  assert.ok(r.distinctiveness.some((f) => f.id === "known-brand" && f.text.includes("لا يضمن")));
});

test("a long Latin spelling is flagged for the domain", () => {
  const r = run("ليمونيل", "food", "Limoniliatlongextraname");
  assert.ok(r.readiness.some((f) => f.id === "domain-length" && f.severity === "medium"));
});

test("empty input produces no findings", () => {
  const r = run("");
  assert.equal(r.distinctiveness.length, 0);
});

test("the WhatsApp message carries the name, verdict and sector, and has no referral code or link", () => {
  const m = nameCheckWhatsappMessage({ name: "نسيم", verdict: "revise", sector: "food", tried: ["نسيم", "واحة", "ليمونيل"] });
  assert.match(m, /«نسيم»/);
  assert.match(m, /يحتاج تعديلًا/);
  assert.match(m, /القطاع: مطاعم/);
  assert.match(m, /أسماء جربتها أيضًا: واحة، ليمونيل/);
  assert.ok(!/https?:|ref|utm/i.test(m));
  assert.ok(!m.includes("5 أسماء"), "the message must not read as a request for free names");
  assert.ok(m.endsWith("نشاطي: "));
});

test("the WhatsApp message omits the sector and the tried list when there are none", () => {
  const m = nameCheckWhatsappMessage({ name: "نسيم", verdict: "ready", sector: "none", tried: ["نسيم"] });
  assert.ok(!m.includes("القطاع"));
  assert.ok(!m.includes("جربتها"));
});
