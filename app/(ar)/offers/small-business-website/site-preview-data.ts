// Copy for the live sample site on the small business website offer (Arabic and English). Every business in it is
// fictional and the page labels the samples as illustrative. No prices are written here.

export type Locale = "ar" | "en";
export type SectorKey = "cafe" | "clinic" | "build";
export type PageKey = "home" | "list" | "about" | "extra" | "contact";

export const sectorOrder: readonly SectorKey[] = ["cafe", "clinic", "build"];
export const pageOrder: readonly PageKey[] = ["home", "list", "about", "extra", "contact"];

type Rows = readonly (readonly [string, string])[];

type Sample = {
  tab: string;
  name: string;
  nav: Readonly<Record<PageKey, string>>;
  headline: string;
  text: string;
  action: string;
  actionPage: PageKey;
  second: string;
  secondPage: PageKey;
  list: Rows;
  about: string;
  aboutMore: string;
  extra: Rows;
  contact: string;
  fields: readonly [string, string, string];
  hours: string;
};

type PreviewCopy = {
  sectorsLabel: string;
  nameLabel: string;
  namePlaceholder: string;
  pagesLabel: string;
  plan: Readonly<Record<PageKey, string>>;
  whatsapp: string;
  send: string;
  note: string;
  cta: string;
  ctaNamed: (name: string) => string;
  samples: Readonly<Record<SectorKey, Sample>>;
};

export const previewCopy: Readonly<Record<Locale, PreviewCopy>> = {
  ar: {
    sectorsLabel: "اختر نوع النشاط",
    nameLabel: "اسم نشاطك",
    namePlaceholder: "اكتبه هنا وشاهد موقعك",
    pagesLabel: "صفحات الموقع الخمس",
    plan: {
      home: "من أنت، وماذا تقدم، ولمن، مع زر تواصل من أول شاشة.",
      list: "كل ما تقدمه بنطاقه وتفاصيله، قبل أن يسألك العميل.",
      about: "الخبرة والفريق وما يطمئن العميل قبل التواصل.",
      extra: "صفحة تختارها أنت: أعمالك أو فروعك أو مناطق خدمتك.",
      contact: "نموذج وواتساب وموقعك وساعات العمل.",
    },
    whatsapp: "راسلنا على واتساب",
    send: "إرسال",
    note: "نماذج توضيحية لأنشطة خيالية. موقعك يُصمَّم حسب نشاطك وهويتك ومحتواك.",
    cta: "ابدأ موقعك",
    ctaNamed: (name) => `ابدأ موقع ${name}`,
    samples: {
      cafe: {
        tab: "كافيه",
        name: "بُن وهيل",
        nav: { home: "الرئيسية", list: "القائمة", about: "قصتنا", extra: "الفروع", contact: "تواصل" },
        headline: "قهوة تستحق أن تتأخر من أجلها",
        text: "نحمّص بكميات صغيرة، ونقدّمها كما نحب أن نشربها.",
        action: "شاهد القائمة",
        actionPage: "list",
        second: "أقرب فرع",
        secondPage: "extra",
        list: [
          ["قهوة سعودية", "هيل وزعفران، ومعها تمر"],
          ["فلات وايت", "جرعتان وحليب مخملي"],
          ["قهوة مقطّرة", "محصول جديد كل شهر"],
          ["كيكة التمر", "تُخبز كل صباح"],
        ],
        about: "بدأنا بمحمصة صغيرة وطاولة واحدة.",
        aboutMore: "كبر المكان، وما زلنا نتذوق كل محصول بأنفسنا قبل أن يصل إلى كوبك.",
        extra: [
          ["فرع الياسمين", "يوميًا من 7 صباحًا حتى منتصف الليل"],
          ["فرع الواجهة", "يوميًا من 4 عصرًا حتى 1 ليلًا"],
        ],
        contact: "للحجوزات وطلبات المناسبات",
        fields: ["الاسم", "رقم الجوال", "عدد الأشخاص والموعد"],
        hours: "نرد يوميًا من 9 صباحًا حتى 10 مساءً",
      },
      clinic: {
        tab: "عيادة",
        name: "عيادة ندى",
        nav: { home: "الرئيسية", list: "الخدمات", about: "من نحن", extra: "قبل زيارتك", contact: "المواعيد" },
        headline: "طبيب يسمعك أولًا",
        text: "استشارة هادئة، وخطة مكتوبة تعرف خطواتها قبل أن تبدأ.",
        action: "اطلب موعدًا",
        actionPage: "contact",
        second: "الخدمات",
        secondPage: "list",
        list: [
          ["استشارة جلدية", "فحص وخطة مكتوبة"],
          ["العناية بالبشرة", "جلسات تناسب نوع بشرتك"],
          ["الليزر", "تقييم قبل أول جلسة"],
          ["المتابعة", "زيارة مراجعة بعد كل خطة"],
        ],
        about: "عيادة صغيرة عن قصد.",
        aboutMore: "مواعيد أقل في اليوم، ووقت أطول مع كل مراجع.",
        extra: [
          ["الزيارة الأولى", "تستغرق نحو نصف ساعة"],
          ["أحضر معك", "أدويتك الحالية ونتائج تحاليلك"],
          ["تغيير الموعد", "راسلنا قبلها بيوم"],
        ],
        contact: "اطلب موعدًا ونؤكده لك",
        fields: ["الاسم", "رقم الجوال", "الخدمة والوقت المناسب"],
        hours: "من الأحد إلى الخميس، 10 صباحًا حتى 9 مساءً",
      },
      build: {
        tab: "مقاولات",
        name: "ركن للمقاولات",
        nav: { home: "الرئيسية", list: "الخدمات", about: "من نحن", extra: "المشاريع", contact: "عرض سعر" },
        headline: "من المخطط إلى المفتاح، بفريق واحد",
        text: "فلل ومبانٍ تجارية بجدول معلن وتقرير أسبوعي من الموقع.",
        action: "اطلب عرض سعر",
        actionPage: "contact",
        second: "المشاريع",
        secondPage: "extra",
        list: [
          ["بناء عظم", "أساسات وهيكل خرساني"],
          ["تسليم مفتاح", "من الحفر حتى آخر تشطيب"],
          ["ترميم", "فحص إنشائي قبل أي عمل"],
          ["إدارة مشاريع", "جدول ومشتريات ومتابعة"],
        ],
        about: "نكتب الجدول في العقد.",
        aboutMore: "ونرسل صور الموقع كل أسبوع، فتعرف أين وصل مشروعك دون أن تسأل.",
        extra: [
          ["فيلا سكنية", "هيكل وتشطيب كامل"],
          ["مجمع عيادات", "بناء عظم"],
          ["معرض تجاري", "ترميم وتوسعة"],
        ],
        contact: "أرسل المخطط ونرد بعرض سعر",
        fields: ["الاسم", "رقم الجوال", "موقع المشروع ومساحته"],
        hours: "من الأحد إلى الخميس، 8 صباحًا حتى 5 مساءً",
      },
    },
  },
  en: {
    sectorsLabel: "Choose a business type",
    nameLabel: "Business name",
    namePlaceholder: "Type it and see your site",
    pagesLabel: "The five pages of the site",
    plan: {
      home: "Who you are, what you offer and for whom, with a contact button in the first screen.",
      list: "Everything you offer, with its scope and details, before clients ask.",
      about: "Experience, team and what reassures a client before contact.",
      extra: "A page you choose: your work, your branches or the areas you serve.",
      contact: "A form, WhatsApp, your location and working hours.",
    },
    whatsapp: "Message us on WhatsApp",
    send: "Send",
    note: "Illustrative samples for fictional businesses. Yours is designed around your business, identity and content.",
    cta: "Start your website",
    ctaNamed: (name) => `Start the ${name} website`,
    samples: {
      cafe: {
        tab: "Café",
        name: "Slow Cardamom",
        nav: { home: "Home", list: "Menu", about: "Our story", extra: "Branches", contact: "Contact" },
        headline: "Coffee worth being late for",
        text: "Roasted in small batches and served the way we like to drink it.",
        action: "See the menu",
        actionPage: "list",
        second: "Nearest branch",
        secondPage: "extra",
        list: [
          ["Saudi coffee", "Cardamom, saffron and dates"],
          ["Flat white", "Double shot, silky milk"],
          ["Filter coffee", "A new harvest every month"],
          ["Date cake", "Baked every morning"],
        ],
        about: "We began with one small roaster and one table.",
        aboutMore: "The place has grown, and we still taste every harvest ourselves before it reaches your cup.",
        extra: [
          ["Garden branch", "Daily, 7 am to midnight"],
          ["Seafront branch", "Daily, 4 pm to 1 am"],
        ],
        contact: "For bookings and event orders",
        fields: ["Name", "Mobile number", "Guests and time"],
        hours: "We reply daily, 9 am to 10 pm",
      },
      clinic: {
        tab: "Clinic",
        name: "Lilac Clinic",
        nav: { home: "Home", list: "Services", about: "About", extra: "Your visit", contact: "Booking" },
        headline: "A doctor who listens first",
        text: "A calm consultation and a written plan, so you know each step before you start.",
        action: "Request a visit",
        actionPage: "contact",
        second: "Services",
        secondPage: "list",
        list: [
          ["Skin consultation", "An exam and a written plan"],
          ["Skin care", "Sessions suited to your skin"],
          ["Laser", "An assessment before session one"],
          ["Follow-up", "A review visit after each plan"],
        ],
        about: "A small clinic, on purpose.",
        aboutMore: "Fewer appointments a day, and more time with each patient.",
        extra: [
          ["Your first visit", "Takes about half an hour"],
          ["Bring with you", "Current medicines and test results"],
          ["Changing a visit", "Message us a day before"],
        ],
        contact: "Request a visit and we confirm it",
        fields: ["Name", "Mobile number", "Service and preferred time"],
        hours: "Sunday to Thursday, 10 am to 9 pm",
      },
      build: {
        tab: "Contractor",
        name: "Rukn Contracting",
        nav: { home: "Home", list: "Services", about: "About", extra: "Projects", contact: "Quote" },
        headline: "From plan to keys, with one team",
        text: "Villas and commercial buildings, with a published schedule and a weekly site report.",
        action: "Get a quote",
        actionPage: "contact",
        second: "Projects",
        secondPage: "extra",
        list: [
          ["Structure", "Foundations and concrete frame"],
          ["Turnkey", "From excavation to final finish"],
          ["Renovation", "A structural check comes first"],
          ["Management", "Schedule, purchasing, follow-up"],
        ],
        about: "We write the schedule into the contract.",
        aboutMore: "Site photos reach you every week, so you know where the project stands without asking.",
        extra: [
          ["Private villa", "Structure and full finish"],
          ["Clinic complex", "Concrete structure"],
          ["Showroom", "Renovation and extension"],
        ],
        contact: "Send the plan and we reply with a quote",
        fields: ["Name", "Mobile number", "Location and area"],
        hours: "Sunday to Thursday, 8 am to 5 pm",
      },
    },
  },
};
