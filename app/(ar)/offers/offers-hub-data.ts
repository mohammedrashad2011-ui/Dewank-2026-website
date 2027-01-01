import type { OfferPriceKey } from "./offer-pricing";
import type { OfferIconName } from "./offers-hub-icons";

// One list of offers for the Arabic and English hubs. Copy, timings and links are the
// approved card facts that were on each page. Prices come from offer-pricing.ts.
export type HubLocale = "ar" | "en";

type HubText = { category: string; time: string; title: string; hook: string; text: string; label: string; aria: string; cta: string };

export type HubOffer = {
  slug: string;
  /** Path without the /en prefix. */
  path: string;
  filter: string;
  priceKey: OfferPriceKey;
  icon: OfferIconName;
  ar: HubText;
  en: HubText;
};

export const hubOffers: HubOffer[] = [
  {
    slug: "claude-code-marketing", path: "/offers/claude-code-marketing", filter: "automation", priceKey: "claude-insights", icon: "funnel",
    ar: { category: "تحليلات وأتمتة", time: "دفعة واحدة", title: "ربط Claude Code بأدوات التسويق", hook: "اعرف أين يضيع زوّارك وماذا تصلح أولًا", text: "نربط Search Console وGA4 بـ Claude Code للقراءة فقط: 3 تقارير وجلسة تسليم و7 أيام دعم.", label: "الإعداد من", aria: "ربط Claude Code بأدوات التسويق", cta: "قارن الباقات" },
    en: { category: "Analytics & automation", time: "One-time setup", title: "Connect Claude Code to your marketing tools", hook: "See where visitors drop off and what to fix first", text: "We connect Search Console and GA4 to Claude Code, read-only: three reports, a handover session and seven days of support.", label: "Setup from", aria: "Connect Claude Code to your marketing tools", cta: "Compare plans" },
  },
  {
    slug: "brand-naming", path: "/offers/brand-naming", filter: "brand", priceKey: "brand-naming", icon: "tag",
    ar: { category: "براند", time: "3–5 أيام عمل", title: "اختيار اسم تجاري مميز", hook: "10–15 اسمًا و3 شعارات لفظية", text: "10–15 اسمًا مدروسًا، فحص مبدئي للمعنى والتشابه والدومين وحسابات التواصل، أفضل 3 ترشيحات، و3 شعارات لفظية وتوجه أولي للاسم المختار.", label: "الباقة الجاهزة من", aria: "شاهد تفاصيل باقة اختيار الاسم التجاري", cta: "التفاصيل" },
    en: { category: "Brand", time: "3–5 working days", title: "Brand naming", hook: "10–15 names and 3 taglines", text: "10–15 considered names, preliminary checks of meaning, similarity, domain and social handles, a top three, and 3 taglines and an initial direction for the chosen name.", label: "Package from", aria: "View the brand naming package", cta: "Details" },
  },
  {
    slug: "30-day-content-package", path: "/offers/30-day-content-package", filter: "content", priceKey: "30-day-content-package", icon: "calendar",
    ar: { category: "محتوى", time: "10–14 يوم عمل", title: "صناعة محتوى سوشيال ميديا لشهر", hook: "تصميم 10 بوست و5 ستوري وريل", text: "اكتب اسم مشروعك وشاهد شكل شهرك قبل أن تطلب. تسليم دفعة واحدة تشمل الأفكار والنصوص والتصميمات وخطة النشر، وتتولّى أنت النشر وإدارة الحساب.", label: "سعر تسليم المحتوى مرة واحدة", aria: "شاهد تفاصيل باقة محتوى شهر كامل", cta: "التفاصيل" },
    en: { category: "Content", time: "10–14 working days", title: "Social media post design for a month", hook: "10 posts, 5 stories and a reel, ready to post", text: "Type your business name and see what your month could look like before you order. One delivery with ideas, captions, designs and a posting plan. You publish and manage the account.", label: "One-time content price", aria: "View the 30-day content package", cta: "Details" },
  },
  {
    slug: "mini-visual-identity", path: "/offers/visual-identity", filter: "brand", priceKey: "mini-visual-identity", icon: "shapes",
    ar: { category: "هوية", time: "7–10 أيام عمل", title: "تصميم شعار وهوية بصرية", hook: "لوجو وألوان وخطوط و3 تطبيقات", text: "اكتب اسم مشروعك وشاهده على لافتة وكيس وبطاقة قبل أن تطلب. الباقة تشمل شعارًا أساسيًا ونسخة مبسطة، وألوانًا وخطوطًا وتوجهًا بصريًا، و3 تطبيقات عملية.", label: "الباقة الأساسية من", aria: "شاهد تفاصيل باقة الهوية البصرية الأساسية", cta: "التفاصيل" },
    en: { category: "Identity", time: "7–10 working days", title: "Logo and brand identity design", hook: "Logo, colours and typefaces", text: "Type your business name and see it on a shopfront, a bag and a card before you order. The package covers a primary logo and a simplified version, colours, typefaces, a visual direction and three practical applications.", label: "Essential package from", aria: "View the essential visual identity package", cta: "Details" },
  },
  {
    slug: "small-business-website", path: "/offers/small-business-website", filter: "web", priceKey: "small-business-website", icon: "browser",
    ar: { category: "مواقع", time: "حتى 5 صفحات", title: "تصميم وإنشاء موقع إلكتروني", hook: "حتى 5 صفحات، جاهز للإطلاق", text: "اكتب اسم نشاطك وشاهد شكل موقعك قبل أن تطلب. الباقة تشمل التصميم والتطوير المتجاوب، وواتساب ونموذج تواصل، وتحليلات وSEO أساسي.", label: "باقة الموقع من", aria: "شاهد تفاصيل باقة الموقع الصغير", cta: "التفاصيل" },
    en: { category: "Websites", time: "Up to 5 pages", title: "Small business website design", hook: "Up to 5 pages, ready to launch", text: "Type your business name and see your website before you order. The package covers a mobile-friendly design and build, WhatsApp and a contact form, analytics and basic SEO.", label: "Website package from", aria: "View the small business website package", cta: "Details" },
  },
  {
    slug: "online-store", path: "/offers/online-store", filter: "web", priceKey: "store-start", icon: "store",
    ar: { category: "متاجر إلكترونية", time: "5–14 يوم عمل", title: "إنشاء متجر إلكتروني", hook: "3 باقات على سلة أو زد", text: "متجر على سلة أو زد: نجهز الواجهة والمنتجات والدفع والشحن، ثم نجرّب طلبًا كاملًا قبل الإطلاق. الحساب باسمك، واشتراك المنصة خارج السعر.", label: "الباقات من", aria: "شاهد باقات إنشاء متجر إلكتروني", cta: "قارن الباقات" },
    en: { category: "Online stores", time: "5–14 working days", title: "Online store design", hook: "3 packages on Salla or Zid", text: "A store on Salla or Zid: we set up the storefront, products, payment and shipping, then run a full test order before launch. The account is yours, and the platform subscription is separate.", label: "Packages from", aria: "Compare the online store packages", cta: "Compare packages" },
  },
  {
    slug: "landing-page-package", path: "/offers/landing-page-package", filter: "web conversion", priceKey: "landing-page-package", icon: "layout",
    ar: { category: "ويب وتحويل", time: "7–10 أيام عمل", title: "تصميم صفحة هبوط لإعلاناتك", hook: "مبنية لتحويل الزائر إلى طلب على واتساب", text: "صفحة مخصصة لعرض واحد: نكتب النص ونصمم ونربط واتساب والنموذج والتحليلات، والباقة الكاملة تشمل الدومين والاستضافة لسنة.", label: "الباقة الأساسية من", aria: "شاهد تفاصيل باقة صفحة الهبوط", cta: "التفاصيل" },
    en: { category: "Web and conversion", time: "7–10 working days", title: "Landing page design for your ads", hook: "Built to turn visits into WhatsApp enquiries", text: "One page for one offer: we write the copy, design it and connect WhatsApp, the form and analytics. The full package includes the domain and hosting for a year.", label: "Base package from", aria: "View the landing page package", cta: "Details" },
  },
  {
    slug: "whatsapp-automation-starter", path: "/offers/whatsapp-automation-starter", filter: "automation", priceKey: "whatsapp-automation-starter", icon: "chat",
    ar: { category: "أتمتة", time: "3–5 أيام عمل", title: "بوت وأتمتة واتساب لنشاطك", hook: "رد آلي يجمع بيانات العميل ويؤهله", text: "يرد على الأسئلة المتكررة، ويجمع بيانات العميل ويتابعه، ثم يحوّله للموظف المناسب، فلا تضيع محادثة.", label: "باقة التأسيس من", aria: "شاهد تفاصيل باقة واتساب أوتوميشن", cta: "التفاصيل" },
    en: { category: "Automation", time: "3–5 working days", title: "WhatsApp chatbot and automation", hook: "Auto-replies that collect and qualify leads", text: "It answers common questions, collects customer details, follows up, then hands over to the right person, so no conversation is lost.", label: "Starter package from", aria: "View the WhatsApp automation starter", cta: "Details" },
  },
  {
    slug: "google-ads-launch", path: "/offers/google-ads-launch", filter: "ads", priceKey: "google-ads-launch", icon: "target",
    ar: { category: "إعلانات", time: "2–4 أيام عمل", title: "إعداد حملة إعلانات جوجل", hook: "إعداد كامل جاهز للتشغيل خلال 2–4 أيام", text: "حملة بحث بكلمات بنية شراء، كتابة الإعلانات، كلمات سلبية، تتبع التحويل وفحص قبل الإطلاق. إعداد لمرة واحدة، وليست إدارة شهرية.", label: "باقة الإطلاق من", aria: "شاهد تفاصيل باقة إطلاق Google Ads", cta: "التفاصيل" },
    en: { category: "Advertising", time: "2–4 working days", title: "Google Ads setup for small business", hook: "Ready to launch in 2–4 working days", text: "A Search campaign with buyer-intent keywords, ad copy, negative keywords, conversion tracking and a pre-launch check. A one-time setup, not monthly management.", label: "Launch package from", aria: "View the Google Ads launch package", cta: "Details" },
  },
  {
    slug: "name-identity", path: "/offers/name-identity", filter: "brand", priceKey: "name-identity-bundle", icon: "tag",
    ar: { category: "براند", time: "3–5 ثم 7–10 أيام عمل", title: "اسم تجاري + هوية بصرية", hook: "باقة واحدة بسعر أقل من الباقتين منفصلتين", text: "10–15 اسمًا مدروسًا وأفضل 3 ترشيحات، ثم شعار وألوان وخطوط و3 تطبيقات عملية مبنية على الاسم المختار.", label: "الباقة المجمعة", aria: "شاهد تفاصيل باقة الاسم التجاري والهوية البصرية", cta: "التفاصيل" },
    en: { category: "Brand", time: "3–5 then 7–10 working days", title: "Brand name + visual identity", hook: "One package, for less than both separately", text: "10–15 considered names and a top three, then a logo, colours, typefaces and three applications built on the chosen name.", label: "Bundle price", aria: "View the brand naming and visual identity package", cta: "Details" },
  },
  {
    slug: "seo-audit", path: "/offers/seo-audit", filter: "web", priceKey: "seo-audit", icon: "search",
    ar: { category: "SEO وتحليل", time: "48 ساعة للتسليم", title: "فحص الموقع وتحليل SEO", hook: "تقرير بالمشاكل وخطة إصلاح خلال 48 ساعة", text: "نراجع الفهرسة والسرعة والمحتوى والكلمات المفتاحية وظهورك في إجابات الذكاء الاصطناعي، وتستلم تقرير PDF وخطة تحسين لـ30 يومًا.", label: "فحص شامل من", aria: "شاهد تفاصيل فحص SEO الشامل", cta: "التفاصيل" },
    en: { category: "SEO and analysis", time: "48 hours to deliver", title: "SEO audit for your website", hook: "A report and fix plan in 48 hours", text: "We review indexing, speed, content, keywords and your visibility in AI answers. You get a PDF report and a 30-day improvement plan.", label: "Full audit from", aria: "View the SEO and AEO audit", cta: "Details" },
  },
  {
    slug: "instagram-14-day-upgrade", path: "/offers/instagram-14-day-upgrade", filter: "content", priceKey: "instagram-14-day-upgrade", icon: "camera",
    ar: { category: "إنستجرام", time: "14 يوم تطوير مركز", title: "تطوير حساب إنستجرام", hook: "بايو وهايلايتس و6 تصميمات خلال 14 يومًا", text: "نراجع الحساب ونحسّن البايو والـCTA والهايلايتس، ونحدد محاور المحتوى والتوجه البصري، مع 6 تصميمات وخطة تنفيذ.", label: "باقة تطوير إنستجرام من", aria: "شاهد تفاصيل تطوير حساب إنستجرام خلال 14 يوم", cta: "التفاصيل" },
    en: { category: "Instagram", time: "14 focused days", title: "Instagram profile optimization", hook: "Bio, highlights and 6 designs in 14 days", text: "We review the account, improve the bio, call to action and highlights, set content themes and a visual direction, and deliver six designs with a plan.", label: "Upgrade package from", aria: "View the 14-day Instagram upgrade", cta: "Details" },
  },
  {
    slug: "ai-product-photography", path: "/offers/ai-product-photography", filter: "content", priceKey: "ai-photo-essential", icon: "camera",
    ar: { category: "تصوير منتجات", time: "2–7 أيام عمل بعد الاعتماد", title: "تصوير منتجات تجاري عن بُعد", hook: "من صور هاتفك إلى مشاهد تجارية", text: "أرسل من 4 إلى 6 صور من هاتفك، ونبني مشاهد تجارية تحرص على الحفاظ على هوية منتجك، دون شحن ودون زيارة استوديو.", label: "الباقة الأساسية من", aria: "شاهد تفاصيل باقة تصوير المنتجات عن بُعد", cta: "التفاصيل" },
    en: { category: "Product photography", time: "2–7 working days after approval", title: "Remote product photography", hook: "From your phone photos to commercial scenes", text: "Send four to six phone photos and we build commercial scenes that work to preserve your product's identity. No shipping, no studio visit.", label: "Essential package from", aria: "View the remote product photography package", cta: "Details" },
  },
  {
    slug: "cro-snapshot", path: "/conversion-rate-optimization#pricing", filter: "web conversion", priceKey: "cro-snapshot", icon: "funnel",
    ar: { category: "تدقيق وتحويل", time: "3 باقات لمرة واحدة", title: "فحص معدل التحويل لموقعك", hook: "اعرف لماذا يزورك العملاء ولا يطلبون", text: "3 باقات محددة، من فحص صفحة واحدة إلى تحليل المسار كاملًا، وكل باقة توضح ما تشمله ومدة تسليمها قبل الدفع.", label: "يبدأ من", aria: "شاهد باقات فحص التحويل وتدقيق المسار", cta: "الباقات" },
    en: { category: "Audit and conversion", time: "3 one-time packages", title: "Conversion rate audit", hook: "Find out why visitors leave without enquiring", text: "Three fixed packages, from a single-page check to a full funnel review. Each one states its scope and delivery time before you pay.", label: "Starting from", aria: "View the conversion audit packages", cta: "Packages" },
  },
];

export const hubVideo = {
  path: "/offers/ai-video-production",
  filter: "content ads",
  icon: "film" as OfferIconName,
  ar: { category: "فيديو AI", time: "3 باقات فيديو واضحة", title: "فيديوهات بالذكاء الاصطناعي وريلز", hook: "مونتاج، إنشاء من الصفر، وإعلانات", text: "فيديوهات قصيرة للشركات والمتاجر، من خاماتك أو من الفكرة. باقات واضحة للريلز وفيديوهات AI والإعلانات مع سكريبت ومونتاج وطلب مباشر.", label: "مونتاج ريلز يبدأ من", aria: "شاهد باقات إنتاج الفيديوهات بالذكاء الاصطناعي والريلز", cta: "شاهد أعمال الفيديو والباقات", steps: ["مونتاج ريلز", "فيديو AI من الصفر", "إعلانات قصيرة"], posterAlt: "لقطة من شوريل ديوانك لإنتاج الفيديو", badge: "شاهد الشوريل داخل الصفحة" },
  en: { category: "AI video", time: "3 video packages", title: "AI videos and Reels production", hook: "Edit, generate or advertise", text: "Short-form videos for brands and stores. Choose editing from your footage, AI videos from a concept, or purpose-built ad creatives.", label: "Reels editing from", aria: "View AI video production and Reels editing packages", cta: "Explore video work & packages", steps: ["Reels editing", "AI video from scratch", "Short video ads"], posterAlt: "A frame from the Dewank video production showreel", badge: "Watch the showreel on the page" },
} as const;

export const hubCopy = {
  ar: {
    eyebrow: "عروض ديوانك",
    title: "باقات تسويق إلكتروني بنطاق واضح",
    titleAccent: "وسعر تعرفه قبل أن تبدأ",
    lead: "خدمات التسويق الإلكتروني في باقات جاهزة: فيديو وريلز، محتوى سوشيال ميديا، إعلانات، مواقع وSEO، هوية وأتمتة واتساب. كل باقة تحدد ما تستلمه ومدتها وسعر بدايتها، وتطلبها مباشرة عبر واتساب.",
    facts: ["14 عرضًا محدد النطاق", "سعر البداية ظاهر", "تأكيد النطاق قبل الدفع"],
    browse: "تصفح العروض",
    recommend: "اطلب ترشيحًا مجانيًا",
    recommendMessage: "مرحبًا ديوانك، أرغب في استشارة مجانية مبدئية لاختيار باقة ديوانك المناسبة. نشاطي: . هدفي: ",
    filterLabel: "تصفية عروض ديوانك حسب نوع الخدمة",
    filterTitle: "اختر حسب هدفك",
    filterGroup: "أنواع العروض",
    filters: ["الكل", "محتوى وإنستجرام", "إعلانات", "مواقع وSEO", "تحسين التحويل", "هوية وبراند", "أتمتة"],
    gridLabel: "عروض ديوانك الحالية",
    featured: "جديد",
    noteEyebrow: "لم تقرر بعد؟",
    noteTitle: "أخبرنا بهدفك ونرشح لك البداية المناسبة",
    noteText: "أرسل نشاطك وهدفك لنرشح العرض الأقرب قبل الاتفاق على النطاق والسعر.",
    noteCta: "اطلب ترشيحًا مجانيًا",
    proofTitle: "من آراء عملاء التسمية",
    proof: [["عمل ممتاز من البداية إلى النهاية. كانت عملية التسمية مدروسة ومحترفة ومنظمة.", "عميل من قبرص · مشروع تسمية · 5 من 5"], ["عمل رائع واحترافي وتسليم سريع وتواصل جيد.", "عميل من السعودية · مشروع تسمية · 5 من 5"]],
    faqEyebrow: "أسئلة شائعة",
    faqTitle: "أسئلة قبل أن تختار",
    faqIntro: "إجابات مختصرة عن العروض والأسعار ومدة التنفيذ.",
    summaryEyebrow: "باختصار",
    summaryTitle: "باقات التسويق الإلكتروني وأسعارها",
    colPackage: "الباقة",
    colGet: "ماذا تستلم",
    colTime: "المدة أو النطاق",
    colPrice: "يبدأ من",
  },
  en: {
    eyebrow: "DEWANK OFFERS",
    title: "Digital marketing packages with a clear scope",
    titleAccent: "and a price you see before you start",
    lead: "Fixed-scope marketing services for small businesses: video and Reels, social media content, ads, websites and SEO, branding and WhatsApp automation. Each package states what you receive, how long it takes and its starting price, and you order it on WhatsApp.",
    facts: ["14 scoped offers", "Starting price shown", "Scope confirmed before payment"],
    browse: "Browse the offers",
    recommend: "Get a free recommendation",
    recommendMessage: "Hello Dewank, I would like a free initial consultation to choose the right package. My business is: . My goal is: ",
    filterLabel: "Filter Dewank offers by type of service",
    filterTitle: "Choose by your goal",
    filterGroup: "Types of offer",
    filters: ["All", "Content and Instagram", "Advertising", "Websites and SEO", "Conversion optimisation", "Brand and identity", "Automation"],
    gridLabel: "Current Dewank offers",
    featured: "New",
    noteEyebrow: "Not sure yet?",
    noteTitle: "Tell us your goal and we will suggest the right starting point",
    noteText: "Share your business and goal so we can recommend an offer before agreeing the scope and price. Prices show in your local currency in the Gulf and in US dollars everywhere else.",
    noteCta: "Get a free recommendation",
    proofTitle: "From naming clients",
    proof: [["Excellent work from start to finish. The naming process was thoughtful, professional, and well-structured.", "Client in Cyprus · Naming project · 5 out of 5"], ["Great job, professional, fast delivery, good communication", "Client in Saudi Arabia · Naming project · 5 out of 5"]],
    faqEyebrow: "Common questions",
    faqTitle: "Questions before you choose",
    faqIntro: "Short answers about offers, prices and delivery time.",
    summaryEyebrow: "At a glance",
    summaryTitle: "Digital marketing packages and prices",
    colPackage: "Package",
    colGet: "What you get",
    colTime: "Timing or scope",
    colPrice: "Starts from",
  },
} as const;

export const hubFilterIds = ["all", "content", "ads", "web", "conversion", "brand", "automation"] as const;
