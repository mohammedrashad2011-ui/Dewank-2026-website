// Content for the interactive parts of the product photography offer (Arabic and English pages).
// Every picture is a showcase of an invented product. The "phone photo" side is a simulation and is labelled as one.
export type Locale = "ar" | "en";
type Text = Record<Locale, string>;

export type StudioProduct = {
  id: string;
  name: Text;
  /** What the picture of the finished scene shows. */
  after: Text;
  /** What has to stay true to the product. */
  keep: Text;
  /** What the scene adds around it. */
  scene: Text;
};

export const studioProducts: StudioProduct[] = [
  {
    id: "perfume",
    name: { ar: "عطور", en: "Perfume" },
    after: { ar: "زجاجة عطر على طاولة خشبية بجانب ستارة وضوء نافذة دافئ", en: "Perfume bottle on a wooden table beside a curtain in warm window light" },
    keep: { ar: "شكل الزجاجة ولون العطر ونص الملصق", en: "Bottle shape, liquid colour and label text" },
    scene: { ar: "ضوء نافذة دافئ يمر عبر الزجاج ويظهر على الخشب", en: "Warm window light that passes through the glass and lands on the wood" },
  },
  {
    id: "serum",
    name: { ar: "عناية وتجميل", en: "Skincare" },
    after: { ar: "سيروم للعناية بالبشرة مع علبته وكوب ماء على حجر فاتح", en: "Skincare serum with its box and a glass of water on pale stone" },
    keep: { ar: "لون العبوة والقطارة وتفاصيل العلبة", en: "Bottle colour, dropper and box details" },
    scene: { ar: "حجر فاتح وانعكاس ماء يعطي إحساسًا بالنقاء", en: "Pale stone and a water reflection for a clean, fresh feel" },
  },
  {
    id: "coffee",
    name: { ar: "قهوة", en: "Coffee" },
    after: { ar: "كيس قهوة على رخام أسود تحت شعاع ضوء دافئ", en: "Coffee pouch on black marble under a warm shaft of light" },
    keep: { ar: "ملمس الكيس والملصق ودرجة التحميص المكتوبة", en: "Pouch texture, label and the roast printed on it" },
    scene: { ar: "شعاع ضوء واحد وخلفية داكنة تضع الكيس في المنتصف", en: "One shaft of light on a dark set, so the pouch leads" },
  },
  {
    id: "dates",
    name: { ar: "تمور وهدايا", en: "Dates and gifts" },
    after: { ar: "علبة تمور خضراء على حجر مع حبات تمر وضوء غروب دافئ", en: "Green dates gift box on stone with a few dates in warm evening light" },
    keep: { ar: "لون العلبة والإطار الذهبي والملصق", en: "Box colour, gold border and label" },
    scene: { ar: "أجواء ضيافة تصلح لرمضان والأعياد والهدايا", en: "A hospitality mood for Ramadan, Eid and gifting" },
  },
  {
    id: "jewellery",
    name: { ar: "مجوهرات", en: "Jewellery" },
    after: { ar: "قلادة ذهبية بهلال ولؤلؤة على خلفية داكنة ناعمة", en: "Gold crescent necklace with a pearl on a soft dark set" },
    keep: { ar: "شكل السلسلة والهلال ولون الذهب واللؤلؤة", en: "Chain, crescent shape, gold tone and pearl" },
    scene: { ar: "إضاءة جانبية تظهر لمعان الذهب من دون وهج", en: "Side light that shows the gold without glare" },
  },
  {
    id: "abaya",
    name: { ar: "عبايات", en: "Abayas" },
    after: { ar: "عباية سوداء بتطريز برونزي معلقة أمام جدار طيني وضوء شمس", en: "Black abaya with bronze embroidery hanging against a clay wall in sunlight" },
    keep: { ar: "القصّة والتطريز ولون القماش", en: "Cut, embroidery and fabric colour" },
    scene: { ar: "جدار طيني وضوء شمس يظهران حركة القماش", en: "A clay wall and sunlight that show how the fabric falls" },
  },
];

export const studioCopy = {
  ar: {
    title: "تصوير منتجات يناسب نوع منتجك",
    intro: "صورتك من الجوال هي البداية. اختر نوع المنتج، ثم اسحب الخط لتقارن بينها وبين المشهد النهائي.",
    tabs: "اختر نوع المنتج", before: "صورة الجوال", after: "الصورة النهائية",
    drag: "اسحب للمقارنة بين صورة الجوال والصورة النهائية", dragValue: (n: number) => `الصورة النهائية ظاهرة بنسبة ${n}%`,
    keep: "ما نحافظ عليه", scene: "ما يضيفه المشهد", beforeAlt: (name: string) => `محاكاة لصورة جوال عادية: ${name}`,
    note: "أمثلة استعراضية لمنتجات ابتكرناها، وصورة الجوال فيها محاكاة. هي ليست أعمال عملاء.",
  },
  en: {
    title: "Product photography for the kind of product you sell",
    intro: "Your phone photo is the starting point. Pick a product type, then drag the line to compare it with the finished scene.",
    tabs: "Choose a product type", before: "Phone photo", after: "Finished image",
    drag: "Drag to compare the phone photo with the finished image", dragValue: (n: number) => `${n}% of the finished image is showing`,
    keep: "What we keep", scene: "What the scene adds", beforeAlt: (name: string) => `Simulated everyday phone photo: ${name}`,
    note: "These are showcase examples of products we invented, and the phone photos are simulated. They are not client work.",
  },
} as const;

export type Direction = { id: string; name: Text; use: Text };
export const directions: Direction[] = [
  { id: "cinematic", name: { ar: "سينمائي", en: "Cinematic" }, use: { ar: "لواجهة المتجر وإعلان الإطلاق", en: "For a store banner or a launch ad" } },
  { id: "editorial", name: { ar: "تحريري", en: "Editorial" }, use: { ar: "لمنشورات هادئة تركز على المنتج", en: "For calm posts that focus on the product" } },
  { id: "lifestyle", name: { ar: "حياة يومية", en: "Everyday life" }, use: { ar: "ليرى العميل المنتج في بيته", en: "So customers can picture it at home" } },
  { id: "seasonal", name: { ar: "موسمي", en: "Seasonal" }, use: { ar: "للعروض والمواسم", en: "For offers and seasons" } },
  { id: "concept", name: { ar: "فكرة إبداعية", en: "Creative concept" }, use: { ar: "لإعلان يوقف التمرير", en: "For an ad that stops the scroll" } },
];

type Scene = { file: string; wide?: "start" | "end"; cx: number; alt: Text };
export type DirectionSet = { id: string; name: Text; scenes: Record<string, Scene> };
const file = (name: string) => `/offers/ai-product-photography/dewank-demo-${name}`;

// `cx` is the centre of the product as a share of the picture width, so a narrow strip still shows the product.
// `wide` marks a 16:9 picture and the side (left = start, right = end) its product sits on.
export const directionSets: DirectionSet[] = [
  {
    id: "fragrance", name: { ar: "عطر", en: "Perfume" },
    scenes: {
      cinematic: { file: file("fragrance-cinematic-hero"), wide: "start", cx: 0.255, alt: { ar: "زجاجة عطر على صخرة داكنة مع شعاع ضوء دافئ", en: "Perfume bottle on dark rock with a warm shaft of light" } },
      editorial: { file: file("fragrance-editorial-portrait"), cx: 0.75, alt: { ar: "زجاجة عطر أمام جدار رملي وظل مائل", en: "Perfume bottle against a sand wall with a diagonal shadow" } },
      lifestyle: { file: file("fragrance-lifestyle-portrait"), cx: 0.39, alt: { ar: "زجاجة عطر على طاولة خشبية بجانب ستارة", en: "Perfume bottle on a wooden table beside a curtain" } },
      seasonal: { file: file("fragrance-seasonal-winter"), cx: 0.505, alt: { ar: "زجاجة عطر بجانب فانوس تحت سماء صحراء ليلية", en: "Perfume bottle beside a lantern under a night desert sky" } },
      concept: { file: file("fragrance-concept-dune"), wide: "end", cx: 0.76, alt: { ar: "زجاجة عطر على كثيب رملي وخيط رمل يلتف حولها", en: "Perfume bottle on a dune with a ribbon of sand curling around it" } },
    },
  },
  {
    id: "skincare", name: { ar: "سيروم", en: "Serum" },
    scenes: {
      cinematic: { file: file("skincare-cinematic-hero"), wide: "start", cx: 0.255, alt: { ar: "سيروم على سطح أخضر داكن مبلل", en: "Serum on a wet dark green surface" } },
      editorial: { file: file("skincare-editorial-portrait"), cx: 0.5, alt: { ar: "سيروم على صخرة مع ضباب أخضر خفيف", en: "Serum on a rock with a light green mist" } },
      lifestyle: { file: file("skincare-lifestyle-portrait"), cx: 0.5, alt: { ar: "سيروم مع علبته وكوب ماء على حجر فاتح", en: "Serum with its box and a glass of water on pale stone" } },
      seasonal: { file: file("skincare-seasonal-summer"), cx: 0.5, alt: { ar: "سيروم مع ثلج وليمون وظل أوراق", en: "Serum with ice, lemon and leaf shadows" } },
      concept: { file: file("skincare-concept-water"), wide: "end", cx: 0.73, alt: { ar: "سيروم معلق فوق ماء ساكن", en: "Serum floating above still water" } },
    },
  },
  {
    id: "coffee", name: { ar: "قهوة", en: "Coffee" },
    scenes: {
      cinematic: { file: file("coffee-cinematic-hero"), wide: "start", cx: 0.285, alt: { ar: "كيس قهوة في ضوء خافت مع حبات بن", en: "Coffee pouch in low light with coffee beans" } },
      editorial: { file: file("coffee-editorial-portrait"), cx: 0.56, alt: { ar: "كيس قهوة بجانب دلة نحاسية وجمر", en: "Coffee pouch beside a brass dallah and embers" } },
      lifestyle: { file: file("coffee-lifestyle-portrait"), cx: 0.33, alt: { ar: "كيس قهوة بجانب أداة تقطير في ضوء الصباح", en: "Coffee pouch beside a pour-over in morning light" } },
      seasonal: { file: file("coffee-seasonal-winter"), cx: 0.5, alt: { ar: "كيس قهوة أمام زجاج عليه صقيع وحبات هيل", en: "Coffee pouch by a frosted window with cardamom pods" } },
      concept: { file: file("coffee-concept-liquid-earth"), wide: "end", cx: 0.735, alt: { ar: "كيس قهوة في أرض متشققة وقهوة تنسكب من الأعلى", en: "Coffee pouch on cracked earth with coffee pouring from above" } },
    },
  },
];

export const directionCopy = {
  ar: {
    title: "نفس المنتج، خمسة اتجاهات",
    intro: "الاتجاه هو الإضاءة والمكان والجو. تنقّل بين المشاهد، وغيّر المنتج لتقارن.",
    products: "اختر المنتج", scenes: "اتجاهات التصوير",
    count: "كل باقة تحدد عدد الاتجاهات:", plans: ["Essential اتجاه واحد", "Signature ثلاثة اتجاهات", "Campaign خمسة اتجاهات"], link: "قارن الباقات",
  },
  en: {
    title: "Same product, five directions",
    intro: "A direction is the light, the place and the mood. Move through the scenes, and switch products to compare.",
    products: "Choose a product", scenes: "Photography directions",
    count: "Each package sets the number of directions:", plans: ["Essential: one", "Signature: three", "Campaign: five"], link: "Compare packages",
  },
} as const;

/** The angles to shoot with a phone before sending. The drawings live in shot-guide.tsx. */
export const shots: { id: string; name: Text; tip: Text }[] = [
  { id: "front", name: { ar: "من الأمام", en: "Front" }, tip: { ar: "والكاميرا على مستوى المنتج", en: "Camera level with the product" } },
  { id: "angle", name: { ar: "زاوية مائلة", en: "Three-quarter" }, tip: { ar: "تظهر الواجهة والجانب معًا", en: "Shows the front and one side" } },
  { id: "side", name: { ar: "من الجانب", en: "Side" }, tip: { ar: "لتوضيح السماكة", en: "Shows the depth" } },
  { id: "back", name: { ar: "من الخلف", en: "Back" }, tip: { ar: "إن كان عليه نص أو تفاصيل", en: "If it has text or details" } },
  { id: "top", name: { ar: "من الأعلى", en: "Top" }, tip: { ar: "الغطاء أو الفتحة", en: "The cap or the opening" } },
  { id: "label", name: { ar: "الملصق عن قرب", en: "Label close-up" }, tip: { ar: "حتى تُقرأ كل كلمة", en: "Every word readable" } },
];

export const guideCopy = {
  ar: {
    title: "كيف تصوّر منتجك بالجوال قبل الإرسال",
    intro: "لا تحتاج كاميرا ولا صندوق تصوير. من 4 إلى 6 لقطات واضحة تكفي، وهذه هي الزوايا التي نطلبها.",
    tipsTitle: "أربع عادات تحسّن النتيجة",
    tips: ["قف قرب نافذة وأطفئ الفلاش.", "امسح عدسة الجوال وامسح الغبار عن المنتج.", "أظهر المنتج كاملًا في الإطار ولا تستخدم الفلاتر.", "ضع المنتج على سطح سادة، والخلفية لا تهم."],
  },
  en: {
    title: "How to photograph your product with a phone before you send it",
    intro: "You do not need a camera or a light box. Four to six clear shots are enough, and these are the angles we ask for.",
    tipsTitle: "Four habits that improve the result",
    tips: ["Stand near a window and turn the flash off.", "Wipe the phone lens, and dust the product.", "Keep the whole product in the frame and skip the filters.", "Use a plain surface. The background does not matter."],
  },
} as const;

export const compareCopy = {
  ar: {
    title: "تصوير المنتجات عن بُعد أم في استوديو؟",
    intro: "الطريقتان صحيحتان، ولكل واحدة مكانها. هذه مقارنة سريعة تساعدك على القرار.",
    head: ["وجه المقارنة", "عن بُعد مع ديوانك", "استوديو تصوير"],
    rows: [
      ["المنتج", "يبقى عندك، وترسل صوره من جوالك.", "تشحنه أو تحضره إلى الاستوديو."],
      ["المكان والإضاءة", "مشهد رقمي نبنيه حول منتجك.", "ديكور وإضاءة حقيقية يجهزها الفريق."],
      ["أكثر من جو للمنتج", "من اتجاه واحد إلى خمسة حسب الباقة.", "كل جو يحتاج غالبًا إلى تجهيز جديد."],
      ["المدة", "بين 2 و7 أيام عمل تقديرًا، بعد استلام المواد واعتماد الاتجاه.", "حسب موعد الحجز وعدد المنتجات."],
      ["الأنسب له", "منتج له عبوة أو شكل ثابت، وإطلاق أو عرض موسمي.", "أشخاص يستخدمون المنتج، أو صورة توثيقية من دون أي مشهد مضاف."],
    ],
  },
  en: {
    title: "Remote product photography or a studio?",
    intro: "Both work, and each has its place. This short comparison helps you decide.",
    head: ["Compare", "Remote with Dewank", "Photo studio"],
    rows: [
      ["The product", "Stays with you. You send photos from your phone.", "You ship it or bring it to the studio."],
      ["Place and light", "A digital scene we build around your product.", "A real set and lighting the team prepares."],
      ["More than one mood", "One to five directions, depending on the package.", "Each mood usually needs a new setup."],
      ["Timing", "An estimated two to seven business days once materials are in and the direction is approved.", "Depends on the booking and the number of products."],
      ["Best for", "A product with a fixed pack or shape, a launch or a seasonal offer.", "People using the product, or a documentary photo with no added scene."],
    ],
  },
} as const;
