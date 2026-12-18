import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../../components/site-shell";
import { createMetadata, siteUrl } from "../../../lib/seo";
import { BrandNameChecker } from "./brand-name-checker";
import "./brand-name-check.css";

const title = "فحص الاسم التجاري المبدئي: أداة مجانية | ديوانك";
const description = "أداة مجانية تفحص الاسم التجاري المقترح: سهولته، وتميّزه عن الأسماء المعروفة وعن كلمات قطاعك، وجاهزيته للدومين. فحص مبدئي لا يغني عن التحقق الرسمي من الحجز والتسجيل.";

// Preview only: the page is kept out of search results until the owner approves publishing it.
export const metadata: Metadata = {
  ...createMetadata({ title, description, path: "/tools/brand-name-check", keywords: ["فحص اسم تجاري", "اختيار اسم تجاري", "اسم تجاري", "تقييم اسم مشروع"] }),
  robots: { index: false, follow: true },
};

const faqs = [
  ["هل الفحص يؤكد أن الاسم متاح؟", "لا. الأداة تقيّم بناء الاسم فقط. توفر الاسم وقبوله يقرره الحجز لدى وزارة التجارة، وتسجيل العلامة يقرره بحث الهيئة السعودية للملكية الفكرية."],
  ["هل يُحفظ الاسم الذي أكتبه؟", "لا. الحساب يتم داخل متصفحك ولا يُرسل الاسم إلى أي جهة."],
  ["ماذا تعني الخلاصة؟", "«جاهز للفحص الرسمي» يعني أن الاسم سهل ولم نجد فيه مشكلة ظاهرة فيما نفحصه، ولا يعني أنه متاح. «خطر مرتفع» يعني تشابهًا مع اسم معروف أو اسمًا وصفيًا بالكامل، فيستحق مراجعة قبل أي خطوة."],
];

export default function BrandNameCheckPage() {
  const url = `${siteUrl}/tools/brand-name-check`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${url}#page`, name: title, description, url, inLanguage: "ar" },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl }, { "@type": "ListItem", position: 2, name: "فحص الاسم التجاري", item: url }] },
  ] };

  return <main className="bnc-page">
    <Header /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="bnc-hero shell">
      <nav className="article-breadcrumbs" aria-label="مسار الصفحة"><Link href="/">الرئيسية</Link><span>/</span><span>فحص الاسم التجاري</span></nav>
      <h1>فحص الاسم التجاري المبدئي</h1>
      <p>اكتب الاسم الذي تفكر فيه، ونفحصه في ثوانٍ: سهولته، وهل يشبه اسمًا معروفًا، وهل هو كلمات تصف نشاطك فقط، وهل يصلح للدومين.</p>
    </section>
    <section className="bnc-main shell"><BrandNameChecker /></section>
    <section className="bnc-about shell">
      <h2>ما الذي يقيسه الفحص؟</h2>
      <ul>
        <li><strong>سهولة الاسم:</strong> الطول والنطق والإملاء وعدد الكلمات. الاسم السهل ينتقل بالكلام من شخص لآخر دون أخطاء.</li>
        <li><strong>التميّز:</strong> مقارنة الاسم بنحو 5 آلاف اسم معروف من بيانات عامة، وفحص كونه كلمات تصف قطاعك، فالأسماء الوصفية أضعف حماية.</li>
        <li><strong>الجاهزية:</strong> هل الشكل اللاتيني مناسب للدومين وحسابات التواصل.</li>
      </ul>
      <h2>أسئلة شائعة</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <p className="bnc-more">للمزيد عن معايير الاختيار وخطوات الحجز، اقرأ <Link className="article-link" href="/guides/how-to-choose-brand-name-saudi-arabia">كيف تختار اسمًا تجاريًا مميزًا في السعودية</Link>.</p>
    </section>
    <Footer />
  </main>;
}
