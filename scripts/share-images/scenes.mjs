import { artLayout, themes } from "../../app/lib/name-gift/layout.mjs";
import previews from "../../app/lib/name-gift/previews.json" with { type: "json" };

// The picture half of each share image. Every scene is built from pictures the site already uses.
const img = (src, css = "") => `<img src="${src}" style="${css}">`;
const cover = (src, position = "50% 50%") => img(src, `width:100%;height:100%;object-fit:cover;object-position:${position}`);
const object = (index, size, css) => `<i class="object" style="width:${size}px;height:${size}px;background-size:${size * 3}px;background-position:${-index * size}px 0;${css}"></i>`;
const MEGAPHONE = 0, CURSOR = 1, CHAT = 2;
const poster = (name, css = "") => img(`/showcase/content/${name}.webp`, `border-radius:14px;${css}`);
const handle = `<b class="handle"><svg viewBox="0 0 40 40"><path d="M16 12l-8 8 8 8M24 12l8 8-8 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></b>`;
const DARK = "background:radial-gradient(circle at 70% 20%,#5b2714,#241612 55%,#141210)";

export const scenes = {
  store: (t) => ({ bg: "#3a0d26", html: `${cover("/offers/online-store/perfume.webp", "50% 100%")}<p class="sign">${t("مسك الدار", "House of Musk")}</p>` }),
  site: (t) => ({ bg: "#7c0d14", html: `
    <div class="browser"><div class="bar"><u></u><u></u><u></u></div><div class="shot">${img("/offers/website/cafe-1440.webp", `width:100%;height:100%;object-fit:cover;${t("", "transform:scaleX(-1)")}`)}
      <p style="inset-inline-start:26px;top:42px;width:236px;font-size:36px">${t("بُن وهيل", "Slow Cardamom")}<small>${t("قهوة تستحق أن تتأخر من أجلها", "Coffee worth being late for")}</small></p></div></div>
    <div class="phone" style="inset-inline-end:44px;top:292px;width:176px;height:356px">${cover("/offers/website/cafe-800.webp", "12% 50%")}<p style="top:26px;inset-inline:8px;font-size:23px;text-align:center">${t("بُن وهيل", "Slow Cardamom")}</p></div>` }),
  landing: (t) => ({ bg: "#f9b90b", html: `
    <div class="phone" style="left:112px;top:36px;width:336px;height:566px">${cover("/offers/landing/course.webp", "50% 100%")}
      <p style="top:54px;inset-inline:26px;color:#141210;font-size:36px">${t("دورة تصوير للمبتدئين", "Photography for beginners")}</p></div>
    <div class="note" style="right:26px;top:236px"><em></em><span><b>${t("عميل جديد", "New customer")}</b>${t("أريد تفاصيل الدورة", "I would like the details")}</span></div>` }),
  beforeAfter: (t) => ({ bg: "#d9d9d9", html: `
    <div style="position:absolute;inset:0">${img("/website-design/freight-1600.webp", "position:absolute;left:70px;height:630px")}<p class="hero">${t("شحنتك إلى باب مستودعك", "From the port to your door")}</p></div>
    <div class="oldsite"><h6></h6><div><s></s><s></s><s></s><s></s><s></s></div><div><s></s><s></s><s></s></div><div><s></s><s></s><s></s><s></s></div></div>
    <i class="split"></i>${handle}<span class="tag" style="left:28px;background:#141210">${t("قبل", "Before")}</span><span class="tag" style="right:28px;background:#d93a0b">${t("بعد", "After")}</span>` }),
  letters: (t) => ({ bg: "#faf0e3", html: img(t("/offers/naming/still-ar-1.webp", "/offers/naming/still-en-1.webp"), "position:absolute;width:620px;left:-30px;top:44px") }),
  nameIdentity: (t) => ({ bg: "#c9794e", html: cover(t("/offers/naming/still-ar-4.webp", "/offers/naming/still-en-4.webp"), "52% 50%") }),
  identity: () => ({ bg: "#cbb59b", html: cover("/work/arab-sun-remastered.webp", "50% 50%") }),
  reachway: () => ({ bg: "#141210", html: cover("/work/reachwayad-remastered.webp", "34% 50%") }),
  wahaj: () => ({ bg: "#f3b77d", html: cover("/offers/naming/wahaj-960.webp", "50% 50%") }),
  bithan: () => ({ bg: "#070c18", html: cover("/offers/naming/bithan-box.webp", "50% 50%") }),
  photo: (t) => ({ bg: "#141210", html: `
    <div style="position:absolute;inset:0">${cover("/offers/ai-product-photography/studio/perfume-after-1120.webp", "50% 78%;transform:scale(1.22);transform-origin:50% 72%")}</div>
    <div style="position:absolute;inset:0;clip-path:inset(0 50% 0 0)">${cover("/offers/ai-product-photography/studio/perfume-before-1120.webp", "50% 78%;transform:scale(1.22);transform-origin:50% 72%")}</div>
    <i class="split"></i>${handle}<span class="tag" style="left:28px;background:#141210">${t("قبل", "Before")}</span><span class="tag" style="right:28px;background:#d93a0b">${t("بعد", "After")}</span>` }),
  video: () => ({ bg: "#0b0b0b", html: `
    <div class="strips">${["edit", "create", "sell"].map((n) => `<span>${cover(`/videos/dewank-method-${n}.webp`, "50% 74%")}</span>`).join("")}</div>
    <b class="play"><svg viewBox="0 0 40 40"><path d="M14 9v22l18-11z" fill="#fff"/></svg></b>` }),
  posts: () => ({ bg: "#141210", html: `<div class="wall"><div style="margin-top:-70px">${poster("bunnah")}${poster("nova-play")}</div><div style="margin-top:-210px">${poster("rihla")}${poster("qrmsha")}${poster("madar")}</div></div>` }),
  fan: () => ({ bg: "#f6dcc6", html: `${poster("rihla", "position:absolute;width:270px;left:36px;top:150px;transform:rotate(-9deg)")}${poster("bunnah", "position:absolute;width:270px;right:36px;top:150px;transform:rotate(9deg)")}${poster("qrmsha", "position:absolute;width:326px;left:117px;top:96px;box-shadow:0 22px 50px #0006")}` }),
  instagram: (t) => ({ bg: "#141210", html: `
    <div class="profile"><header>${img("/sculpted/ribbon-320.webp", "width:92px;height:92px;padding:12px;border-radius:50%;background:#f6dcc6")}<p><b>${t("اسم نشاطك", "Your business")}</b>${t("ماذا تقدّم وكيف يطلبك عميلك", "What you offer, how to order")}</p></header>
      <nav>${["#e4380a", "#f0b48a", "#241612", "#e9ddcf"].map((c) => `<i style="background:${c}"></i>`).join("")}</nav>
      <section>${["bunnah", "rihla", "qrmsha", "nova-play", "calm-root", "madar"].map((n) => `<span>${cover(`/showcase/content/${n}.webp`)}</span>`).join("")}</section></div>` }),
  bot: (t) => ({ bg: "#141210", style: DARK, html: `${object(CHAT, 330, "left:115px;top:10px")}
    <div class="say in" style="top:334px">${t("عندكم موعد بكرة العصر؟", "Any slots tomorrow?")}</div><div class="say out" style="top:446px">${t("أكيد، الساعة 4 أو 5؟", "Yes, 4 pm or 5 pm?")}</div>` }),
  chat: () => ({ bg: "#141210", style: DARK, html: object(CHAT, 520, "left:20px;top:55px") }),
  talk: () => ({ bg: "#f6dcc6", html: object(CHAT, 520, "left:20px;top:55px") }),
  megaphone: () => ({ bg: "#f6dcc6", html: object(MEGAPHONE, 540, "left:10px;top:45px") }),
  campaign: () => ({ bg: "#141210", style: DARK, html: object(MEGAPHONE, 540, "left:10px;top:45px") }),
  objects: () => ({ bg: "#141210", style: DARK, html: `${object(MEGAPHONE, 330, "left:22px;top:18px")}${object(CHAT, 300, "right:20px;top:164px")}${object(CURSOR, 320, "left:64px;top:310px")}` }),
  ribbon: () => ({ bg: "#f8eadb", html: img("/sculpted/ribbon.webp", "position:absolute;width:570px;left:-6px;top:26px") }),
  search: (t) => ({ bg: "#f6dcc6", html: `${object(MEGAPHONE, 300, "right:22px;top:8px")}
    <div class="find" style="top:294px">${t("تنظيف مكيفات قريب مني", "AC cleaning near me")}</div>
    <div class="result" style="top:392px"><small>${t("إعلان", "Ad")}</small><b>${t("نسمة للصيانة", "Breeze Maintenance")}</b><span>${t("احجز موعدك اليوم", "Book your visit today")}</span></div>` }),
  clicks: (t) => ({ bg: "#141210", style: DARK, html: `<div class="steps"><span>${t("بحث", "Search")}</span><span>${t("نقرة", "Click")}</span><span class="hot">${t("عميل", "Customer")}</span></div>${object(CURSOR, 340, "right:16px;bottom:-14px")}` }),
  answer: (t) => ({ bg: "#141210", style: DARK, html: `
    <div class="find" style="top:96px">${t("أفضل عيادة أسنان قريبة", "Best dental clinic nearby")}</div>
    <div class="result" style="top:204px;height:318px"><b>${t("الإجابة", "The answer")}</b><s style="width:100%"></s><s style="width:86%"></s><s style="width:94%"></s><em>${t("المصدر: موقعك", "Source: your website")}</em></div>` }),
  audit: (t) => ({ bg: "#f6dcc6", html: `<div class="sheet">${[[t("الفهرسة", "Indexing"), 88, "#141210"], [t("السرعة", "Speed"), 46, "#e4380a"], [t("المحتوى", "Content"), 70, "#141210"], [t("الكلمات", "Keywords"), 34, "#e4380a"]].map(([n, w, c]) => `<p>${n}<i><u style="width:${w}%;background:${c}"></u></i></p>`).join("")}</div>${object(CURSOR, 250, "inset-inline-end:4px;bottom:-6px")}` }),
  question: (t) => ({ bg: "#141210", style: DARK, html: `<div class="say in" style="top:70px;font-size:31px">${t("أين يخرج الزوار قبل التواصل؟", "Where do visitors leave?")}</div>
    <div class="funnel"><i style="width:100%">${t("الصفحة", "Page")}</i><i style="width:78%">${t("العرض", "Offer")}</i><i class="hot" style="width:36%">${t("النموذج", "Form")}</i></div>` }),
  button: (t) => ({ bg: "#f6dcc6", html: `<div class="wire"><u></u><s style="width:82%"></s><s style="width:60%"></s><b>${t("احجز الآن", "Book now")}</b></div>${object(CURSOR, 290, "right:20px;bottom:2px")}` }),
  flow: (t) => ({ bg: "#141210", style: DARK, html: `<svg class="lines" viewBox="0 0 560 630"><path d="M140 170L280 315L420 170M140 460L280 315L420 460" fill="none" stroke="#ff865f" stroke-width="4"/></svg>
    <b class="core">AI</b>${[[t("واتساب", "WhatsApp"), 40, 130], [t("العملاء", "CRM"), 320, 130], [t("الحجوزات", "Bookings"), 40, 420], [t("التقارير", "Reports"), 320, 420]].map(([n, x, y]) => `<span class="node" style="left:${x}px;top:${y}px">${n}</span>`).join("")}` }),
  bars: (t) => ({ bg: "#141210", style: DARK, html: `<div class="chart">${[[t("بحث", "Search"), 300, 210], [t("سوشيال", "Social"), 390, 70], [t("إعلانات", "Ads"), 230, 150]].map(([n, a, b]) => `<div><p><i style="height:${a}px"></i><i class="hot" style="height:${b}px"></i></p>${n}</div>`).join("")}</div><div class="key"><span>${t("زيارات", "Visits")}</span><span class="hot">${t("طلبات", "Enquiries")}</span></div>` }),
  cv: () => ({ bg: "#141210", style: DARK, html: `<div class="cv"><header><i></i><p><s style="width:210px;height:20px;background:#141210"></s><s style="width:140px;background:#e4380a"></s></p></header>${[92, 100, 74].map((w) => `<s style="width:${w}%"></s>`).join("")}<h6></h6>${[100, 88, 96].map((w) => `<s style="width:${w}%"></s>`).join("")}<h6></h6>${[80, 94].map((w) => `<s style="width:${w}%"></s>`).join("")}</div>` }),
  claudeMd: (t) => ({ bg: "#f6dcc6", html: `<div class="mdfile"><header dir="ltr">CLAUDE.md</header><h3><i>#</i>${t("قهوة المثال", "Example Coffee")}</h3>${[[t("كيف تكتب باسمنا", "How to write for us"), t("ودود ومباشر", "Friendly and direct"), t("من غير كلمة «فاخر»", "Never say “premium”")], [t("قواعد ثابتة", "House rules"), t("اسألني قبل النشر", "Ask before you publish"), t("لا تخترع سعرًا", "Never invent a price")]].map(([title, ...rows]) => `<h4><i>##</i>${title}</h4>${rows.map((row) => `<p><i>-</i>${row}</p>`).join("")}`).join("")}</div>` }),
  work: () => ({ bg: "#141210", html: `<div class="grid4">${["glowmore", "clinika-remastered", "dar-al-safa-remastered", "vivantura"].map((n) => `<span>${cover(`/work/${n}.webp`)}</span>`).join("")}</div>` }),
  founder: () => ({ bg: "#141210", html: cover("/mohamed-rashad-brand-growth-strategist.webp", "50% 12%") }),
  book: () => ({ bg: "#dfe7e4", html: img("/gifts/ai-team-guide/cover.webp", "position:absolute;width:378px;left:91px;top:48px;border-radius:6px;box-shadow:0 26px 60px #0f1f2580") }),
  check: (t) => ({ bg: "#f6dcc6", html: `<div class="find" style="top:110px;font-size:40px;font-weight:700">${t("نسيم", "Nasim")}</div>
    <div class="result ticks" style="top:222px;height:290px">${[[t("سهل النطق", "Easy to say"), 1], [t("لا يصف النشاط فقط", "Not just a description"), 1], [t("يشبه اسمًا معروفًا؟", "Close to a known name?"), 0]].map(([n, ok]) => `<p><i style="background:${ok ? "#1d7a4c" : "#e4380a"}"><svg viewBox="0 0 24 24"><path d="${ok ? "M6 12.5l4 4 8-9" : "M12 6v7M12 17v.5"}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></i>${n}</p>`).join("")}</div>` }),
  // The artwork of the Arabic name gift: "sarah.sand" is the name Sarah in the sand colours.
  name: (t, detail) => {
    const [slug, theme] = detail.split("."), shape = previews[slug].ruqaa, colour = themes[theme], { disc, name } = artLayout(shape.b, 560, 630, 0.5);
    return { bg: colour.background, html: `<svg viewBox="0 0 560 630" style="position:absolute;inset:0;width:100%;height:100%"><circle cx="${disc.cx}" cy="${disc.cy}" r="${disc.r}" fill="${colour.disc}"/><path d="${shape.d}" transform="translate(${name.x} ${name.y}) scale(${name.k})" fill="${colour.name}"/></svg>` };
  },
  guide: (t, name) => ({ html: name === "ribbon" ? img("/sculpted/ribbon.webp", "position:absolute;width:470px;left:6px;top:104px") : object({ megaphone: MEGAPHONE, cursor: CURSOR, chat: CHAT }[name], 430, "left:26px;top:112px") }),
};
