// Preliminary shape check for a brand name. Pure rules, no network, no AI.
// It scores how the name is built (length, pronunciation, spelling, genericness). It says nothing about whether the
// name is free, registrable or protected. That needs the official searches.

export type CheckStatus = "pass" | "warn" | "fail";

export type CheckId =
  | "length"
  | "words"
  | "pronunciation"
  | "spelling"
  | "symbols"
  | "generic"
  | "script"
  | "repetition";

export type CheckResult = {
  id: CheckId;
  status: CheckStatus;
  points: number;
  max: number;
  // Number the interface turns into a sentence (letters, words, hard letters and so on). Null when not needed.
  detail: number | null;
};

export type NameCheck = {
  empty: boolean;
  name: string;
  // Sum of the criteria, before any cap.
  rawScore: number;
  // Shown score. A failed core criterion (length, symbols, generic words) caps it at 54 and any other failure at 79,
  // so a name with a serious problem cannot read as good on the strength of the easy criteria.
  score: number;
  capped: boolean;
  band: "good" | "fair" | "weak";
  results: CheckResult[];
};

const arabicLetter = /[\u0621-\u064A\u0671-\u06D3]/;
const latinLetter = /[A-Za-z]/;
const digit = /[0-9\u0660-\u0669]/;
const diacritics = /[\u064B-\u065F\u0670\u0640]/g;

// Letters that non-Arabic speakers find hard to say, and letters whose spelling is easy to confuse when heard.
const hardArabic = new Set([..."عغخحقضظصطثذ"]);
const ambiguousArabic = new Set([..."ةهىأإؤئءظضذز"]);

const genericWords = new Set([
  // Arabic
  "شركة", "مؤسسة", "مجموعة", "للتجارة", "التجارة", "التجارية", "للخدمات", "الخدمات", "حلول", "للحلول",
  "العالمية", "الدولية", "الوطنية", "السعودية", "الخليج", "الخليجية", "العربية", "المتحدة", "للتسويق", "التسويق",
  "للاستشارات", "الاستشارات", "التقنية", "للتقنية", "المتقدمة", "الحديثة", "الرائدة", "للمقاولات", "المقاولات",
  // Latin
  "company", "co", "group", "trading", "solutions", "services", "global", "international", "holding", "enterprises",
  "ltd", "llc", "corp", "saudi", "arabia", "gulf", "tech", "technology", "marketing", "consulting", "agency",
]);

function normalize(input: string) {
  return input.replace(diacritics, "").replace(/\s+/g, " ").trim();
}

function tokens(name: string) {
  return name
    .toLowerCase()
    .split(/[\s\-_.]+/)
    .filter(Boolean);
}

function longestConsonantRun(word: string) {
  let run = 0;
  let best = 0;
  for (const char of word.toLowerCase()) {
    if (/[a-z]/.test(char) && !/[aeiouy]/.test(char)) {
      run += 1;
      best = Math.max(best, run);
    } else {
      run = 0;
    }
  }
  return best;
}

function result(id: CheckId, status: CheckStatus, max: number, detail: number | null = null): CheckResult {
  const points = status === "pass" ? max : status === "warn" ? Math.round(max / 2) : 0;
  return { id, status, points, max, detail };
}

export function checkBrandName(raw: string): NameCheck {
  const name = normalize(raw);
  const letters = [...name].filter((c) => arabicLetter.test(c) || latinLetter.test(c));
  if (letters.length === 0) return { empty: true, name, rawScore: 0, score: 0, capped: false, band: "weak", results: [] };

  const words = tokens(name);
  const arabicLetters = letters.filter((c) => arabicLetter.test(c));
  const latinLetters = letters.filter((c) => latinLetter.test(c));

  // 1. Length, counted in letters only.
  const length = letters.length;
  const lengthStatus: CheckStatus = length < 3 || length > 20 ? "fail" : length > 14 ? "warn" : "pass";

  // 2. Number of words.
  const wordsStatus: CheckStatus = words.length >= 4 ? "fail" : words.length === 3 ? "warn" : "pass";

  // 3. Pronunciation: hard Arabic letters, long Latin consonant runs, Latin words without any vowel.
  const hardCount = arabicLetters.filter((c) => hardArabic.has(c)).length;
  const latinWords = words.filter((w) => /[a-z]/.test(w));
  const runs = Math.max(0, ...latinWords.map(longestConsonantRun));
  const noVowel = latinWords.some((w) => w.replace(/[^a-z]/g, "").length >= 3 && !/[aeiouy]/.test(w));
  let pronunciation: CheckStatus = "pass";
  if (hardCount >= 5 || runs >= 5 || noVowel) pronunciation = "fail";
  else if (hardCount >= 3 || runs >= 4) pronunciation = "warn";

  // 4. Spelling when heard: ambiguous Arabic letters and doubled Latin consonants.
  const ambiguousCount = arabicLetters.filter((c) => ambiguousArabic.has(c)).length;
  const doubledLatin = (name.toLowerCase().match(/([b-df-hj-np-tv-z])\1/g) || []).length;
  const spellingLoad = ambiguousCount + doubledLatin;
  const spelling: CheckStatus = spellingLoad >= 5 ? "fail" : spellingLoad >= 3 ? "warn" : "pass";

  // 5. Digits and symbols.
  const hasDigit = [...name].some((c) => digit.test(c));
  const hasSymbol = [...name].some((c) => !arabicLetter.test(c) && !latinLetter.test(c) && !digit.test(c) && c !== " " && c !== "-");
  const hasHyphen = name.includes("-");
  const symbols: CheckStatus = hasSymbol ? "fail" : hasDigit || hasHyphen ? "warn" : "pass";

  // 6. Generic descriptive words.
  const genericCount = words.filter((w) => genericWords.has(w)).length;
  const generic: CheckStatus = genericCount === 0 ? "pass" : genericCount === words.length ? "fail" : "warn";

  // 7. One script only.
  const script: CheckStatus = arabicLetters.length > 0 && latinLetters.length > 0 ? "warn" : "pass";

  // 8. Repetition: three equal letters in a row, or the same word twice.
  const tripled = /(.)\1\1/u.test(name.toLowerCase());
  const repeatedWord = new Set(words).size < words.length;
  const repetition: CheckStatus = tripled || repeatedWord ? "fail" : "pass";

  const results = [
    result("length", lengthStatus, 15, length),
    result("words", wordsStatus, 10, words.length),
    result("pronunciation", pronunciation, 15, hardCount || runs || null),
    result("spelling", spelling, 15, spellingLoad),
    result("symbols", symbols, 10),
    result("generic", generic, 15, genericCount),
    result("script", script, 10),
    result("repetition", repetition, 10),
  ];

  const rawScore = results.reduce((sum, r) => sum + r.points, 0);
  const coreFail = results.some((r) => r.status === "fail" && (r.id === "length" || r.id === "symbols" || r.id === "generic"));
  const anyFail = results.some((r) => r.status === "fail");
  const cap = coreFail ? 54 : anyFail ? 79 : 100;
  const score = Math.min(rawScore, cap);
  return { empty: false, name, rawScore, score, capped: score < rawScore, band: score >= 80 ? "good" : score >= 55 ? "fair" : "weak", results };
}
