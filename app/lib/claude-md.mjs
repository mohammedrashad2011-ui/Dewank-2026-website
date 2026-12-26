// The free CLAUDE.md tool: the choices a visitor makes and the file they turn into. Pure text, no network, used by the page and the tests.

/** Every choice has an Arabic and an English side: [label, ...lines that go into the file]. */
export const fields = {
  store: {
    en: ["Online store", "Check price, stock, sizes and delivery time with me before you mention them to a customer.", "Say only what the product really does. No claim about health or performance without proof.", "Follow our return policy as it is written. If a case is not covered, ask me."],
    ar: ["متجر إلكتروني", "راجع معي السعر والمخزون والمقاسات ومدة التوصيل قبل أن تذكرها لعميل.", "اذكر ما يفعله المنتج فعلًا. لا تَعِد بفائدة صحية أو أداء من غير دليل.", "التزم بسياسة الاسترجاع كما هي مكتوبة. وإن لم تجد الحالة فيها، اسألني."],
  },
  clinic: {
    en: ["Clinic or health", "Never give a diagnosis, a dose or treatment advice. Invite the person to book or call.", "Never promise a result or a recovery time.", "Keep patient names, photos and files out of everything you write.", "If a message sounds urgent, the reply starts by sending the person to emergency services."],
    ar: ["عيادة أو مركز صحي", "لا تكتب تشخيصًا ولا جرعة ولا نصيحة علاجية. ادعُ الشخص إلى الحجز أو الاتصال.", "لا تَعِد بنتيجة ولا بمدة شفاء.", "لا تكتب أسماء المرضى ولا صورهم ولا بيانات ملفاتهم في أي نص.", "إن بدت الرسالة عاجلة، يبدأ الرد بتوجيه الشخص إلى الطوارئ."],
  },
  food: {
    en: ["Restaurant or café", "Never answer a question about allergies or ingredients from memory. Ask me first.", "Check opening hours, branches and delivery areas before you mention them.", "Answer a complaint with an apology and a next step. Ask me before you offer anything free."],
    ar: ["مطعم أو مقهى", "لا تُجب عن سؤال حساسية أو مكونات من ذاكرتك. اسألني أولًا.", "راجع ساعات العمل والفروع ومناطق التوصيل قبل أن تذكرها.", "رُدّ على الشكوى باعتذار وخطوة تالية. واسألني قبل أن تعرض أي شيء مجاني."],
  },
  property: {
    en: ["Real estate", "Check price, area and availability with me before every listing. Listings go out of date quickly.", "Never promise a rental income or a rise in value.", "Add the advertising licence number where the law asks for one."],
    ar: ["عقارات", "راجع معي السعر والمساحة والتوفر قبل كل إعلان، فالعروض تتغير بسرعة.", "لا تَعِد بعائد إيجار ولا بارتفاع في القيمة.", "أضف رقم ترخيص الإعلان حيث يطلبه النظام."],
  },
  services: {
    en: ["Services and repairs", "Do not give a final price before we know the job. Give a range only if this file has one.", "Check the calendar with me before you confirm a visit.", "Say clearly what the service includes and what it does not."],
    ar: ["خدمات وصيانة", "لا تذكر سعرًا نهائيًا قبل أن نعرف تفاصيل العمل. واذكر نطاقًا فقط إن كان مكتوبًا هنا.", "راجع معي المواعيد قبل أن تؤكد زيارة.", "وضّح ما تشمله الخدمة وما لا تشمله."],
  },
  agency: {
    en: ["Agency or freelance", "Keep each client’s information apart. Never show one client’s work to another without my approval.", "Never promise sales, followers or a place in search results.", "Every proposal needs a scope, a timeline and a list of what is not included."],
    ar: ["وكالة أو عمل حر", "افصل معلومات كل عميل عن غيره. ولا تعرض عمل عميل على آخر من غير موافقتي.", "لا تَعِد بمبيعات ولا متابعين ولا ترتيب في نتائج البحث.", "كل عرض عمل فيه نطاق ومدة وقائمة بما لا يشمله."],
  },
  education: {
    en: ["Courses and training", "Never promise a grade, a job or an income after the course.", "Check dates, seats and fees with me before you mention them.", "Use nothing about a student under 18 without a parent’s approval."],
    ar: ["تدريب وتعليم", "لا تَعِد بدرجة ولا وظيفة ولا دخل بعد الدورة.", "راجع معي المواعيد والمقاعد والرسوم قبل أن تذكرها.", "لا تستخدم أي شيء يخص طالبًا أقل من 18 سنة من غير موافقة ولي أمره."],
  },
  other: {
    en: ["Something else", "If a law or a licence could apply to a task, tell me before we publish."],
    ar: ["نشاط آخر", "إن كان في المهمة ما قد يخضع لنظام أو ترخيص، نبّهني قبل النشر."],
  },
};

export const languages = {
  en: { en: ["English"], ar: ["الإنجليزية"] },
  arabic: { en: ["Standard Arabic"], ar: ["العربية الفصحى المبسطة"] },
  saudi: { en: ["Saudi Arabic"], ar: ["اللهجة السعودية"] },
  gulf: { en: ["Gulf Arabic"], ar: ["اللهجة الخليجية"] },
  egyptian: { en: ["Egyptian Arabic"], ar: ["اللهجة المصرية"] },
  french: { en: ["French"], ar: ["الفرنسية"] },
  spanish: { en: ["Spanish"], ar: ["الإسبانية"] },
  german: { en: ["German"], ar: ["الألمانية"] },
};

/** The order in the file and on the page: each site puts its own readers first. */
export const languageOrder = {
  en: ["en", "spanish", "french", "german", "arabic", "saudi", "gulf", "egyptian"],
  ar: ["saudi", "gulf", "egyptian", "arabic", "en", "french", "spanish", "german"],
};

export const tones = {
  friendly: { en: ["Friendly", "Friendly: talk like a helpful person in the shop."], ar: ["ودود", "ودود: تكلّم كموظف يحب أن يساعد."] },
  direct: { en: ["Direct", "Direct: short sentences, and the point comes first."], ar: ["مباشر", "مباشر: جمل قصيرة، والمهم أولًا."] },
  formal: { en: ["Formal", "Formal: full sentences, no slang, no emoji."], ar: ["رسمي", "رسمي: جمل كاملة، من غير عامية ولا رموز تعبيرية."] },
  playful: { en: ["Playful", "Playful: a light joke is welcome, never about the customer."], ar: ["مرح", "مرح: نكتة خفيفة مقبولة، وليست على العميل أبدًا."] },
  refined: { en: ["Refined", "Refined: calm, few adjectives, no exclamation marks."], ar: ["راقٍ", "راقٍ: هادئ، بصفات قليلة ومن غير علامات تعجب."] },
  expert: { en: ["Expert", "Expert: give the reason in plain words, and explain any technical term."], ar: ["خبير", "خبير: اشرح السبب بكلام بسيط، وفسّر أي مصطلح تقني."] },
};

export const tasks = {
  posts: {
    en: ["Social posts", "One idea per post, and one clear next step at the end.", "Open with the customer’s question or a detail from the product, and skip the greeting.", "Give me two versions that start differently."],
    ar: ["منشورات السوشيال", "فكرة واحدة لكل منشور، وخطوة واحدة واضحة في آخره.", "ابدأ بسؤال العميل أو بتفصيلة من المنتج، ومن غير تحية.", "أعطني نسختين ببدايتين مختلفتين."],
  },
  replies: {
    en: ["Customer replies", "Answer the question in the first line, then add the details.", "If the customer is upset, name the problem and give the next step. Do not argue.", "Write every reply as a draft. I send it."],
    ar: ["الرد على العملاء", "أجب عن السؤال في السطر الأول، ثم أضف التفاصيل.", "إن كان العميل منزعجًا، سمِّ المشكلة واذكر الخطوة التالية. ولا تجادله.", "اكتب كل رد كمسودة، وأنا أرسله."],
  },
  products: {
    en: ["Product descriptions", "Say who it is for and what it solves, then the details.", "Take sizes, materials and ingredients from my files. If one is missing, leave it blank and tell me.", "Avoid words that fit any product, such as “high quality” and “unique”."],
    ar: ["وصف المنتجات", "اذكر لمن المنتج وماذا يحل، ثم التفاصيل.", "خذ المقاسات والخامات والمكونات من ملفاتي. وإن نقص شيء، اتركه فارغًا ونبّهني.", "تجنّب الكلام الذي يصلح لأي منتج، مثل «جودة عالية» و«فريد»."],
  },
  ads: {
    en: ["Ads", "One offer for one audience in each ad.", "Write three headlines, each with a different reason to buy.", "Tell me which claims need proof before we run the ad."],
    ar: ["الإعلانات", "عرض واحد لجمهور واحد في كل إعلان.", "اكتب ثلاثة عناوين، وفي كل واحد سبب مختلف للشراء.", "نبّهني إلى أي ادعاء يحتاج دليلًا قبل تشغيل الإعلان."],
  },
  emails: {
    en: ["Emails", "Put the point in the first two lines.", "Keep the subject line short and true to what is inside.", "Ask for one thing per email."],
    ar: ["رسائل البريد", "ضع المطلوب في أول سطرين.", "اجعل العنوان قصيرًا وصادقًا مع ما في الرسالة.", "اطلب شيئًا واحدًا في كل رسالة."],
  },
  quotes: {
    en: ["Quotes and proposals", "Take prices only from this file or from a file I give you.", "List what is included, what is not, and how long the quote is valid.", "Add up the total twice before you show it to me."],
    ar: ["عروض الأسعار", "خذ الأسعار من هذا الملف أو من ملف أعطيه لك فقط.", "اذكر ما يشمله العرض وما لا يشمله ومدة صلاحيته.", "احسب الإجمالي مرتين قبل أن تعرضه عليّ."],
  },
  reports: {
    en: ["Reports and numbers", "Start with what changed and what to do about it, then show the numbers.", "Name the source and the dates of every number.", "Keep what the data shows apart from your own guess."],
    ar: ["التقارير والأرقام", "ابدأ بما تغيّر وما نفعله بشأنه، ثم اعرض الأرقام.", "اذكر مصدر كل رقم وتاريخه.", "افصل بين ما تقوله البيانات وما تخمّنه أنت."],
  },
  research: {
    en: ["Market research", "Link the source of every claim and write its date.", "Tell me plainly when you did not find an answer.", "End with the three things I should do first."],
    ar: ["بحث السوق والمنافسين", "أرفق رابط المصدر مع كل معلومة، واكتب تاريخه.", "قل لي بوضوح إن لم تجد إجابة.", "اختم بأول ثلاث خطوات أنفذها."],
  },
};

export const rules = {
  approve: { en: ["Ask before sending, publishing or deleting", "Ask me before you send, publish, pay for or delete anything."], ar: ["يسألني قبل الإرسال والنشر والحذف", "اسألني قبل أن ترسل أو تنشر أو تدفع أو تحذف أي شيء."] },
  invent: { en: ["Never invent prices, numbers or reviews", "Never invent a price, a number, a review, an award or a customer name."], ar: ["لا يخترع أسعارًا أو أرقامًا أو آراء عملاء", "لا تخترع سعرًا ولا رقمًا ولا رأي عميل ولا جائزة."] },
  privacy: { en: ["Keep customer details private", "Keep customers’ phone numbers, addresses and payment details out of the files you write."], ar: ["يحافظ على بيانات العملاء", "لا تكتب أرقام العملاء ولا عناوينهم ولا بيانات دفعهم في أي ملف."] },
  ask: { en: ["Ask when something is missing", "If something important is missing, ask me one question. Do not guess."], ar: ["يسأل إن نقصته معلومة", "إن نقصت معلومة مهمة، اسألني سؤالًا واحدًا ولا تخمّن."] },
  short: { en: ["Keep answers short", "Keep your answers short. Give details when I ask for them."], ar: ["يختصر في ردوده", "اختصر في ردودك، وفصّل عندما أطلب."] },
  learn: { en: ["Suggest a new line when I correct it twice", "When I correct you twice on the same thing, suggest a line to add to this file."], ar: ["يقترح سطرًا جديدًا إن صححت له مرتين", "إن صححت لك الشيء نفسه مرتين، اقترح سطرًا نضيفه إلى هذا الملف."] },
};

const words = {
  en: {
    untitled: "My business", about: "About the business", field: "Field", place: "Customers are in", voice: "How to write for us",
    reads: list => `Write to customers in ${list}. If a customer writes in another language, answer in that language.`, avoid: list => `Do not use these words: ${list}.`,
    work: "What you help with", facts: "Facts to rely on", careful: "Careful in this field", rules: "House rules", and: " and ", comma: ", ",
    hints: { what: "What you sell, and who buys it", about: "Your field and where your customers are", voice: "The language and the tone", work: "The tasks you pick", facts: "Hours, delivery, returns, links" },
  },
  ar: {
    untitled: "مشروعي", about: "عن المشروع", field: "المجال", place: "العملاء في", voice: "كيف تكتب باسمنا",
    reads: list => `اكتب للعملاء بهذه اللغة: ${list}. وإن كتب العميل بلغة أخرى، فرُدّ بلغته.`, avoid: list => `لا تستخدم هذه الكلمات: ${list}.`,
    work: "ما تساعدنا فيه", facts: "معلومات تعتمد عليها", careful: "انتبه في هذا المجال", rules: "قواعد ثابتة", and: " و", comma: "، ",
    hints: { what: "ماذا تبيع ولمن", about: "مجالك ومكان عملائك", voice: "اللغة والأسلوب", work: "المهام التي تختارها", facts: "المواعيد والتوصيل والاسترجاع والروابط" },
  },
};

export const limits = { name: 60, what: 240, place: 90, avoid: 160, facts: 1500 };
export const emptyAnswers = { name: "", what: "", field: "", place: "", languages: [], tones: [], avoid: "", tasks: [], facts: "", rules: Object.keys(rules) };

const line = (text, max) => String(text ?? "").replace(/\s+/g, " ").trim().slice(0, max).trim();
const picked = (options, keys) => Object.keys(options).filter(key => keys.includes(key));
const end = text => /[.!?؟…]$/.test(text) ? text : `${text}.`;

/**
 * The file as lines: kind is "h1", "h2", "h3", "p" or "li". A line with hint shows on the page what is still missing and never enters the file.
 * @returns {{ id: string, kind: "h1" | "h2" | "h3" | "p" | "li", text: string, hint?: boolean }[]}
 */
export function fileLines(answers, locale) {
  const w = words[locale], out = [], add = (id, kind, text, hint) => out.push(hint ? { id, kind, text, hint } : { id, kind, text });
  const list = items => items.length < 2 ? items.join("") : `${items.slice(0, -1).join(w.comma)}${w.and}${items.at(-1)}`;
  const label = (options, key) => options[key][locale][0];
  const name = line(answers.name, limits.name), what = line(answers.what, limits.what), place = line(answers.place, limits.place);
  const speak = languageOrder[locale].filter(key => answers.languages.includes(key)), sound = picked(tones, answers.tones), work = picked(tasks, answers.tasks), house = picked(rules, answers.rules);
  const avoid = line(answers.avoid, limits.avoid).split(/[,،]/).map(word => word.trim()).filter(Boolean);
  const facts = String(answers.facts ?? "").slice(0, limits.facts).split("\n").map(row => line(row, 300).replace(/^[-*•]\s*/, "")).filter(Boolean);
  const field = Object.hasOwn(fields, answers.field) ? answers.field : "";

  add("name", "h1", name || w.untitled);
  if (what) add("what", "p", end(what)); else add("what", "p", w.hints.what, true);

  add("about", "h2", w.about, !field && !place);
  if (field && field !== "other") add("field", "li", `${w.field}: ${label(fields, field)}`);
  if (place) add("place", "li", `${w.place}: ${place}`);
  if (!field && !place) add("about-hint", "li", w.hints.about, true);

  const voiced = speak.length || sound.length || avoid.length;
  add("voice", "h2", w.voice, !voiced);
  if (speak.length) add("languages", "li", w.reads(list(speak.map(key => label(languages, key)))));
  for (const key of sound) add(`tone-${key}`, "li", tones[key][locale][1]);
  if (avoid.length) add("avoid", "li", w.avoid(avoid.join(w.comma)));
  if (!voiced) add("voice-hint", "li", w.hints.voice, true);

  add("work", "h2", w.work, !work.length);
  for (const key of work) {
    const [title, ...lines] = tasks[key][locale];
    add(`task-${key}`, "h3", title);
    lines.forEach((text, i) => add(`task-${key}-${i}`, "li", text));
  }
  if (!work.length) add("work-hint", "li", w.hints.work, true);

  add("facts", "h2", w.facts, !facts.length);
  facts.forEach((text, i) => add(`fact-${i}`, "li", text));
  if (!facts.length) add("facts-hint", "li", w.hints.facts, true);

  if (field) {
    add("careful", "h2", w.careful);
    fields[field][locale].slice(1).forEach((text, i) => add(`careful-${field}-${i}`, "li", text));
  }
  if (house.length) {
    add("rules", "h2", w.rules);
    for (const key of house) add(`rule-${key}`, "li", rules[key][locale][1]);
  }
  return out;
}

const marks = { h1: "# ", h2: "## ", h3: "### ", p: "", li: "- " };
/** The mark that Markdown puts before a line. */
export const markOf = kind => marks[kind];

/** The finished file: headings have an empty line around them, and hints are left out. */
export function fileText(answers, locale) {
  let text = "", before = "";
  for (const { kind, text: words, hint } of fileLines(answers, locale)) {
    if (hint) continue;
    text += `${text && (kind !== "li" || before !== "li") ? "\n" : ""}${marks[kind]}${words}\n`;
    before = kind;
  }
  return text;
}
export const lineCount = text => text.split("\n").length - 1;
