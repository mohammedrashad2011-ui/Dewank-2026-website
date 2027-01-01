// What the Arabic name gift is: price, address, styles and letters. Shared by the pages, the checkout and the file builder.

/**
 * Dewank Products are priced in US dollars (owner's decision, 24 Dec 2026). No price localization here. One exception, approved
 * the same day because XPay asks for it: the product page also shows about how much that is in Egyptian pounds. XPay's test page
 * showed EGP 809.74 on 24 Dec 2026. The page now reads the day's rate (pounds.ts);
 * this stored amount is used only when that fails. The payment page always shows the exact amount.
 */
export const giftPrice = { amount: "15.00", label: "$15", currency: "USD", pounds: 810 };
export const giftPath = "/products/arabic-name-gift";

export const styles = [
  { key: "ruqaa", en: "Ruqaa", ar: "رقعة", noteEn: "Everyday handwriting, short and confident", noteAr: "خط الكتابة اليومي، قصير وواثق" },
  { key: "naskh", en: "Naskh", ar: "نسخ", noteEn: "The classic book hand, clear and balanced", noteAr: "خط الكتب، واضح ومتزن" },
  { key: "nastaliq", en: "Nastaliq", ar: "نستعليق", noteEn: "Flowing and slanted, loved in poetry", noteAr: "مائل وانسيابي، خط الشعر" },
  { key: "kufi", en: "Kufi", ar: "كوفي", noteEn: "Straight lines and strong angles", noteAr: "خطوط مستقيمة وزوايا قوية" },
  { key: "poster", en: "Poster", ar: "ملصق", noteEn: "Thick strokes, made to be big", noteAr: "عريض، مصمم للحجم الكبير" },
  { key: "classic", en: "Classic", ar: "كلاسيكي", noteEn: "Tall and elegant, close to old print", noteAr: "طويل وأنيق، قريب من الطباعة القديمة" },
];
const styleKeys = new Set(styles.map(style => style.key));
export const isStyle = key => styleKeys.has(key);

/** Letters only, without accents or capitals, for comparing names. */
export const plain = text => text.normalize("NFD").replace(/[^a-z]/gi, "").toLowerCase();

const letters = {
  "ا": ["alif", "a"], "أ": ["alif with hamza", "a, o or u"], "إ": ["alif with hamza below", "i or e"], "آ": ["alif madda", "long aa"], "ب": ["baa", "b"],
  "ت": ["taa", "t"], "ث": ["thaa", "th, as in think"], "ج": ["jeem", "j"], "ح": ["haa", "deep h"], "د": ["daal", "d"], "ر": ["raa", "r"], "ز": ["zaay", "z"],
  "س": ["seen", "s"], "ش": ["sheen", "sh"], "ص": ["saad", "heavy s"], "ط": ["taa, heavy", "heavy t"], "غ": ["ghayn", "gh"], "ف": ["faa", "f"], "ك": ["kaaf", "k"],
  "ل": ["laam", "l"], "م": ["meem", "m"], "ن": ["noon", "n"], "ه": ["haa", "h"], "ة": ["taa marbuta", "a, at the end"], "و": ["waaw", "w, oo or o"], "ي": ["yaa", "y or ee"],
};
/** Each letter in reading order (right to left): the letter, its name and its sound. */
export const spell = ar => [...ar].map(letter => {
  const entry = letters[letter];
  if (!entry) throw new Error(`No letter entry for ${letter}`);
  return { letter, name: entry[0], sound: entry[1] };
});

const breaksAfter = new Set([..."اأإآدذرزوؤةى"]);
const dotCount = { "ب": 1, "ت": 2, "ث": 3, "ج": 1, "خ": 1, "ذ": 1, "ز": 1, "ش": 3, "ض": 1, "ظ": 1, "غ": 1, "ف": 1, "ق": 2, "ن": 1, "ي": 2, "ة": 2 };
/** What to check on a stencil: the parts that join, in reading order, and how many dots the word has. */
export function anatomy(ar) {
  const groups = [""];
  [...ar].forEach((letter, i, all) => {
    groups[groups.length - 1] += letter;
    if (breaksAfter.has(letter) && i < all.length - 1) groups.push("");
  });
  return { groups, dots: [...ar].reduce((sum, letter) => sum + (dotCount[letter] ?? 0), 0) };
}
