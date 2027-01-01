// Copy for the sample store and the three packages of the online store offer (Arabic and English). The sample stores are
// fictional and labelled as illustrative. Package prices come from offer-pricing.ts. Product prices in the sample are a
// share of the starter package price, so they follow the visitor's currency and are never typed here.
import type { OfferPriceKey } from "../offer-pricing";

export type Locale = "ar" | "en";
export type StoreKey = "perfume" | "abaya" | "gifts";
export type PlanKey = "start" | "sell" | "launch";

export const storeOrder: readonly StoreKey[] = ["perfume", "abaya", "gifts"];
export const planOrder: readonly PlanKey[] = ["start", "sell", "launch"];
export const planPrice: Readonly<Record<PlanKey, OfferPriceKey>> = { start: "store-start", sell: "store-sell", launch: "store-launch" };

/** Four products per store, each with its price as a share of the starter package. */
export const productShare: Readonly<Record<StoreKey, readonly [number, number, number, number]>> = {
  perfume: [0.32, 0.26, 0.14, 0.2],
  abaya: [0.28, 0.32, 0.38, 0.3],
  gifts: [0.18, 0.24, 0.1, 0.12],
};

type Store = { tab: string; name: string; line: string; products: readonly [string, string, string, string] };

type StageCopy = {
  nameLabel: string;
  namePlaceholder: string;
  storesLabel: string;
  shelfLabel: string;
  add: string;
  remove: string;
  bag: string;
  empty: string;
  total: string;
  pay: string;
  payValue: string;
  ship: string;
  shipValue: string;
  checkout: string;
  again: string;
  orderNo: string;
  stamp: string;
 
  done: string;
  stepsLabel: string;
  steps: readonly (readonly [string, string])[];
  note: string;
  cta: string;
  ctaNamed: (name: string) => string;
  stores: Readonly<Record<StoreKey, Store>>;
};

export const stageCopy: Readonly<Record<Locale, StageCopy>> = {
  ar: {
    nameLabel: "اسم متجرك",
    namePlaceholder: "اكتبه وشاهده على الواجهة",
    storesLabel: "اختر نوع المتجر",
    shelfLabel: "منتجات المتجر",
    add: "أضف للسلة",
    remove: "أزل من السلة",
    bag: "سلة العميل",
    empty: "السلة فارغة. أضف منتجًا من الرف.",
    total: "الإجمالي",
    pay: "الدفع",
    payValue: "بطاقة",
    ship: "الشحن",
    shipValue: "توصيل للمنزل",
    checkout: "أتمم الطلب",
    again: "ابدأ طلبًا جديدًا",
    orderNo: "طلب رقم 0001",
    stamp: "أول طلب",
    done: "تم الطلب التجريبي. هكذا يصلك أول طلب.",
    stepsLabel: "ما الذي نجهزه لك",
    steps: [
      ["الواجهة", "نضبط قالب المنصة باسمك وألوانك وبنراتك."],
      ["الرف", "نرفع منتجاتك ونرتب أقسامها وصورها."],
      ["الدفع والشحن", "نربط ما تتيحه المنصة لنشاطك وبلدك."],
      ["أول طلب", "نجرّب الشراء كاملًا قبل أن تعلن عن متجرك."],
    ],
    note: "نموذج توضيحي بمتاجر وأسعار خيالية. شكل متجرك يتبع قالب المنصة وهويتك.",
    cta: "ابدأ متجرك",
    ctaNamed: (name) => `ابدأ متجر ${name}`,
    stores: {
      perfume: { tab: "عطور", name: "مسك الدار", line: "عطور وبخور تُحضَّر بكميات قليلة", products: ["عطر العنبر", "عطر الليل", "مبخرة خزف", "عود معتّق"] },
      abaya: { tab: "عبايات", name: "ظِلال", line: "قصّات هادئة لكل يوم", products: ["عباية سوداء", "عباية رملية", "عباية مطرزة", "عباية كتان"] },
      gifts: { tab: "هدايا", name: "علبة فرح", line: "هدايا جاهزة للتقديم", products: ["علبة شوكولاتة", "صندوق هدية", "تمر محشي", "شمعة معطرة"] },
    },
  },
  en: {
    nameLabel: "Store name",
    namePlaceholder: "Type it and see it on the sign",
    storesLabel: "Choose a store type",
    shelfLabel: "Store products",
    add: "Add to bag",
    remove: "Remove",
    bag: "Customer's bag",
    empty: "The bag is empty. Add a product from the shelf.",
    total: "Total",
    pay: "Payment",
    payValue: "Card",
    ship: "Shipping",
    shipValue: "Home delivery",
    checkout: "Place the order",
    again: "Start a new order",
    orderNo: "Order no. 0001",
    stamp: "First order",
    done: "Sample order placed. This is how your first order arrives.",
    stepsLabel: "What we set up for you",
    steps: [
      ["The storefront", "We set the platform theme with your name, colours and banners."],
      ["The shelf", "We upload your products and arrange their categories and photos."],
      ["Payment and shipping", "We connect what the platform offers for your business and country."],
      ["The first order", "We test a full purchase before you announce the store."],
    ],
    note: "An illustrative example with fictional stores and prices. Your store follows the platform theme and your identity.",
    cta: "Start your store",
    ctaNamed: (name) => `Start the ${name} store`,
    stores: {
      perfume: { tab: "Perfume", name: "House of Musk", line: "Perfume and incense made in small batches", products: ["Amber perfume", "Night perfume", "Ceramic burner", "Aged oud"] },
      abaya: { tab: "Abayas", name: "Shades", line: "Quiet cuts for every day", products: ["Black abaya", "Sand abaya", "Embroidered abaya", "Linen abaya"] },
      gifts: { tab: "Gifts", name: "Box of Joy", line: "Gifts that are ready to give", products: ["Chocolate box", "Gift box", "Filled dates", "Scented candle"] },
    },
  },
};

type Plan = { name: string; fits: string; points: readonly string[]; cta: string; message: string };
type Row = { label: string; values: readonly [string | boolean, string | boolean, string | boolean] };

export const planCopy: Readonly<Record<Locale, { best: string; from: string; once: string; yes: string; no: string; feature: string; plans: Readonly<Record<PlanKey, Plan>>; rows: readonly Row[] }>> = {
  ar: {
    best: "الأنسب لأغلب المتاجر",
    from: "دفعة واحدة",
    once: "لا يشمل اشتراك المنصة",
    yes: "مشمول",
    no: "غير مشمول",
    feature: "ما تستلمه",
    plans: {
      start: { name: "البداية", fits: "لديك منتجات قليلة وتريد البدء بسرعة.", points: ["متجر على سلة أو زد", "حتى 10 منتجات", "الدفع والشحن والسياسات", "التسليم خلال 5–7 أيام عمل"], cta: "ابدأ بالبداية", message: "باقة البداية" },
      sell: { name: "البيع", fits: "تريد أوصافًا جاهزة وتتبعًا يعمل قبل أول إعلان.", points: ["كل ما في البداية", "حتى 30 منتجًا مع كتابة الوصف", "SEO أساسي وGA4 وبكسل إعلاني", "التسليم خلال 7–10 أيام عمل"], cta: "ابدأ بباقة البيع", message: "باقة البيع" },
      launch: { name: "الانطلاقة", fits: "تريد متجرًا كاملًا بصوره ورسائله جاهزًا للإعلان.", points: ["كل ما في البيع", "حتى 60 منتجًا", "6 صور منتجات بالذكاء الاصطناعي", "التسليم خلال 10–14 يوم عمل"], cta: "ابدأ بالانطلاقة", message: "باقة الانطلاقة" },
    },
    rows: [
      { label: "إنشاء المتجر على سلة أو زد", values: [true, true, true] },
      { label: "تخصيص القالب بشعارك وألوانك", values: [true, true, true] },
      { label: "رفع المنتجات وترتيب الأقسام", values: ["حتى 10", "حتى 30", "حتى 60"] },
      { label: "بنرات الواجهة", values: ["2", "5", "8"] },
      { label: "ربط الدفع والشحن المتاحين في المنصة", values: [true, true, true] },
      { label: "صفحات الشحن والاستبدال والخصوصية", values: [true, true, true] },
      { label: "زر واتساب", values: [true, true, true] },
      { label: "تجربة طلب كامل قبل التسليم", values: [true, true, true] },
      { label: "كتابة وصف المنتجات", values: [false, true, true] },
      { label: "SEO أساسي للأقسام والمنتجات", values: [false, true, true] },
      { label: "ربط GA4 وبكسل إعلاني واحد", values: [false, true, true] },
      { label: "صور منتجات بالذكاء الاصطناعي", values: [false, false, "6 صور"] },
      { label: "نصوص رسائل واتساب للمتابعة", values: [false, false, "5 رسائل"] },
      { label: "شرح إدارة المتجر", values: ["دليل مكتوب", "جلسة 30 دقيقة", "جلسة 60 دقيقة"] },
      { label: "جولات التعديل", values: ["1", "2", "3"] },
      { label: "الدعم بعد التسليم", values: ["7 أيام", "14 يومًا", "21 يومًا"] },
    ],
  },
  en: {
    best: "Right for most stores",
    from: "One payment",
    once: "Platform subscription not included",
    yes: "Included",
    no: "Not included",
    feature: "What you receive",
    plans: {
      start: { name: "Starter", fits: "You have a few products and want to start selling quickly.", points: ["A store on Salla or Zid", "Up to 10 products", "Payment, shipping and policies", "Delivered in 5–7 working days"], cta: "Choose Starter", message: "Starter package" },
      sell: { name: "Selling", fits: "You want descriptions written and tracking working before your first ad.", points: ["Everything in Starter", "Up to 30 products with descriptions", "Basic SEO, GA4 and an ad pixel", "Delivered in 7–10 working days"], cta: "Choose Selling", message: "Selling package" },
      launch: { name: "Launch", fits: "You want a complete store, with photos and messages, ready for ads.", points: ["Everything in Selling", "Up to 60 products", "Six AI product photos", "Delivered in 10–14 working days"], cta: "Choose Launch", message: "Launch package" },
    },
    rows: [
      { label: "Store created on Salla or Zid", values: [true, true, true] },
      { label: "Theme set with your logo and colours", values: [true, true, true] },
      { label: "Products uploaded and categories arranged", values: ["Up to 10", "Up to 30", "Up to 60"] },
      { label: "Storefront banners", values: ["2", "5", "8"] },
      { label: "Payment and shipping options the platform offers", values: [true, true, true] },
      { label: "Shipping, exchange and privacy pages", values: [true, true, true] },
      { label: "WhatsApp button", values: [true, true, true] },
      { label: "Full test order before delivery", values: [true, true, true] },
      { label: "Product descriptions", values: [false, true, true] },
      { label: "Basic SEO for categories and products", values: [false, true, true] },
      { label: "GA4 and one ad pixel connected", values: [false, true, true] },
      { label: "AI product photos", values: [false, false, "6 photos"] },
      { label: "WhatsApp follow-up messages, written", values: [false, false, "5 messages"] },
      { label: "Learning to run the store", values: ["Written guide", "30-minute session", "60-minute session"] },
      { label: "Revision rounds", values: ["1", "2", "3"] },
      { label: "Support after delivery", values: ["7 days", "14 days", "21 days"] },
    ],
  },
};
