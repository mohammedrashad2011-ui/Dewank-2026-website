import assert from "node:assert/strict";
import test from "node:test";
import { emptyAnswers, fields, fileLines, fileText, languages, lineCount, rules, tasks, tones } from "../app/lib/claude-md.mjs";

const all = Object.fromEntries(Object.entries({ languages, tones, tasks, rules }).map(([key, options]) => [key, Object.keys(options)]));
const full = { ...emptyAnswers, ...all, name: "Example Coffee", what: "We sell coffee beans", field: "store", place: "Riyadh", avoid: "premium, luxury", facts: "- Delivery: 2 to 4 days\n\n* Returns: 14 days\nHours: 9 to 6" };

test("every choice is written in both languages with the same number of lines", () => {
  for (const [group, options] of Object.entries({ fields, languages, tones, tasks, rules })) for (const [key, sides] of Object.entries(options)) {
    assert.equal(sides.ar.length, sides.en.length, `${group}.${key}`);
    assert.doesNotMatch(sides.en.join(" "), /[\u0600-\u06FF]/, `${group}.${key} English side`);
    assert.doesNotMatch(sides.ar.join(" ").replace(/AI/g, ""), /[A-Za-z]/, `${group}.${key} Arabic side`);
  }
});

test("an untouched form gives the house rules and no hints", () => {
  const text = fileText(emptyAnswers, "en");
  assert.match(text, /^# My business\n\n## House rules\n\n- Ask me before/);
  assert.doesNotMatch(text, /What you sell, and who buys it|The tasks you pick/);
  assert.ok(fileLines(emptyAnswers, "en").some(entry => entry.hint), "the page still shows what is missing");
});

test("the answers reach the file in order", () => {
  const text = fileText(full, "en"), at = part => { const i = text.indexOf(part); assert.ok(i >= 0, part); return i; };
  const order = ["# Example Coffee", "We sell coffee beans.", "- Field: Online store", "- Customers are in: Riyadh", "## How to write for us", "Do not use these words: premium, luxury.", "### Social posts", "## Facts to rely on", "- Delivery: 2 to 4 days", "- Returns: 14 days", "- Hours: 9 to 6", "## Careful in this field", "## House rules"].map(at);
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.doesNotMatch(text, /- - |- \* |\n\n\n/);
});

test("the longest file stays under the 200 lines Anthropic advises", () => {
  for (const locale of ["en", "ar"]) for (const field of Object.keys(fields)) {
    const lines = lineCount(fileText({ ...full, field, facts: Array.from({ length: 40 }, (_, i) => `Fact ${i}: something true`).join("\n") }, locale));
    assert.ok(lines < 200, `${locale} ${field}: ${lines}`);
  }
});

test("typed text cannot break the shape of the file", () => {
  const text = fileText({ ...emptyAnswers, name: "A\n## B", what: "x\n- y", field: "constructor", tasks: ["toString"], facts: "\n \n" }, "ar");
  assert.match(text, /^# A ## B\n\nx - y\.\n\n## قواعد ثابتة\n/);
});
