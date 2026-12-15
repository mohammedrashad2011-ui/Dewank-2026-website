import assert from "node:assert/strict";
import test from "node:test";
import { formatLeadEmailText } from "../app/lib/crm/smtp-notifier.mjs";

test("the enquiry email lists every captured field", () => {
  const text = formatLeadEmailText({
    reference: "11111111-2222-3333-4444-555555555555", name: "Sara", phone: "+966500000000",
    email: "sara@example.com", company: "Sara Studio", brief: "Need a brand name for a bakery", locale: "ar",
    service: "brand-naming", offer: "brand-naming",
  });
  for (const part of ["Reference: 1111", "Name: Sara", "WhatsApp: +966500000000", "Email: sara@example.com", "Company: Sara Studio", "Language: ar", "Service: brand-naming", "Offer: brand-naming", "Brief: Need a brand name for a bakery"]) {
    assert.ok(text.includes(part), "missing: " + part);
  }
});

test("optional fields the visitor left empty are marked, not dropped", () => {
  const text = formatLeadEmailText({ reference: "r", name: "A", phone: "+1", email: null, company: null, brief: null, locale: "en", service: "not-sure", offer: null });
  assert.ok(text.includes("Email: not provided") && text.includes("Company: not provided") && text.includes("Brief: not provided"));
  assert.ok(text.includes("Offer: Direct contact"));
});
