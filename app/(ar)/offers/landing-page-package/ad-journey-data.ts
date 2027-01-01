// Copy for the ad journey on the landing page offer (Arabic and English): an ad on a customer's phone, the landing page
// it opens and the request that reaches the business. Every business here is fictional and the page says so. No prices.

export type Locale = "ar" | "en";
export type CampaignKey = "course" | "home" | "service";
export type StepKey = "ad" | "first" | "persuade" | "objections" | "action" | "request";

export const campaignOrder: readonly CampaignKey[] = ["course", "home", "service"];
export const stepOrder: readonly StepKey[] = ["ad", "first", "persuade", "objections", "action", "request"];

type Campaign = {
  tab: string;
  brand: string;
  offer: string;
  line: string;
  action: string;
  points: readonly string[];
  answers: Readonly<Record<string, string>>;
};

type JourneyCopy = {
  offerLabel: string;
  offerPlaceholder: string;
  campaignsLabel: string;
  stepsLabel: string;
  steps: Readonly<Record<StepKey, readonly [string, string]>>;
  phones: readonly [string, string, string];
  sponsored: string;
  adAction: string;
  pointsTitle: string;
  answersTitle: string;
  formTitle: string;
  fields: readonly [string, string];
  send: string;
  chatName: string;
  chatTime: string;
  chat: (offer: string) => string;
  trackTitle: string;
  track: readonly (readonly [string, string])[];
  previous: string;
  next: string;
  note: string;
  campaigns: Readonly<Record<CampaignKey, Campaign>>;
};

export const journeyCopy: Readonly<Record<Locale, JourneyCopy>> = {
  ar: {
    offerLabel: "ما العرض الذي تعلن عنه؟",
    offerPlaceholder: "مثال: دورة تصوير للمبتدئين",
    campaignsLabel: "اختر نوع الحملة",
    stepsLabel: "رحلة عميلك",
    steps: {
      ad: ["الإعلان", "وعد واحد واضح، سيجده العميل بالكلمات نفسها في صفحتك."],
      first: ["أول شاشة", "العرض نفسه، وما يستفيده الزائر، وزر واحد."],
      persuade: ["الإقناع", "ما الذي سيحصل عليه ولمن يناسب، دون تشتيت."],
      objections: ["الاعتراضات", "إجابات أسئلته قبل أن يخرج ليبحث عنها."],
      action: ["الإجراء", "نموذج قصير أو واتساب برسالة جاهزة."],
      request: ["الطلب", "يصلك الطلب ومعه مصدره، عبر تتبع GA4 وGTM."],
    },
    phones: ["عميلك يرى الإعلان", "يصل إلى صفحتك", "طلبه يصلك"],
    sponsored: "إعلان مموّل",
    adAction: "اعرف التفاصيل",
    pointsTitle: "ماذا ستحصل عليه",
    answersTitle: "أسئلة قبل الحجز",
    formTitle: "خطوة واحدة وتنتهي",
    fields: ["الاسم", "رقم الجوال"],
    send: "أرسل عبر واتساب",
    chatName: "عميل جديد",
    chatTime: "الآن",
    chat: (offer) => `مرحبًا، وصلت من الإعلان وأريد تفاصيل: ${offer}`,
    trackTitle: "ما يسجله التتبع",
    track: [["المصدر", "إعلان مموّل"], ["الإجراء", "ضغطة واتساب"]],
    previous: "السابق",
    next: "التالي",
    note: "نموذج توضيحي بأنشطة خيالية. صفحتك تُكتب وتُصمَّم حول عرضك وجمهورك.",
    campaigns: {
      course: {
        tab: "دورة تدريبية",
        brand: "أكاديمية عدسة",
        offer: "دورة تصوير للمبتدئين",
        line: "من أول لقطة إلى معرض صور باسمك.",
        action: "احجز مقعدك",
        points: ["لقاءات مسائية وتطبيق عملي", "مناسبة لأي كاميرا تملكها", "ملاحظات على صورك بعد كل لقاء"],
        answers: { "هل أحتاج خبرة سابقة؟": "لا، نبدأ من الصفر.", "متى تبدأ الدورة؟": "المواعيد ظاهرة قبل التسجيل.", "هل توجد شهادة؟": "نعم، بعد حضور اللقاءات." },
      },
      home: {
        tab: "شقق للبيع",
        brand: "مساكن الغصن",
        offer: "شقق جاهزة للسكن",
        line: "نور طبيعي طوال اليوم.",
        action: "احجز زيارة",
        points: ["استلام فوري بعد الاتفاق", "موقف خاص لكل شقة", "مدارس وخدمات على بعد دقائق"],
        answers: { "هل يوجد تمويل؟": "نوضح لك الخيارات قبل الزيارة.", "متى يمكنني المعاينة؟": "طوال الأسبوع، صباحًا ومساءً.", "هل الشقق مؤثثة؟": "تُسلّم جاهزة للتأثيث." },
      },
      service: {
        tab: "خدمة منزلية",
        brand: "نسمة للصيانة",
        offer: "تنظيف مكيفات قبل الصيف",
        line: "هواء أنظف وتبريد أفضل بزيارة واحدة.",
        action: "احجز موعدك",
        points: ["فني في الوقت الذي تختاره", "تنظيف داخلي وخارجي", "نترك المكان كما كان"],
        answers: { "كم تستغرق الزيارة؟": "نحو ساعة لكل مكيف.", "هل تغطون منطقتي؟": "اكتب الحي ونؤكد لك.", "ماذا لو احتاج إصلاحًا؟": "نخبرك بالتكلفة قبل أي عمل." },
      },
    },
  },
  en: {
    offerLabel: "What are you advertising?",
    offerPlaceholder: "Example: Photography for beginners",
    campaignsLabel: "Choose a campaign type",
    stepsLabel: "Your customer's journey",
    steps: {
      ad: ["The ad", "One clear promise, which the customer finds in the same words on your page."],
      first: ["First screen", "The same offer, what the visitor gains and one button."],
      persuade: ["Persuasion", "What they get and who it suits, with no distractions."],
      objections: ["Objections", "Answers to their questions before they leave to look for them."],
      action: ["Action", "A short form or WhatsApp with a ready message."],
      request: ["The enquiry", "It reaches you with its source, tracked through GA4 and GTM."],
    },
    phones: ["Your customer sees the ad", "They reach your page", "The enquiry reaches you"],
    sponsored: "Sponsored",
    adAction: "See the details",
    pointsTitle: "What you get",
    answersTitle: "Before you book",
    formTitle: "One step and you are done",
    fields: ["Name", "Mobile number"],
    send: "Send on WhatsApp",
    chatName: "New customer",
    chatTime: "Now",
    chat: (offer) => `Hello, I came from the ad and would like details: ${offer}`,
    trackTitle: "What tracking records",
    track: [["Source", "Sponsored ad"], ["Action", "WhatsApp click"]],
    previous: "Back",
    next: "Next",
    note: "An illustrative example with fictional businesses. Yours is written and designed around your offer and audience.",
    campaigns: {
      course: {
        tab: "Course",
        brand: "Lens Academy",
        offer: "Photography for beginners",
        line: "From your first shot to a gallery of your own.",
        action: "Book your seat",
        points: ["Evening sessions with practice", "Works with any camera you own", "Feedback on your photos each week"],
        answers: { "Do I need experience?": "No, we start from zero.", "When does it start?": "Dates are shown before you register.", "Is there a certificate?": "Yes, after attending the sessions." },
      },
      home: {
        tab: "Apartments",
        brand: "Branch Homes",
        offer: "Move-in ready apartments",
        line: "Daylight all day long.",
        action: "Book a visit",
        points: ["Handover right after agreement", "A private parking space each", "Schools and shops minutes away"],
        answers: { "Is financing available?": "We explain the options before the visit.", "When can I view it?": "All week, morning and evening.", "Are they furnished?": "They are handed over ready to furnish." },
      },
      service: {
        tab: "Home service",
        brand: "Breeze Maintenance",
        offer: "AC cleaning before summer",
        line: "Cleaner air and better cooling in one visit.",
        action: "Book a time",
        points: ["A technician at the time you choose", "Indoor and outdoor units cleaned", "The place left as we found it"],
        answers: { "How long does it take?": "About an hour per unit.", "Do you cover my area?": "Send your district and we confirm.", "What if it needs a repair?": "You get the cost before any work." },
      },
    },
  },
};
