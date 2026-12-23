// Copy for the before and after comparison on the website design pages (Arabic and English). The company is fictional and
// both versions of its site are illustrative.

export type Locale = "ar" | "en";
export type FocusKey = "clarity" | "trust" | "journey" | "action" | "growth";
export const focusOrder: readonly FocusKey[] = ["clarity", "trust", "journey", "action", "growth"];

type Copy = {
  before: string;
  after: string;
  slider: string;
  stagesLabel: string;
  beforeWord: string;
  afterWord: string;
  stages: Readonly<Record<FocusKey, { title: string; before: string; after: string }>>;
  note: string;
  brand: string;
  now: {
    nav: readonly string[];
    headline: string;
    text: string;
    action: string;
    second: string;
    services: readonly (readonly [string, string])[];
    lead: readonly [string, string];
  };
  old: {
    title: string;
    nav: readonly string[];
    side: string;
    links: readonly string[];
    welcome: string;
    about: string;
    news: string;
    rows: readonly (readonly [string, string])[];
    click: string;
    visitors: string;
    foot: string;
  };
};

export const compareCopy: Readonly<Record<Locale, Copy>> = {
  ar: {
    before: "قبل",
    after: "بعد",
    slider: "اسحب للمقارنة بين الموقع القديم والجديد",
    stagesLabel: "ما الذي تغيّر",
    beforeWord: "قبل:",
    afterWord: "بعد:",
    stages: {
      clarity: { title: "وضوح", before: "«مرحبًا بكم في موقعنا» ولا أحد يعرف ماذا تقدم.", after: "جملة واحدة تشرح ما تقدمه ولماذا يهم الزائر." },
      trust: { title: "ثقة", before: "فقرة طويلة عن التأسيس والرؤية.", after: "صورة قوية وخدمات محددة تدعم القرار." },
      journey: { title: "رحلة", before: "تسعة روابط وقائمة جانبية.", after: "ثلاثة روابط تصل بالزائر إلى ما يبحث عنه." },
      action: { title: "إجراء", before: "رقم فاكس وزر «اضغط هنا».", after: "زر واحد واضح: اطلب تسعيرة." },
      growth: { title: "نمو", before: "عداد زوار لا يقول شيئًا.", after: "تتبع يخبرك من أين جاء كل طلب." },
    },
    note: "شركة خيالية ونموذج توضيحي، وليس مشروع عميل.",
    brand: "مدار للشحن",
    now: {
      nav: ["الخدمات", "المسارات", "عن مدار"],
      headline: "شحنتك من الميناء إلى باب مستودعك",
      text: "تخليص ونقل وتخزين مع جهة واحدة، وتتبع حتى التسليم.",
      action: "اطلب تسعيرة",
      second: "تتبع شحنة",
      services: [["تخليص جمركي", "نجهز الأوراق قبل الوصول"], ["نقل بري", "داخل المدن وبينها"], ["تخزين", "مساحات بالمتر والمدة"]],
      lead: ["طلب تسعيرة جديد", "المصدر: بحث Google"],
    },
    old: {
      title: "::: مرحبًا بكم في الموقع الرسمي لشركة مدار للشحن :::",
      nav: ["الرئيسية", "من نحن", "كلمة المدير", "رؤيتنا", "خدماتنا", "أسطولنا", "الأخبار", "الوظائف", "اتصل بنا"],
      side: "روابط سريعة",
      links: ["تحميل البروفايل", "نموذج طلب", "معرض الصور", "الشهادات", "مواقع صديقة", "خريطة الموقع", "سجل الزوار"],
      welcome: "مرحبًا بكم في موقعنا",
      about: "تأسست شركتنا لتقديم أفضل الخدمات في مجال الشحن بأعلى معايير الجودة والاحترافية، وتسعى الشركة دائمًا إلى تحقيق رضا العملاء من خلال فريق عمل متميز وخبرة طويلة، ورؤيتنا أن نكون الشركة الرائدة في هذا المجال على جميع المستويات، ولدينا العديد من الخدمات المتنوعة والمتميزة التي تلبي جميع الاحتياجات.",
      news: "آخر الأخبار",
      rows: [["01", "الشركة تشارك في المعرض السنوي"], ["02", "تهنئة بمناسبة العيد"], ["03", "افتتاح المكتب الجديد"], ["04", "إعلان هام للعملاء الكرام"]],
      click: "اضغط هنا",
      visitors: "عدد الزوار: 0004218",
      foot: "فاكس: 000 0000 | أفضل مشاهدة بدقة 768×1024 | جميع الحقوق محفوظة",
    },
  },
  en: {
    before: "Before",
    after: "After",
    slider: "Drag to compare the old and the new website",
    stagesLabel: "What changed",
    beforeWord: "Before:",
    afterWord: "After:",
    stages: {
      clarity: { title: "Clarity", before: "“Welcome to our website”, and nobody knows what you offer.", after: "One sentence that says what you offer and why it matters." },
      trust: { title: "Trust", before: "A long paragraph about the founding and the vision.", after: "A strong picture and specific services that support the decision." },
      journey: { title: "Journey", before: "Nine links and a sidebar.", after: "Three links that take visitors to what they came for." },
      action: { title: "Action", before: "A fax number and a “Click here” button.", after: "One clear button: Get a quote." },
      growth: { title: "Growth", before: "A visitor counter that says nothing.", after: "Tracking that shows where each enquiry came from." },
    },
    note: "A fictional company and an illustrative example, not a client project.",
    brand: "Orbit Freight",
    now: {
      nav: ["Services", "Routes", "About"],
      headline: "From the port to your warehouse door",
      text: "Clearance, transport and storage with one company, tracked until delivery.",
      action: "Get a quote",
      second: "Track a shipment",
      services: [["Customs clearance", "Papers ready before arrival"], ["Road transport", "Within and between cities"], ["Storage", "Space by metre and term"]],
      lead: ["New quote request", "Source: Google search"],
    },
    old: {
      title: "::: Welcome to the official website of Orbit Freight Co. :::",
      nav: ["Home", "About us", "CEO message", "Vision", "Services", "Our fleet", "News", "Careers", "Contact us"],
      side: "Quick links",
      links: ["Download profile", "Request form", "Photo gallery", "Certificates", "Friendly sites", "Site map", "Guest book"],
      welcome: "Welcome to our website",
      about: "Our company was established to provide the best services in the field of shipping with the highest standards of quality and professionalism, and the company always seeks to achieve customer satisfaction through a distinguished team and long experience, and our vision is to be the leading company in this field at all levels, and we have many diverse and distinguished services that meet all needs.",
      news: "Latest news",
      rows: [["01", "The company takes part in the annual exhibition"], ["02", "Season's greetings"], ["03", "Opening of the new office"], ["04", "Important notice to our valued clients"]],
      click: "Click here",
      visitors: "Visitors: 0004218",
      foot: "Fax: 000 0000 | Best viewed at 1024×768 | All rights reserved",
    },
  },
};
