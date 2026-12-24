import Link from "next/link";
import SculptedHome from "@/app/components/sculpted/home";
import { Icon } from "@/app/components/sculpted/symbols";
import { jsonLd, organizationId, siteUrl } from "@/app/lib/seo";
import { ClaudeMdTool, type Locale } from "./tool";
import s from "./claude-md.module.css";

const help = "https://support.claude.com/en/articles/14553240-give-claude-context-claude-md-and-better-prompts";
export const toolPath = "/tools/claude-md-generator";

export const text = {
  en: {
    title: "Free CLAUDE.md generator for business owners", name: "CLAUDE.md generator for business owners",
    description: "Answer a few questions and get a CLAUDE.md file that tells Claude what you sell, how you write and what to check first. Free, no code, no sign-up.",
    crumbs: [["Home", "/en"], ["Free CLAUDE.md generator", "/en/tools/claude-md-generator"]],
    h1: "A CLAUDE.md file for your business",
    lead: "Claude reads this file before it starts work in your folder, so you stop explaining your business every time. Answer in plain words and take the file with you. No code, no sign-up.",
    whereTitle: "Where to put it",
    where: [
      ["Claude Cowork", "Put the file in the folder you work in, then choose that folder in the Claude desktop app. The name has to stay CLAUDE.md."],
      ["Claude Code", "Put it in the main folder of your project. Claude reads it at the start of every session."],
      ["A project in Claude chat", "Copy the text and paste it into the project’s instructions. No file needed."],
    ],
    keepTitle: "Keep it useful",
    keep: ["Stay under about 200 lines. A short file is followed better.", "Add a line when Claude gets the same thing wrong twice.", "Delete what is no longer true. An old price does more harm than no price.", "Read anything that goes to a customer. The file guides Claude, it does not lock it."],
    source: "Based on", sourceName: "Anthropic’s guide to CLAUDE.md",
    faqTitle: "Questions",
    faq: [
      ["What is a CLAUDE.md file?", "A plain text file with instructions for Claude: what your business does, how you like things written, and what it should never do. Claude reads it by itself when it works in the same folder."],
      ["Do I need to know how to code?", "No. Many CLAUDE.md generators ask for a programming language and build commands. This one asks about your customers, your tone and your daily tasks."],
      ["Do you keep what I type?", "No. The file is written inside your browser, and your answers are not sent to us or saved. If you close the page, they are gone, so download the file first."],
      ["Can I change the file later?", "Yes. Open it in any text editor, change a line and save it. You can also ask Claude to add a rule for you."],
      ["Does it work with other assistants?", "The text does. Paste it into the instructions of the assistant you use. The name CLAUDE.md is the one Claude looks for."],
    ],
    helpTitle: "Want AI to take over part of the daily work?", helpText: "We set up automations for small businesses: replies, follow-up and reports, with your approval where it matters.", helpLink: ["See AI automation", "/en/ai-automation"],
    legal: "Claude is a product of Anthropic. Dewank is independent and not affiliated with Anthropic.",
  },
  ar: {
    title: "أداة مجانية تكتب ملف CLAUDE.md لمشروعك بالعربي | ديوانك", name: "أداة كتابة ملف CLAUDE.md للمشاريع",
    description: "أجب عن أسئلة بسيطة وخذ ملف CLAUDE.md يعرّف Claude بمشروعك: ماذا تبيع، وكيف تكتب لعملائك، وما الذي يراجعه معك أولًا. مجانًا، من غير برمجة ولا تسجيل.",
    crumbs: [["الرئيسية", "/"], ["هدايا ديوانك", "/gifts"], ["ملف CLAUDE.md لمشروعك", "/tools/claude-md-generator"]],
    h1: "ملف CLAUDE.md جاهز لمشروعك",
    lead: "يقرأ Claude هذا الملف قبل أن يبدأ العمل في مجلدك، فلا تشرح له مشروعك من جديد كل مرة. أجب بكلام عادي وخذ الملف معك، من غير برمجة ولا تسجيل.",
    whereTitle: "أين تضعه؟",
    where: [
      ["Claude Cowork", "ضع الملف في المجلد الذي تعمل فيه، ثم اختر هذا المجلد من تطبيق Claude على الكمبيوتر. ويجب أن يبقى اسمه CLAUDE.md."],
      ["Claude Code", "ضعه في المجلد الرئيسي للمشروع. يقرؤه Claude في بداية كل جلسة."],
      ["مشروع في محادثات Claude", "انسخ النص والصقه في تعليمات المشروع. لا تحتاج إلى الملف نفسه."],
    ],
    keepTitle: "ليبقى مفيدًا",
    keep: ["اجعله أقل من 200 سطر تقريبًا. الملف القصير يلتزم به Claude أكثر.", "أضف سطرًا عندما يكرر Claude الخطأ نفسه مرتين.", "احذف ما لم يعد صحيحًا. السعر القديم أسوأ من عدم ذكر السعر.", "راجع كل ما يصل إلى عميل. الملف يوجّه Claude ولا يمنعه من الخطأ."],
    source: "المصدر:", sourceName: "دليل Anthropic لملف CLAUDE.md (بالإنجليزية)",
    faqTitle: "أسئلة شائعة",
    faq: [
      ["ما هو ملف CLAUDE.md؟", "ملف نصي بسيط فيه تعليمات لـ Claude: ماذا يفعل مشروعك، وكيف تحب أن يُكتب الكلام، وما الذي لا يفعله أبدًا. يقرؤه Claude وحده عندما يعمل في المجلد نفسه."],
      ["هل أحتاج إلى معرفة البرمجة؟", "لا. كثير من الأدوات المشابهة يسأل عن لغة البرمجة وأوامر التشغيل. أما هذه فتسأل عن عملائك وأسلوبك ومهامك اليومية."],
      ["هل تحتفظون بما أكتبه؟", "لا. يُكتب الملف داخل متصفحك، وإجاباتك لا تُرسل إلينا ولا تُحفظ. إن أغلقت الصفحة ضاعت، فحمّل الملف أولًا."],
      ["هل أستطيع تعديل الملف لاحقًا؟", "نعم. افتحه بأي برنامج نصوص، وعدّل السطر واحفظ. ويمكنك أن تطلب من Claude إضافة قاعدة بنفسه."],
      ["ملف عربي أم إنجليزي؟", "اختر اللغة التي يسهل عليك مراجعتها. الأداة تكتب التعليمات باللغتين، وما تكتبه أنت يبقى كما هو."],
      ["هل يصلح لغير Claude؟", "النص نفسه يصلح. الصقه في تعليمات المساعد الذي تستخدمه. أما الاسم CLAUDE.md فهو الذي يبحث عنه Claude."],
    ],
    helpTitle: "تريد أن يتولى الذكاء الاصطناعي جزءًا من شغلك اليومي؟", helpText: "نجهّز أتمتة للمشاريع الصغيرة: الردود والمتابعة والتقارير، وموافقتك في الخطوات المهمة.", helpLink: ["شاهد خدمة الأتمتة", "/ai-automation"],
    legal: "Claude من منتجات شركة Anthropic. ديوانك جهة مستقلة ولا تتبع Anthropic.",
  },
} as const;

export function ClaudeMdPage({ locale }: { locale: Locale }) {
  const t = text[locale], url = `${siteUrl}${locale === "ar" ? "" : "/en"}${toolPath}`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebApplication", "@id": `${url}#tool`, name: t.name, description: t.description, url, inLanguage: locale, applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, publisher: { "@id": organizationId } },
    { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: locale, mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@type": "BreadcrumbList", itemListElement: t.crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: new URL(path, siteUrl).toString() })) },
  ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <SculptedHome locale={locale}><div className={s.claude}>
      <ClaudeMdTool locale={locale}><h1>{t.h1}</h1><p className={s.lead}>{t.lead}</p></ClaudeMdTool>

      <section className={s.after}>
        <div className={s.wrap}>
          <div><h2>{t.whereTitle}</h2><dl>{t.where.map(([name, how]) => <div key={name}><dt>{name}</dt><dd>{how}</dd></div>)}</dl></div>
          <div><h2>{t.keepTitle}</h2><ul>{t.keep.map(line => <li key={line}>{line}</li>)}</ul>
            <p><small>{t.source} <a href={help} target="_blank" rel="noopener noreferrer">{t.sourceName}</a></small></p></div>
        </div>
      </section>

      <section className={`${s.wrap} ${s.faq}`}>
        <h2>{t.faqTitle}</h2>
        <div>{t.faq.map(([q, a]) => <details key={q}><summary>{q}<Icon name="Plus" /></summary><p>{a}</p></details>)}</div>
      </section>

      <section className={s.band}><div>
        <div><h2>{t.helpTitle}</h2><p>{t.helpText}</p></div>
        <Link href={t.helpLink[1]}>{t.helpLink[0]}</Link>
      </div></section>
      <p className={s.legal}>{t.legal}</p>
    </div></SculptedHome>
  </>;
}
