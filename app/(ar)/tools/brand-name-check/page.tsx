import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../../components/site-shell";
import { createMetadata, organizationId, siteUrl } from "../../../lib/seo";
import { BithanProofCard } from "../../../components/bithan-proof-card";
import { InlineOfferPrice } from "../../offers/inline-offer-price";
import { BrandNameChecker } from "./brand-name-checker";
import "./brand-name-check.css";

const title = "فحص الاسم التجاري: أداة مجانية لاختيار اسم مشروعك | ديوانك";
const description = "أداة مجانية تفحص اسمك التجاري: سهولته، وتميّزه عن الأسماء المعروفة وكلمات قطاعك، وجاهزيته للدومين. فحص مبدئي لا يغني عن التحقق الرسمي.";

export const metadata: Metadata = createMetadata({
  title,
  description,
  path: "/tools/brand-name-check",
  keywords: ["فحص اسم تجاري", "اختيار اسم تجاري", "اسم تجاري", "تقييم اسم مشروع", "أداة فحص اسم"],
});

const faqs = [
  ["هل الأداة مجانية؟", "نعم. تعمل بدون تسجيل وبدون إدخال بريد أو رقم جوال."],
  ["ما الفرق بين الأداة وباقة اختيار الاسم؟", "الأداة فلتر آلي مجاني يفحص الأسماء التي تقترحها أنت. باقة اختيار الاسم بحث بشري يقترح لك 10–15 اسمًا مدروسًا مع أفضل 3 ترشيحات وفحص مبدئي للمعنى والنطق والتشابه والدومين وحسابات التواصل."],
  ["هل الفحص يؤكد أن الاسم متاح؟", "لا. الأداة تفحص الاسم فقط على جهازك. توفر الاسم وقبوله يقرره الحجز لدى وزارة التجارة عبر المركز السعودي للأعمال، وتسجيل العلامة يقرره بحث الهيئة السعودية للملكية الفكرية."],
  ["هل يُحفظ الاسم الذي أكتبه؟", "لا. الحساب يتم داخل متصفحك ولا يُرسل الاسم إلى أي جهة. لا يصلنا شيء إلا إذا ضغطت بنفسك زر واتساب."],
  ["ماذا تعني الخلاصة؟", "«جاهز للفحص الرسمي» يعني أن الاسم سهل ولم نجد فيه مشكلة ظاهرة فيما نفحصه، ولا يعني أنه متاح. «يحتاج تعديلًا» يعني ملاحظات تستحق المعالجة. «خطر مرتفع» يعني تشابهًا مع اسم معروف أو اسمًا وصفيًا بالكامل، فيستحق مراجعة قبل أي خطوة."],
  ["ما الفرق بين الاسم التجاري والعلامة التجارية؟", "الاسم التجاري هو الاسم الذي تُسجَّل به المنشأة لدى وزارة التجارة. العلامة التجارية هي الاسم أو الشعار الذي يميّز منتجاتك وخدماتك، وتُسجَّل لدى الهيئة السعودية للملكية الفكرية. قد تحتاج الاثنين."],
  ["لماذا تُعدّ الأسماء الوصفية ضعيفة؟", "الاسم الذي يصف النشاط فقط، مثل «مطعم الوجبات» أو «شركة التسويق»، يستخدمه كثيرون ويصعب تمييزه، وغالبًا لا يمنحك حماية قوية كعلامة. الاسم المميز يحمل كلمة جديدة أو مركبة لا يحملها منافسوك."],
  ["هل أحتاج كتابة لاتينية للاسم؟", "إن كنت ستعرض الاسم على شعار أو دومين أو حسابات تواصل، فثبّت شكلًا لاتينيًا واحدًا من البداية. الأداة تفحص طول الشكل اللاتيني وسهولة نطقه."],
  ["ماذا أفعل إذا كان الاسم الذي أعجبني مسجلًا لغيري؟", "الأسلم اختيار اسم آخر. إن كنت مصرًّا عليه فالنقل ممكن بالاتفاق مع المالك عبر خدمة نقل الملكية لدى الهيئة السعودية للملكية الفكرية، وهو يتطلب عقد تنازل مصدّقًا. استشر مختصًّا قانونيًا قبل أي التزام."],
] as const;

const mistakes = [
  "اختيار اسم يصف النشاط فقط، فيضيع بين المنافسين ويصعب حمايته.",
  "اعتماد اسم قبل فحص الحجز والعلامات، ثم اكتشاف أنه مسجل بعد طباعة الهوية.",
  "اسم طويل أو صعب النطق يتغير في كل مرة يُقال فيها.",
  "اسم لا يمكن كتابته بالحروف اللاتينية بشكل واحد واضح، فيتشتت الدومين والحسابات.",
  "الاعتماد على ذوق الفريق وحده بدل مقارنة الأسماء بمعايير ثابتة.",
];

export default function BrandNameCheckPage() {
  const url = `${siteUrl}/tools/brand-name-check`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebApplication", "@id": `${url}#tool`, name: "فحص الاسم التجاري المبدئي", description, url, inLanguage: "ar", applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, publisher: { "@id": organizationId } },
    { "@type": "WebPage", "@id": `${url}#page`, name: title, description, url, inLanguage: "ar", dateModified: "2026-12-18", mainEntity: { "@id": `${url}#tool` } },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl }, { "@type": "ListItem", position: 2, name: "فحص الاسم التجاري", item: url }] },
  ] };

  return <main className="bnc-page">
    <Header /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="bnc-hero shell">
      <nav className="article-breadcrumbs" aria-label="مسار الصفحة"><Link href="/">الرئيسية</Link><span>/</span><span>فحص الاسم التجاري</span></nav>
      <h1>فحص الاسم التجاري المبدئي</h1>
      <p>اكتب الاسم الذي تفكر فيه، ونفحصه في ثوانٍ: سهولته، وهل يشبه اسمًا معروفًا، وهل هو كلمات تصف نشاطك فقط، وهل يصلح للدومين.</p>
      <p className="bnc-role">هذا فلتر آلي لتصفية أفكارك قبل البحث الرسمي. يوفر عليك الأسماء الضعيفة، ولا يغني عن التحقق من الحجز والعلامة.</p>
    </section>
    <section className="bnc-main shell"><BrandNameChecker /></section>
    <section className="bnc-offer shell" aria-labelledby="bnc-offer-title">
      <h2 id="bnc-offer-title">الفلتر الآلي أم البحث البشري عن اسمك؟</h2>
      <p>الفلتر يحكم على الأسماء التي تقترحها أنت. إن لم تجد اسمًا يستحق، أو أردت قائمة أقوى وأكثر تنوعًا، فهذا ما تضيفه باقة اختيار الاسم التجاري.</p>
      <div className="bnc-compare-cols">
        <div>
          <h3>هذه الأداة</h3>
          <ul>
            <li>آلية وفورية ومجانية.</li>
            <li>تصفّي الأسماء الضعيفة أو المتشابهة مع أسماء معروفة.</li>
            <li>تعمل على الأسماء التي تفكر فيها أنت.</li>
          </ul>
        </div>
        <div className="bnc-compare-main">
          <h3>باقة اختيار الاسم التجاري</h3>
          <ul>
            <li>بحث بشري يقترح لك أسماء جديدة تناسب مشروعك.</li>
            <li>10–15 اسمًا مدروسًا، وأفضل 3 ترشيحات.</li>
            <li>فحص مبدئي للمعنى والنطق والتشابه والدومين وحسابات التواصل.</li>
            <li>توجه أولي للعلامة، وجولة تطوير إن لم يُحسم الاختيار.</li>
          </ul>
          <p className="bnc-price">تبدأ من <InlineOfferPrice offerKey="brand-naming" /></p>
          <Link className="button primary" href="/offers/brand-naming">شاهد تفاصيل الباقة والسعر <span>←</span></Link>
        </div>
      </div>
      <p className="bnc-note">الفحص في الباقة مبدئي أيضًا. قرار قبول الاسم وتسجيل العلامة يبقى للجهات الرسمية.</p>
    </section>
    <BithanProofCard variant="naming" />
    <section className="bnc-about shell">
      <h2>كيف تعمل الأداة؟</h2>
      <ol>
        <li><strong>تكتب الاسم</strong> وتختار قطاعك وكتابته اللاتينية إن أردت.</li>
        <li><strong>نقارنه</strong> بنحو 5 آلاف اسم معروف من بيانات عامة، وبكلمات تصف قطاعك، ونفحص بناءه.</li>
        <li><strong>تحصل على خلاصة</strong> مع أسبابها واقتراحات تحسين، ثم تتحقق رسميًا من الحجز والعلامة.</li>
      </ol>
      <h2>ما الذي يقيسه الفحص؟</h2>
      <ul>
        <li><strong>سهولة الاسم:</strong> الطول والنطق والإملاء وعدد الكلمات. الاسم السهل ينتقل بالكلام من شخص لآخر دون أخطاء.</li>
        <li><strong>التميّز:</strong> مقارنة الاسم بالأسماء المعروفة وبكلمات قطاعك، فالأسماء الوصفية أضعف حماية.</li>
        <li><strong>الجاهزية:</strong> هل الشكل اللاتيني مناسب للدومين وحسابات التواصل.</li>
      </ul>
      <h2>أخطاء شائعة عند اختيار الاسم التجاري</h2>
      <ul>{mistakes.map((m) => <li key={m}>{m}</li>)}</ul>
      <h2>ماذا بعد الفحص؟</h2>
      <p>الفحص خطوة أولى. بعدها تحقق من حجز الاسم لدى وزارة التجارة، ومن العلامات المسجلة لدى الهيئة السعودية للملكية الفكرية، ومن الدومين وحسابات التواصل. اقرأ <Link className="article-link" href="/guides/how-to-choose-brand-name-saudi-arabia">كيف تختار اسمًا تجاريًا مميزًا في السعودية</Link> لخطوات الاختيار والحجز كاملة. وإن أردت قائمة جاهزة بأسماء مدروسة، فاطلع على <Link className="article-link" href="/offers/brand-naming">باقة اختيار الاسم التجاري</Link> أو <Link className="article-link" href="/services/brand-naming">خدمة التسمية</Link>.</p>
      <h2>أسئلة شائعة</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>
    <Footer />
  </main>;
}
