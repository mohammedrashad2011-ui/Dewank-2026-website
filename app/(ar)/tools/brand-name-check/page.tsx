import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../../components/site-shell";
import { createMetadata, siteUrl } from "../../../lib/seo";
import { BrandNameChecker } from "./brand-name-checker";
import "./brand-name-check.css";

const title = "فحص الاسم التجاري المبدئي: أداة مجانية | ديوانك";
const description = "أداة مجانية تقيّم بناء الاسم التجاري المقترح بثمانية معايير: الطول والنطق والإملاء والتميّز. فحص شكلي مبدئي لا يغني عن التحقق الرسمي من الحجز والتسجيل.";

// Preview only: the page is kept out of search results until the owner approves publishing it.
export const metadata: Metadata = {
  ...createMetadata({ title, description, path: "/tools/brand-name-check", keywords: ["فحص اسم تجاري", "اختيار اسم تجاري", "اسم تجاري", "تقييم اسم مشروع"] }),
  robots: { index: false, follow: true },
};

const faqs = [
  ["هل الفحص يؤكد أن الاسم متاح؟", "لا. الأداة تقيّم بناء الاسم فقط. توفر الاسم وقبوله يقرره الحجز لدى وزارة التجارة، وتسجيل العلامة يقرره بحث الهيئة السعودية للملكية الفكرية."],
  ["هل يُحفظ الاسم الذي أكتبه؟", "لا. الحساب يتم داخل متصفحك ولا يُرسل الاسم إلى أي جهة."],
  ["ماذا تعني الدرجة؟", "هي مجموع ثمانية معايير. الدرجة المرتفعة تعني اسمًا سهل التذكر والكتابة والنطق، ولا تعني أنه الأنسب لنشاطك أو أنه غير مسجل."],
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
      <p>اكتب الاسم الذي تفكر فيه، ونقيّم بناءه بثمانية معايير خلال ثوانٍ: الطول، النطق، الإملاء، والتميّز عن الكلمات العامة.</p>
    </section>
    <section className="bnc-main shell"><BrandNameChecker /></section>
    <section className="bnc-about shell">
      <h2>ما الذي يقيسه الفحص؟</h2>
      <ul>
        <li><strong>الطول وعدد الكلمات:</strong> الاسم القصير أسهل تذكرًا وأسهل في الدومين وحسابات التواصل.</li>
        <li><strong>النطق والإملاء:</strong> الاسم الذي يُنطق ويُكتب بشكل واحد ينتقل بالكلام من شخص لآخر دون أخطاء.</li>
        <li><strong>الرموز والكلمات العامة:</strong> الأرقام والكلمات الوصفية مثل «شركة» و«حلول» تضعف تميّز الاسم.</li>
      </ul>
      <h2>أسئلة شائعة</h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <p className="bnc-more">للمزيد عن معايير الاختيار وخطوات الحجز، اقرأ <Link className="article-link" href="/guides/how-to-choose-brand-name-saudi-arabia">كيف تختار اسمًا تجاريًا مميزًا في السعودية</Link>.</p>
    </section>
    <Footer />
  </main>;
}
