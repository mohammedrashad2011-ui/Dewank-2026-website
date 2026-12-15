// Use the existing page and package links so pricing and availability stay in one place.
type Pair = [string, string];
type Choice = [label: string, explanation: string, destination: string];
type Route = [question: Pair, ...options: [Choice, Choice][]];

const routes = {
  "ats-cv": [
    ["أين وصلت في مسارك المهني؟", "What stage are you at in your career?"],
    [["أول وظيفة", "جهّز إعلان الوظيفة ومثالًا لمشروع دراسي أو تدريب يوضح مهاراتك.", "/contact"], ["First job","Bring the job description and a project or internship that demonstrates your skills.","/contact"]],
    [["عندي خبرة", "اختر إنجازين من آخر وظيفة، وحدّد النتيجة ودورك فيها. أرسل المسمّى الذي تستهدفه أولًا.", "/contact"], ["Experienced","Pick two achievements and explain the result and your role. Start with your target job title.","/contact"]],
    [["أغيّر مجالي", "حدّد المجال الجديد ومهارتين من عملك الحالي يمكن استخدامهما فيه.", "/contact"], ["Career change","Identify the new field and two skills you can transfer to it.","/contact"]],
  ],
  "ai-automation": [
    ["أي مهمة تتكرر عندك؟", "Which task keeps repeating?"],
    [["الرد على العملاء", "ابدأ بالأسئلة المتكررة وحدّد متى يحتاج العميل إلى موظف. راجع نطاق أتمتة واتساب.", "whatsapp-automation-starter"], ["Customer replies", "List the recurring questions and when a person should step in. Review the WhatsApp starter scope.", "whatsapp-automation-starter"]],
    [["توزيع الطلبات", "اختر طلبًا واحدًا واشرح من يستلمه وكيف يتحدد الموظف المسؤول عنه.", "/contact"], ["Routing requests", "Describe one incoming request, where it arrives and how you decide who owns it.", "/contact"]],
    [["إعداد التقارير", "حدّد مصدر الأرقام ومن يراجع التقرير والقرار الذي يأخذه بعد قراءته.", "/contact"], ["Reporting", "Identify the data source, who reviews the report and the decision they make with it.", "/contact"]],
  ],
  branding: [
    ["ما الذي تملكه من علامتك الآن؟", "What do you already have?"],
    [["أبدأ من الصفر", "اختيار الاسم قبل تصميم الشعار يساعدك على بناء هوية متسقة. راجع الباقة التي تجمع الاثنين.", "name-identity"], ["Starting from scratch", "Choose the name before designing the logo. Explore the combined naming and identity package.", "name-identity"]],
    [["الاسم جاهز", "ابدأ بتحديد جمهورك وأهم موضع سيظهر فيه الشعار، ثم راجع باقة الهوية.", "visual-identity"], ["An existing name", "Identify the audience and where your logo will appear most often, then review the identity package.", "visual-identity"]],
    [["عندي هوية", "أرسل مثالًا لاستخدام الهوية الآن ووضّح ما تريد الاحتفاظ به عند تطويرها.", "/contact"], ["An existing identity", "Share an example of your identity in use and what should stay recognisable after the update.", "/contact"]],
  ],
  "brand-naming": [
    ["ما الذي تحتاجه عند الإطلاق؟", "What do you need for launch?"],
    [["اسم تجاري", "جهّز وصف النشاط والسوق واللغات المطلوبة لمقارنة الأسماء المقترحة.", "brand-naming"], ["A brand name", "Describe the business, target market and languages to consider when comparing names.", "brand-naming"]],
    [["اسم وهوية", "إذا كنت تحتاج شعارًا وألوانًا بعد اعتماد الاسم، راجع نطاق الباقة المشتركة.", "name-identity"], ["Name and identity", "If you need a logo and colours once the name is agreed, review the combined package.", "name-identity"]],
  ],
  "digital-marketing": [
    ["أين تحتاج دعمًا تسويقيًا؟", "Where do you need marketing support?"],
    [["ظهور منتظم", "ابدأ بخطة محتوى شهرية إذا كان فريقك يستطيع النشر والتفاعل مع الجمهور.", "30-day-content-package"], ["Consistent content", "Start with a month of ready-to-publish content if your team can post it and handle replies.", "30-day-content-package"]],
    [["جذب عملاء", "لو جمهورك يبحث بالفعل عن الخدمة، راجع متطلبات إطلاق حملة بحث على Google.", "google-ads-launch"], ["New enquiries", "If customers already search for your service, check the requirements for a Google Search campaign.", "google-ads-launch"]],
    [["تحسين النتائج", "حدّد الصفحة التي تستقبل الزيارات ولا تحوّلها إلى طلبات، ثم اختر مستوى المراجعة.", "/conversion-rate-optimization#pricing"], ["Better conversion", "Find the page receiving traffic without enquiries and choose the depth of review you need.", "/conversion-rate-optimization#pricing"]],
  ],
  "paid-ads": [
    ["هل صفحة الحملة جاهزة؟", "Is your campaign page ready?"],
    [["جاهزة", "راجع الكلمات المستهدفة وطريقة تتبّع الطلبات قبل إطلاق حملة البحث.", "google-ads-launch"], ["Ready", "Check the target keywords and how enquiries will be tracked before launching search ads.", "google-ads-launch"]],
    [["أحتاج صفحة هبوط", "ركّز الصفحة على عرض واحد وإجراء واضح يطابق وعد الإعلان.", "landing-page-package"], ["I need a landing page", "Focus on one offer with a clear action that matches what the ad promises.", "landing-page-package"]],
    [["أحتاج فيديو للإعلان", "راجع باقة الفيديو الإعلاني إذا كانت الصفحة جاهزة وينقصك المحتوى المرئي.", "ai-video-production"], ["I need a video ad", "Explore the video ad package if your page is ready but you still need creative.", "ai-video-production"]],
  ],
  "website-design": [
    ["ما وظيفة الموقع الأساسية؟", "What is your website’s main job?"],
    [["تعريف بالشركة", "اعرض الخدمات والأعمال ووسائل التواصل في موقع متعدد الصفحات.", "small-business-website"], ["Introduce my business", "Present services, work and contact options across a company website.", "small-business-website"]],
    [["تسويق عرض واحد", "اجمع تفاصيل العرض وإجابات الاعتراضات وزر الطلب في صفحة هبوط.", "landing-page-package"], ["Promote one offer", "Bring the offer, customer questions and a clear action together on a landing page.", "landing-page-package"]],
    [["تحسين موقع قائم", "راجع مسار الزيارة حتى الطلب لتحديد ما يحتاج إلى إصلاح قبل إعادة التصميم.", "/conversion-rate-optimization#pricing"], ["Improve an existing site", "Review the path to enquiry before deciding what needs redesigning.", "/conversion-rate-optimization#pricing"]],
  ],
  "seo-aeo": [
    ["ما المشكلة التي تلاحظها؟", "What are you seeing in search?"],
    [["ظهور ضعيف", "ابدأ بمراجعة الفهرسة والمحتوى والصفحات ذات الأولوية.", "seo-audit"], ["Low visibility", "Start with indexing, content and priority pages.", "seo-audit"]],
    [["زيارات دون طلبات", "راجع وضوح الرسالة والخطوة التالية في أهم صفحات الدخول.", "/conversion-rate-optimization#pricing"], ["Traffic without enquiries", "Check the message and next step on the pages where customers first arrive.", "/conversion-rate-optimization#pricing"]],
  ],
  "whatsapp-automation": [
    ["أين تتعطل المحادثة؟", "Where do conversations stall?"],
    [["أول رد", "اجمع أكثر ثلاثة أسئلة تتكرر في واتساب وابدأ بمسار رد واحد.", "whatsapp-automation-starter"], ["First reply", "Collect three common questions and start with one WhatsApp reply flow.", "whatsapp-automation-starter"]],
    [["متابعة الفريق", "حدّد من يتولى المحادثة ومتى يجب تذكيره وكيف يسجّل النتيجة.", "/contact"], ["Team follow-up", "Identify the conversation owner, when they need a reminder and how they record the outcome.", "/contact"]],
  ],
  "social-media-content": [
    ["من سيتولى النشر؟", "Who will publish the content?"],
    [["فريقي", "راجع باقة المحتوى الجاهز إذا كنت تحتاج الأفكار والتصميم والنصوص فقط.", "30-day-content-package"], ["My team", "Explore ready-to-publish content if you need ideas, designs and copy.", "30-day-content-package"]],
    [["أحتاج إدارة شهرية", "قارن نطاق النشر والمتابعة في باقات الإدارة الشهرية.", "#monthly-management"], ["I need monthly management", "Compare publishing and follow-up in the monthly management plans.", "#monthly-management"]],
    [["أطوّر حسابي أولًا", "راجع ترتيب الحساب والانطباع الأول قبل تكثيف النشر.", "instagram-14-day-upgrade"], ["Improve my profile first", "Review your profile and first impression before posting more often.", "instagram-14-day-upgrade"]],
  ],
  "conversion-rate-optimization": [
    ["أين يتوقف العميل؟", "Where do customers drop off?"],
    [["في صفحة واحدة", "لو المشكلة في صفحة محددة، ابدأ بمقارنة نطاق الفحص السريع مع التدقيق الكامل.", "#pricing"], ["One page", "Compare a single-page snapshot with the full audit if the issue is isolated.", "#pricing"]],
    [["بين عدة خطوات", "جهّز مسار الإعلان وصفحة الهبوط ونقطة التواصل لمراجعتها معًا.", "#pricing"], ["Across several steps", "Bring the ad, landing page and contact step together for a journey review.", "#pricing"]],
  ],
  "analytics-conversion-tracking": [
    ["أي تفاعل تريد قياسه؟", "What do you want to measure?"],
    [["ضغطات واتساب", "حدّد مواضع الأزرار ومصدر الزيارة. فتح واتساب وحده لا يؤكد وصول طلب.", "/contact"], ["WhatsApp clicks","Identify button locations and traffic sources. Opening WhatsApp does not confirm a lead.","/contact"]],
    [["إرسال النماذج", "حدّد علامة نجاح الاستلام حتى يختلف القياس عن مجرد الضغط على زر الإرسال.", "/contact"], ["Form submissions","Define the success signal that distinguishes a completed submission from a button click.","/contact"]],
  ],
} satisfies Record<string, Route>;

const packages = {
  "ai-product-photography": [
    ["ما حجم جلسة التصوير؟", "How many images do you need?"],
    [["منتج واحد", "لمنتج واحد و٥ صور باتجاه إبداعي واحد، ابدأ بباقة Essential Studio.", "@0"], ["One product", "For one product and five images in one creative direction, start with Essential Studio.", "@0"]],
    [["حتى منتجين", "لمنتج أو منتجين و١٢ صورة بثلاثة اتجاهات، راجع Signature Studio.", "@1"], ["Up to two products", "For up to two products and 12 images in three directions, review Signature Studio.", "@1"]],
    [["حتى ٤ منتجات", "إذا احتجت حتى ٤ منتجات و٢٥ صورة للحملة، راجع Campaign Studio.", "@2"], ["Up to four products", "For up to four products and 25 campaign images, explore Campaign Studio.", "@2"]],
    [["أكثر من ٤", "أرسل عدد المنتجات والصور المطلوبة لتحديد نطاق مخصّص.", "/contact"], ["More than four", "Share your product count and image requirements for a custom scope.", "/contact"]],
  ],
  "30-day-content-package": [
    ["من ينشر ويرد على المتابعين؟", "Who publishes and replies to followers?"],
    [["فريقي", "هذه الباقة مناسبة لتسلّم محتوى الشهر دفعة واحدة. يتولى فريقك النشر والردود.", "@"], ["My team", "This is a single delivery of monthly content. Your team handles posting and replies.", "@"]],
    [["أحتاج فريق إدارة", "الباقة لا تشمل إدارة الحساب. راجع باقات الإدارة الشهرية قبل الطلب.", "/services/social-media-content#monthly-management"], ["I need account management", "Posting and replies are outside this package. Compare monthly management options first.", "/social-media-content#monthly-management"]],
  ],
  "small-business-website": [
    ["ما الذي تريد بناءه؟", "What are you building?"],
    [["موقع شركة", "إذا كانت خدماتك ومعلومات التواصل تتسع في خمس صفحات، راجع نطاق الموقع هنا.", "@"], ["Company website", "If your services and contact information fit within five pages, review this site package.", "@"]],
    [["صفحة لحملة", "إذا كان الهدف بيع عرض واحد من إعلان، قارن باقة صفحة الهبوط أولًا.", "landing-page-package"], ["One campaign page", "For a single offer promoted through an ad, look at the landing page package first.", "landing-page-package"]],
    [["متجر أو نظام خاص", "حدّد آلية الطلب والدفع وأي تكاملات تحتاجها للحصول على نطاق مناسب.", "/contact"], ["Store or custom system", "Outline checkout, payment and integration requirements for a custom scope.", "/contact"]],
  ],
  "whatsapp-automation-starter": [
    ["ماذا يحدث بعد أول رسالة؟", "What happens after the first message?"],
    [["رد وجمع بيانات", "ابدأ بالأسئلة المتكررة والمعلومات المطلوبة قبل تحويل المحادثة إلى الموظف.", "@"], ["Reply and qualify", "List common questions and the information needed before a team member takes over.", "@"]],
    [["ربط عدة أنظمة", "إذا كان الحجز والمبيعات والمتابعة موزّعة على أكثر من نظام، راجع خدمة الأتمتة المتكاملة.", "/whatsapp-automation"], ["Connect multiple systems", "For bookings, sales and follow-up across different systems, review the wider integration service.", "/whatsapp-crm-automation"]],
  ],
  "instagram-14-day-upgrade": [
    ["ما أولويتك على إنستجرام؟", "What is your Instagram priority?"],
    [["تحسين الحساب", "ابدأ بتطوير النبذة والقصص البارزة والتصاميم لتوضيح خدمتك للزائر.", "@"], ["Refresh my profile", "Start with the bio, highlights and visuals to make the offer clear to visitors.", "@"]],
    [["محتوى شهر كامل", "راجع باقة المحتوى إذا كان الحساب منظمًا وتحتاج أفكارًا وتصاميم للنشر.", "30-day-content-package"], ["A month of posts", "If your profile is ready and you need posts to publish, explore the monthly content package.", "30-day-content-package"]],
  ],
  "landing-page-package": [
    ["كم عرضًا تسوّق؟", "What will the page promote?"],
    [["عرض واحد", "اربط عنوان الإعلان بنفس العرض في الصفحة وحدّد خطوة تواصل واحدة.", "@"], ["One offer", "Match the ad headline to the offer and give visitors one clear next step.", "@"]],
    [["عدة خدمات", "لو كل خدمة تحتاج شرحًا مستقلًا، قارن باقة موقع الشركة.", "small-business-website"], ["Several services", "If each service needs its own page, compare the company website package.", "small-business-website"]],
  ],
  "name-identity": [
    ["هل اعتمدت الاسم؟", "Is your name final?"],
    [["أحتاج الاسم والهوية", "ابدأ بالاسم، ثم انتقل للهوية بعد اعتماده ضمن الباقة المشتركة.", "@"], ["I need both", "Start with naming, then move into identity design once the name is approved.", "@"]],
    [["الاسم جاهز", "يمكنك طلب الهوية البصرية وحدها إذا اعتمدت الاسم.", "visual-identity"], ["Name approved", "You can start with the visual identity package alone.", "visual-identity"]],
    [["أحتاج اسمًا فقط", "راجع باقة التسمية إذا كنت ستؤجل تصميم الهوية.", "brand-naming"], ["Just a name", "Explore naming alone if the design can wait.", "brand-naming"]],
  ],
  "visual-identity": [
    ["هل اسم العلامة جاهز؟", "Is the brand name ready?"],
    [["نعم", "جهّز الاسم المعتمد وأهم ثلاثة استخدامات للهوية لمناقشة التطبيقات المطلوبة.", "@"], ["Yes", "Bring the approved name and your three main uses for the identity to discuss applications.", "@"]],
    [["ما زلت أختار", "قارن باقة الاسم والهوية لتبدأ بالاسم قبل تصميم الشعار.", "name-identity"], ["Still choosing", "Compare the combined package to settle the name before designing the logo.", "name-identity"]],
  ],
  "seo-audit": [
    ["ما الذي تريد تشخيصه؟", "What needs diagnosing?"],
    [["ضعف الظهور", "جهّز رابط الموقع والصفحات المستهدفة لمراجعة الفهرسة وفرص الظهور.", "@"], ["Low visibility", "Prepare the site URL and target pages for an indexing and visibility review.", "@"]],
    [["قلة الطلبات", "إذا كانت الزيارات موجودة، قارن نطاق تدقيق التحويلات لمعرفة أين يتوقف العميل.", "/conversion-rate-optimization#pricing"], ["Few enquiries", "If traffic is already arriving, compare conversion audits to identify drop-off points.", "/conversion-rate-optimization#pricing"]],
  ],
  "google-ads-launch": [
    ["هل أنت جاهز لإطلاق الحملة؟", "Are you ready to launch?"],
    [["العرض والصفحة جاهزان", "جهّز رابط الصفحة والمنطقة المستهدفة وميزانية الإعلان لمراجعة نطاق الإعداد.", "@"], ["Offer and page ready", "Prepare the page URL, target location and media budget to review campaign setup.", "@"]],
    [["أحتاج صفحة أولًا", "راجع باقة الهبوط إذا لم توجد صفحة مخصّصة لاستقبال زيارات الحملة.", "landing-page-package"], ["I need a page", "Explore a dedicated landing page before sending ad traffic.", "landing-page-package"]],
    [["أحتاج إدارة مستمرة", "ناقش إدارة الحملة وتحسينها بعد الإطلاق مع فريق الإعلانات.", "/paid-ads"], ["Ongoing management", "Discuss monitoring and optimisation after launch with the ads team.", "/paid-advertising"]],
  ],
} satisfies Record<string, Route>;

const subjects: Record<keyof typeof routes, Pair> = {
  "ats-cv": ["تطوير السيرة الذاتية", "CV writing"],
  "ai-automation": ["أتمتة الأعمال", "AI automation"],
  branding: ["الهوية البصرية", "visual identity"],
  "brand-naming": ["اختيار اسم تجاري", "brand naming"],
  "digital-marketing": ["التسويق الرقمي", "digital marketing"],
  "paid-ads": ["الإعلانات المدفوعة", "paid ads"],
  "website-design": ["تصميم الموقع", "website design"],
  "seo-aeo": ["تحسين الظهور في البحث", "search visibility"],
  "whatsapp-automation": ["أتمتة واتساب", "WhatsApp automation"],
  "social-media-content": ["محتوى السوشيال ميديا", "social media content"],
  "conversion-rate-optimization": ["تحسين التحويلات", "conversion optimisation"],
  "analytics-conversion-tracking": ["تتبّع التحويلات", "conversion tracking"],
};

export type SelectorData = { question: string; choices: Choice[]; subject: string };

function localize([question, ...options]: Route, ar: boolean, subject?: Pair): SelectorData {
  const i = ar ? 0 : 1;
  return { question: question[i], choices: options.map(pair => pair[i]), subject: subject?.[i] ?? "" };
}

export const serviceGuide = (key: keyof typeof routes, ar: boolean) => localize(routes[key], ar, subjects[key]);
export const offerGuide = (key: keyof typeof packages, ar: boolean) => localize(packages[key], ar);

