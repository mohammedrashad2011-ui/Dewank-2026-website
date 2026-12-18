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
  // Words that describe nothing in particular
  "اسم", "تجاري", "تجارية", "مشروع", "جديد", "الجديد", "الأول", "العامة", "عامة", "name", "brand", "business", "new", "first", "best",
]);

// Compared in folded form so "للتجارة", "التجارة" and "تجارة" count as the same word.
function tokenKey(word: string) {
  const plain = word.replace(diacritics, "").toLowerCase();
  return foldArabic(plain.startsWith("لل") ? plain.slice(1) : plain);
}
const genericKeys = new Set([...genericWords].map(tokenKey));
export const wordKey = tokenKey;
export const isGenericWord = (word: string) => genericKeys.has(tokenKey(word));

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
  const genericCount = words.filter(isGenericWord).length;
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

// ---- Extra on-device checks (still no network, no AI) ----

// Well-known brands in Saudi Arabia and worldwide, as Latin and Arabic spellings. Used only to warn that a name is close to
// a famous mark. It is a short curated list, not a trademark database, and a match is a prompt to check, never a verdict.
const knownBrands: ReadonlyArray<readonly [string, string]> = [
  ["aramco", "أرامكو"], ["sabic", "سابك"], ["maaden", "معادن"], ["stc", "اس تي سي"], ["mobily", "موبايلي"], ["zain", "زين"],
  ["almarai", "المراعي"], ["savola", "صافولا"], ["jarir", "جرير"], ["panda", "بنده"], ["othaim", "العثيم"], ["tamimi", "التميمي"],
  ["lulu", "لولو"], ["nahdi", "النهدي"], ["extra", "إكسترا"], ["noon", "نون"], ["careem", "كريم"], ["jahez", "جاهز"],
  ["hungerstation", "هنقرستيشن"], ["mrsool", "مرسول"], ["tamara", "تمارا"], ["tabby", "تابي"], ["alrajhi", "الراجحي"],
  ["elm", "علم"], ["tawuniya", "التعاونية"], ["bupa", "بوبا"], ["alinma", "الإنماء"], ["albaik", "البيك"], ["kudu", "كودو"],
  ["herfy", "هرفي"], ["jahez", "جاهز"], ["salla", "سلة"], ["zid", "زد"],
  ["danube", "الدانوب"], ["fakieh", "فقيه"], ["bindawood", "بن داود"], ["nesto", "نستو"], ["sako", "ساكو"], ["sasco", "ساسكو"],
  ["nadec", "نادك"], ["almosafer", "المسافر"], ["mbc", "إم بي سي"], ["shahid", "شاهد"], ["sephora", "سيفورا"], ["shein", "شي إن"],
  ["carrefour", "كارفور"], ["costa", "كوستا"], ["dunkin", "دانكن"], ["kfc", "كنتاكي"], ["pizzahut", "بيتزا هت"], ["subway", "صب واي"],
  ["burgerking", "برجر كنج"], ["timhortons", "تيم هورتنز"], ["mamanoura", "ماما نورة"], ["alshaya", "الشايع"], ["centrepoint", "سنتربوينت"],
  ["homecentre", "هوم سنتر"], ["redtag", "ريد تاغ"], ["xcite", "اكسايت"], ["axiom", "اكسيوم"], ["alfardan", "الفردان"],
  ["sadafco", "صدافكو"], ["alsafi", "الصافي"], ["nova", "نوفا"], ["fitnesstime", "فتنس تايم"], ["leejam", "ليجام"],
  ["nike", "نايكي"], ["adidas", "أديداس"], ["apple", "ابل"], ["samsung", "سامسونج"], ["google", "جوجل"], ["amazon", "امازون"],
  ["microsoft", "مايكروسوفت"], ["meta", "ميتا"], ["facebook", "فيسبوك"], ["instagram", "انستغرام"], ["whatsapp", "واتساب"],
  ["tiktok", "تيك توك"], ["snapchat", "سناب شات"], ["uber", "اوبر"], ["netflix", "نتفليكس"], ["tesla", "تسلا"],
  ["toyota", "تويوتا"], ["mercedes", "مرسيدس"], ["bmw", "بي ام دبليو"], ["hyundai", "هيونداي"], ["pepsi", "بيبسي"],
  ["cocacola", "كوكاكولا"], ["mcdonalds", "ماكدونالدز"], ["starbucks", "ستاربكس"], ["ikea", "ايكيا"], ["zara", "زارا"],
  ["sony", "سوني"], ["huawei", "هواوي"], ["xiaomi", "شاومي"], ["gucci", "غوتشي"], ["rolex", "رولكس"], ["lego", "ليغو"],
];

export function foldArabic(text: string) {
  return text
    .replace(diacritics, "")
    .toLowerCase()
    .replace(/[\s\-_.]+/g, "")
    .replace(/^ال/, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

export function editDistance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = temp;
    }
  }
  return row[b.length];
}

export type BrandMatch = { brand: string; kind: "same" | "close" | "contains" };

// Compares the Arabic name and the optional Latin spelling with the curated list and an optional larger pool of names.
// Returns the strongest match or null.
export function matchBrands(inputs: readonly string[], pool: readonly string[] = []): BrandMatch | null {
  const candidates: Array<[string, string]> = [];
  for (const pair of knownBrands) for (const spelling of pair) candidates.push([spelling, pair[0]]);
  for (const label of pool) candidates.push([label, label]);

  let best: (BrandMatch & { rank: number }) | null = null;
  for (const input of inputs) {
    const folded = foldArabic(input);
    if (folded.length < 3) continue;
    for (const [spelling, label] of candidates) {
      const brand = foldArabic(spelling);
      if (brand.length < 3 || Math.abs(brand.length - folded.length) > 3 && !(brand.length >= 5 && folded.includes(brand))) continue;
      let kind: BrandMatch["kind"] | null = null;
      let rank = 0;
      if (folded === brand) { kind = "same"; rank = 3; }
      else if (brand.length >= 4 && folded.length >= 4 && editDistance(folded, brand) <= (brand.length >= 7 ? 2 : 1)) { kind = "close"; rank = 2; }
      else if ((brand.length >= 5 && folded.includes(brand)) || (folded.length >= 5 && brand.includes(folded) && folded.length >= brand.length - 1)) { kind = "contains"; rank = 1; }
      if (kind && (!best || rank > best.rank)) best = { brand: label, kind, rank };
      if (best && best.rank === 3) return { brand: best.brand, kind: best.kind };
    }
  }
  return best ? { brand: best.brand, kind: best.kind } : null;
}

export function findKnownBrandMatch(...inputs: string[]): BrandMatch | null {
  return matchBrands(inputs);
}

// The name without its generic descriptive words, when something distinctive is left. Null when nothing changes.
export function withoutGenericWords(raw: string): string | null {
  const words = normalize(raw).split(/\s+/).filter(Boolean);
  const kept = words.filter((w) => !isGenericWord(w));
  return kept.length > 0 && kept.length < words.length ? kept.join(" ") : null;
}

// How the Latin spelling would look as a domain label: lowercase letters and digits only.
export function domainLabel(latin: string) {
  return latin.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// ---- Second layer: distinctiveness and readiness ----
// Still on-device. It compares against bundled public data and word lists. It cannot know whether a name is free or
// registrable, so the strongest positive verdict it gives is "ready for the official check".

export type SectorId =
  | "none" | "food" | "realestate" | "tech" | "beauty" | "fashion" | "marketing" | "construction"
  | "education" | "health" | "auto" | "ecommerce" | "travel" | "finance";

// Words that simply describe the activity. A name made of them is weak legally and hard to tell apart from competitors.
export const sectors: ReadonlyArray<{ id: SectorId; label: string; words: readonly string[] }> = [
  { id: "none", label: "لم أحدد القطاع", words: [] },
  { id: "food", label: "مطاعم ومقاهي وأغذية", words: ["مطعم", "مطاعم", "مقهى", "كافيه", "كوفي", "قهوة", "مخبز", "حلويات", "بيتزا", "برجر", "شاورما", "مشويات", "وجبات", "طعام", "أكل", "عصائر", "شاي", "cafe", "coffee", "restaurant", "kitchen", "bakery", "burger", "pizza", "grill", "food", "bistro", "tea", "juice"] },
  { id: "realestate", label: "عقارات", words: ["عقار", "عقارات", "أملاك", "املاك", "أراضي", "مجمع", "سكن", "شقق", "فلل", "تطوير", "properties", "property", "estate", "realty", "homes", "real"] },
  { id: "tech", label: "تقنية وبرمجة", words: ["تقنية", "برمجة", "برمجيات", "حلول", "تطبيقات", "نظم", "رقمي", "رقمية", "ذكاء", "tech", "soft", "software", "systems", "digital", "cloud", "data", "ai", "labs", "app", "apps", "code"] },
  { id: "beauty", label: "تجميل وعناية", words: ["تجميل", "صالون", "عناية", "جمال", "مستحضرات", "عطور", "بشرة", "شعر", "سبا", "beauty", "salon", "spa", "care", "cosmetics", "skin", "hair", "perfume", "nails"] },
  { id: "fashion", label: "أزياء وملابس", words: ["أزياء", "ازياء", "ملابس", "موضة", "عبايات", "عباية", "فساتين", "أحذية", "احذية", "حقائب", "مجوهرات", "fashion", "wear", "style", "clothing", "boutique", "shoes", "bags"] },
  { id: "marketing", label: "تسويق وإعلان", words: ["تسويق", "إعلان", "اعلان", "دعاية", "إعلانات", "اعلانات", "إعلام", "اعلام", "تصميم", "براند", "هوية", "محتوى", "marketing", "ads", "media", "agency", "creative", "design", "branding", "social"] },
  { id: "construction", label: "مقاولات وبناء", words: ["مقاولات", "بناء", "إنشاءات", "انشاءات", "تشييد", "هندسة", "صيانة", "ديكور", "تشطيب", "contracting", "construction", "builders", "engineering", "build", "maintenance"] },
  { id: "education", label: "تعليم وتدريب", words: ["تعليم", "أكاديمية", "اكاديمية", "تدريب", "معهد", "مدرسة", "دورات", "كورس", "تعلم", "academy", "education", "training", "institute", "school", "learn", "courses"] },
  { id: "health", label: "صحة وطب", words: ["صحة", "طب", "عيادة", "عيادات", "مستشفى", "صيدلية", "أسنان", "اسنان", "علاج", "رعاية", "clinic", "health", "medical", "dental", "pharmacy", "wellness"] },
  { id: "auto", label: "سيارات", words: ["سيارات", "مركبات", "قطع", "غيار", "تأجير", "ورشة", "كراج", "إطارات", "اطارات", "motors", "auto", "cars", "garage", "tires", "rental"] },
  { id: "ecommerce", label: "متاجر وتجارة إلكترونية", words: ["متجر", "سوق", "تسوق", "بيع", "مبيعات", "أونلاين", "اونلاين", "shop", "store", "market", "mall", "online", "buy", "sell"] },
  { id: "travel", label: "سفر وسياحة", words: ["سفر", "سياحة", "رحلات", "فنادق", "حجز", "طيران", "travel", "tours", "trips", "hotel", "flights", "booking", "tourism"] },
  { id: "finance", label: "تمويل وخدمات مالية", words: ["تمويل", "استثمار", "مالية", "ماليه", "محاسبة", "تأمين", "بنك", "قروض", "finance", "capital", "invest", "investment", "pay", "insurance", "accounting", "bank"] },
];

export type Severity = "high" | "medium" | "low" | "ok";
export type Finding = { id: string; severity: Severity; text: string };

export type Evaluation = {
  ease: NameCheck;
  match: BrandMatch | null;
  distinctiveness: Finding[];
  readiness: Finding[];
  verdict: "risk" | "revise" | "ready";
  // The main reason behind the verdict, in one sentence.
  reason: string;
};

const worst = (findings: Finding[]): Severity => (findings.some((f) => f.severity === "high") ? "high" : findings.some((f) => f.severity === "medium") ? "medium" : "ok");

export function evaluateName(input: { name: string; latin: string; sector: SectorId }, brandPool: readonly string[] = []): Evaluation {
  const ease = checkBrandName(input.name);
  const latin = input.latin.trim();
  const match = ease.empty ? null : matchBrands(latin ? [input.name, latin] : [input.name], brandPool);
  const distinctiveness: Finding[] = [];
  const readiness: Finding[] = [];

  if (!ease.empty) {
    // 1. Known marks
    if (match) {
      distinctiveness.push({
        id: "known-brand",
        severity: match.kind === "contains" ? "medium" : "high",
        text: match.kind === "same" ? `الاسم مطابق لاسم معروف: ${match.brand}.` : match.kind === "close" ? `الاسم قريب جدًا من اسم معروف: ${match.brand}.` : `الاسم يتضمن اسمًا معروفًا أو يتضمنه: ${match.brand}.`,
      });
    } else {
      distinctiveness.push({ id: "known-brand", severity: "ok", text: "لم نجد تطابقًا أو تقاربًا مع الأسماء المعروفة في قاعدتنا. القاعدة جزئية، فهذا لا يضمن خلو الاسم من التشابه." });
    }

    // 2. Descriptive words for the sector
    const sector = sectors.find((s) => s.id === input.sector);
    const sectorKeys = new Set((sector?.words ?? []).map(wordKey));
    const words = ease.name.split(/[\s\-_.]+/).filter(Boolean);
    const distinctive = words.filter((w) => !isGenericWord(w));
    const descriptive = distinctive.filter((w) => sectorKeys.has(wordKey(w)));
    if (distinctive.length === 0) {
      distinctiveness.push({ id: "descriptive", severity: "high", text: "الاسم كله كلمات وصفية عامة، ويصعب تمييزه أو حمايته." });
    } else if (sector && sector.id !== "none" && descriptive.length === distinctive.length) {
      distinctiveness.push({ id: "descriptive", severity: "high", text: `الاسم كله كلمات تصف نشاطك (${sector.label}). الأسماء الوصفية أضعف حماية وأصعب تمييزًا.` });
    } else if (descriptive.length > 0 || distinctive.length < words.length) {
      distinctiveness.push({ id: "descriptive", severity: "medium", text: "فيه جزء وصفي. اجعل الجزء المميز هو الأساس، فالجزء الوصفي لا يحميه أحد." });
    } else {
      distinctiveness.push({ id: "descriptive", severity: "ok", text: sector && sector.id !== "none" ? "الاسم لا يعتمد على كلمات تصف نشاطك، وهذا يقوّي تميّزه." : "لا يعتمد على كلمات وصفية عامة. اختر قطاعك لنفحص الوصفية بدقة أكبر." });
    }
    if (input.sector === "none") distinctiveness.push({ id: "sector", severity: "low", text: "لم تحدد قطاعك، فلم نفحص وصفية الاسم لنشاطك." });

    // 3. Short names
    if (ease.name.replace(/\s/g, "").length <= 4 && !match) {
      distinctiveness.push({ id: "short", severity: "low", text: "الأسماء القصيرة غالبًا محجوزة من قبل. ابدأ بالتحقق الرسمي قبل أن تتعلق بها." });
    }

    // Readiness
    const label = domainLabel(latin);
    if (!latin) {
      readiness.push({ id: "latin", severity: "low", text: "لم تحدد كتابة لاتينية. ثبّت شكلًا واحدًا لأن الشعار والدومين وحسابات التواصل تحتاجه." });
    } else if (label.length === 0) {
      readiness.push({ id: "latin", severity: "medium", text: "الكتابة اللاتينية لا تحتوي حروفًا إنجليزية." });
    } else {
      readiness.push({ id: "domain-length", severity: label.length > 15 ? "medium" : "ok", text: label.length > 15 ? `الشكل اللاتيني (${label}) طويل للدومين وحسابات التواصل.` : `الشكل اللاتيني (${label}) بطول مناسب للدومين وحسابات التواصل.` });
      const latinEase = checkBrandName(latin);
      if (latinEase.results.some((r) => r.id === "pronunciation" && r.status !== "pass")) readiness.push({ id: "latin-pronunciation", severity: "medium", text: "نطق الشكل اللاتيني قد يكون صعبًا على غير الناطقين بالعربية." });
      if (latinEase.results.some((r) => r.id === "spelling" && r.status !== "pass")) readiness.push({ id: "latin-spelling", severity: "low", text: "الشكل اللاتيني قد يُكتب بأكثر من طريقة عند سماعه." });
    }
    if (ease.results.some((r) => r.id === "script" && r.status !== "pass")) readiness.push({ id: "script", severity: "medium", text: "يجمع العربية واللاتينية، فاختر كتابة موحدة للشعار والدومين." });
    if (ease.results.some((r) => r.id === "symbols" && r.status !== "pass")) readiness.push({ id: "symbols", severity: "medium", text: "فيه أرقام أو رموز، وهذا يصعّب الدومين وحسابات التواصل." });
  }

  const level = worst(distinctiveness);
  const easeWeak = ease.band === "weak";
  let verdict: Evaluation["verdict"] = "ready";
  let reason = "الاسم سهل ومميز في حدود ما نفحصه. الخطوة التالية التحقق الرسمي من الحجز والعلامة.";
  if (level === "high") {
    verdict = "risk";
    reason = distinctiveness.find((f) => f.severity === "high")?.text ?? reason;
  } else if (level === "medium" || easeWeak || ease.band === "fair" || worst(readiness) === "medium") {
    verdict = "revise";
    reason = distinctiveness.find((f) => f.severity === "medium")?.text ?? readiness.find((f) => f.severity === "medium")?.text ?? (easeWeak ? "بناء الاسم يحتاج تحسينًا قبل أن تعتمده." : "الاسم مقبول، وبعض النقاط تستحق التعديل.");
  }
  return { ease, match, distinctiveness, readiness, verdict, reason };
}

export const verdictLabels = { risk: "خطر مرتفع", revise: "يحتاج تعديلًا", ready: "جاهز للفحص الرسمي" } as const;

// Pre-filled WhatsApp message sent when the visitor chooses to ask for alternative names. It carries what the visitor already
// typed, so the first reply can be specific. No referral code and no tracking data: it is plain text the visitor can edit.
export function nameCheckWhatsappMessage(input: { name: string; verdict: Evaluation["verdict"]; sector: SectorId; tried: readonly string[] }) {
  const sectorLabel = sectors.find((x) => x.id === input.sector)?.label;
  const others = input.tried.filter((n) => n !== input.name).slice(0, 4);
  const lines = [
    `مرحبًا ديوانك، فحصت الاسم «${input.name}» في أداة فحص الاسم التجاري، والنتيجة: ${verdictLabels[input.verdict]}.`,
    "أرغب في معرفة تفاصيل باقة اختيار الاسم التجاري لمشروعي.",
  ];
  if (sectorLabel && input.sector !== "none") lines.push(`القطاع: ${sectorLabel}`);
  if (others.length) lines.push(`أسماء جربتها أيضًا: ${others.join("، ")}`);
  lines.push("نشاطي: ");
  return lines.join("\n");
}

