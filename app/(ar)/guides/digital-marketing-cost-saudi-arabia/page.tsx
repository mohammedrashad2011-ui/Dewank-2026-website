import ArticleReader from "@/app/components/sculpted/article-reader";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../../components/site-shell";
import { ArticleShare } from "../../../components/article-share";
import { createMetadata, organizationId, siteUrl } from "../../../lib/seo";
import "../guides.css";
import "../whatsapp-family-links.css";

const title = "أسعار التسويق الرقمي في السعودية: ماذا تشمل؟";
const description = "دليل عملي لفهم أسعار التسويق الرقمي في السعودية، نطاقات تقريبية للتخطيط، ما الذي تتضمنه الباقات، الفرق بين أتعاب الإدارة وميزانية الإعلانات، وكيف تقارن العروض.";

export const metadata: Metadata = createMetadata({
  title: `${title} | دليل ديوانك`,
  description,
  path: "/guides/digital-marketing-cost-saudi-arabia",
  keywords: ["أسعار التسويق الرقمي في السعودية", "تكلفة التسويق الإلكتروني", "أسعار إدارة السوشيال ميديا", "تكلفة شركة تسويق", "باقات التسويق الرقمي", "ميزانية التسويق"],
});

const faqs = [
  { question: "كم تكلفة التسويق الرقمي شهريًا في السعودية؟", answer: "لا يوجد سعر ثابت؛ يتغير حسب الهدف وعدد القنوات وحجم التنفيذ وهل الإعلانات مشمولة. يضم هذا الدليل نطاقات تقريبية للتخطيط والمقارنة فقط، وليست متوسط سوق موثقًا ولا تسعيرة ديوانك، وتكون أتعاب الإدارة عادة منفصلة عن ميزانية الإعلانات." },
  { question: "كم تكلفة الإعلانات أو السوشيال ميديا أو الموقع كل على حدة؟", answer: "السعر الإجمالي للتسويق الرقمي يخفي خدمات مختلفة. لفهم تكلفة خدمة واحدة، ارجع إلى الدليل المتخصص بها: الإعلانات، أو إدارة السوشيال ميديا، أو تصميم المواقع، أو الهوية، أو أتمتة واتساب، ثم قارن ما يشمله كل عرض." },
  { question: "هل ميزانية الإعلانات ضمن أتعاب شركة التسويق؟", answer: "غالبًا لا. أتعاب الإدارة تغطي الاستراتيجية والإعداد والمتابعة والتحسين والتقارير، أما المبلغ المدفوع إلى Meta أو Google فهو ميزانية مستقلة يجب توضيحها في العرض والعقد." },
  { question: "كم أنفق على الإعلانات في البداية؟", answer: "ابدأ بميزانية اختبار تستطيع تحملها وتكفي لجمع بيانات قابلة للقراءة، ثم زدها بعد إثبات جودة العرض والصفحة والمتابعة. رفع الإنفاق قبل إصلاح رحلة العميل يضاعف الهدر." },
  { question: "هل الباقة الشاملة أفضل؟", answer: "ليست أفضل تلقائيًا. الأفضل هو النطاق الذي يعالج عنق الزجاجة الحالي. قد تحتاج حملة وصفحة هبوط وقياسًا، لا عشرات المنشورات وخمس منصات." },
];

const inclusions = [
  ["التشخيص والاستراتيجية", "فهم النشاط والجمهور والمنافسة، تحديد الهدف والقنوات والمؤشرات."],
  ["المحتوى والتصميم", "خطة المحتوى، الكتابة، التصميم أو الفيديو، وعدد واضح من المخرجات والمراجعات."],
  ["إدارة الحملات", "الإعداد والتتبع والاختبار والتحسين؛ مع فصل ميزانية المنصات عن الأتعاب."],
  ["القياس والتقارير", "لوحة أو تقرير يربط المصدر بالفرص والحجوزات والمبيعات، لا الوصول فقط."],
  ["إدارة المشروع", "مسؤول اتصال، جدول اعتماد، اجتماعات مراجعة، وحدود زمن الاستجابة."],
];

export default function DigitalMarketingCostGuide() {
  const url = `${siteUrl}/guides/digital-marketing-cost-saudi-arabia`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", "@id": `${url}#article`, headline: title, description, inLanguage: "ar", datePublished: "2026-08-03", dateModified: "2026-10-05", mainEntityOfPage: url, author: { "@id": organizationId }, publisher: { "@id": organizationId }, about: ["أسعار التسويق الرقمي في السعودية", "ميزانية التسويق", "باقات التسويق الرقمي"] },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl }, { "@type": "ListItem", position: 2, name: "أدلة النمو", item: `${siteUrl}/guides` }, { "@type": "ListItem", position: 3, name: title, item: url }] },
  ] };

  return <main className="guides-page">
    <Header /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <article>
      <header className="article-hero shell">
        <nav className="article-breadcrumbs" aria-label="مسار الصفحة"><Link href="/">الرئيسية</Link><span>/</span><Link href="/guides">أدلة النمو</Link><span>/</span><span>التسويق الرقمي</span></nav>
        <h1>{title}</h1>
        <p>السؤال الصحيح ليس «كم سعر الباقة؟» فقط، بل: ما المشكلة التي ستحلها، من سينفذها، وكيف سنعرف أن الاستثمار عاد بنتيجة؟</p>
        <div className="article-meta"><span>آخر تحديث: 5 أكتوبر 2026</span><span>وقت القراءة: 9 دقائق</span><span>التركيز: الميزانية ونطاق العمل</span></div>
      </header>
      <ArticleReader ar={true} />
      <div className="article-layout shell">
        <div className="article-body">
          <h2 id="short-answer">الإجابة المختصرة</h2>
          <div className="article-answer"><p>لا يوجد سعر موحد للتسويق الرقمي في السعودية: يتغير حسب الهدف وعدد القنوات وحجم الإنتاج وهل الإعلانات مشمولة. تعرض هذه الصفحة نطاقات تقريبية للتخطيط والمقارنة فقط، وليست متوسط سوق موثقًا ولا تسعيرة ديوانك، وعادة لا تشمل ميزانية الإعلانات.</p></div>
          <h2 id="ranges">نطاقات الميزانية وما الذي تتوقعه</h2>
          <div className="article-table"><table><thead><tr><th>نطاق تقريبي للتخطيط</th><th>مناسب لمن؟</th><th>النطاق الواقعي</th></tr></thead><tbody>
            <tr><td><strong>1,500–4,000 ريال</strong></td><td>نشاط صغير أو بداية منظمة</td><td>قناة واحدة أو مخرجات محدودة مع قياس أساسي</td></tr>
            <tr><td><strong>4,000–10,000 ريال</strong></td><td>شركة تريد نموًا واختبارات مستمرة</td><td>استراتيجية ومحتوى وحملات وقياس ضمن نطاق واضح</td></tr>
            <tr><td><strong>10,000–25,000+ ريال</strong></td><td>فريق أو علامة متعددة القنوات</td><td>تخصصات متعددة، إنتاج أكبر، CRO وأتمتة وتحليلات</td></tr>
          </tbody></table></div>
          <p>هذه الأرقام تقدير تخطيطي لفهم اختلاف النطاق، وليست عرض سعر. لا تقارن النطاقات كمنتجات متطابقة. شركة تبيع تنفيذًا محدودًا تختلف عن فريق يشمل استراتيجية وإنتاجًا وإعلانات وتحليلات. اطلب تفصيل الساعات والمخرجات والمسؤوليات وحدود المراجعة.</p>
          <h2 id="included">ماذا يجب أن يشمل عرض السعر؟</h2>
          {inclusions.map(([heading, body]) => <section key={heading}><h3>{heading}</h3><p>{body}</p></section>)}
          <h2 id="separate">ثلاث ميزانيات يجب ألا تخلط بينها</h2>
          <ol>
            <li><strong>أتعاب الإدارة:</strong> ما تدفعه للفريق مقابل التخطيط والتنفيذ والتحسين.</li>
            <li><strong>الإنفاق الإعلاني:</strong> ما يُدفع مباشرة للمنصات لشراء الوصول والنقرات والتحويلات.</li>
            <li><strong>تكاليف الإنتاج والأدوات:</strong> التصوير، المؤثرون، صفحات الهبوط، CRM، الرسائل أو البرمجيات عند الحاجة.</li>
          </ol>
          <h2 id="price-drivers">ما الذي يرفع السعر فعلًا؟</h2>
          <p>عدد القنوات وحجم الإنتاج وسرعته، مستوى خبرة الفريق، تعقيد التتبع، تعدد المنتجات والأسواق، الحاجة إلى تصوير أو فيديو، حجم الحملات، وسرعة الموافقات. لكن كثرة المنشورات وحدها ليست قيمة؛ الأهم أن يخدم كل عنصر هدفًا واضحًا.</p>
          <h2 id="compare">كيف تقارن بين العروض من دون أن تنخدع؟</h2>
          <p>وحّد المطلوب أولًا، ثم قارن الهدف والنطاق والفريق والملكية والقياس والمدة والسعر. افصل البنود الأساسية عن الاختيارية، واسأل عما يحدث عند ضعف النتائج. راجع أيضًا دليل <Link className="article-link" href="/guides/choose-digital-marketing-company-saudi-arabia">كيف تختار شركة تسويق رقمي في السعودية؟</Link> قبل توقيع عقد طويل.</p>
          <h2 id="by-service">التكلفة حسب كل خدمة</h2>
          <p>إذا كان سؤالك عن خدمة واحدة فالدليل المتخصص أدق من أي رقم إجمالي:</p>
          <ul>
            <li><Link className="article-link" href="/guides/google-ads-cost-saudi-arabia">تكلفة إعلانات Google وإدارة Google Ads</Link></li>
            <li><Link className="article-link" href="/guides/social-media-management-cost-saudi-arabia">تكلفة إدارة السوشيال ميديا</Link></li>
            <li><Link className="article-link" href="/guides/website-design-cost-saudi-arabia">تكلفة تصميم موقع إلكتروني</Link></li>
            <li><Link className="article-link" href="/guides/branding-identity-cost-saudi-arabia">تكلفة تصميم الهوية البصرية</Link></li>
            <li><Link className="article-link" href="/guides/whatsapp-crm-automation-cost-saudi-arabia">تكلفة أتمتة واتساب مع CRM</Link></li>
          </ul>
          <h2 id="budget">كيف تحدد ميزانية مناسبة لنشاطك؟</h2>
          <p>ابدأ من قيمة العميل وهوامش الربح والطاقة التشغيلية، لا من متوسط السوق وحده. إذا كان فريق المبيعات لا يتابع بسرعة أو الموقع لا يحول، أصلح التسرب أولًا. ميزانية إعلانية أكبر لا تصلح عرضًا ضعيفًا أو متابعة متأخرة.</p>
          <p>إذا كان احتياجك أوسع من المحتوى وحده، راجع <Link className="article-link" href="/digital-marketing">خدمة التسويق الرقمي وصناعة المحتوى</Link>. أما إذا كان هدفك بداية تنفيذية محددة في المحتوى، فـ<Link className="article-link" href="/offers/30-day-content-package">باقة محتوى 30 يومًا</Link> نطاق أصغر وواضح ولا تمثل إدارة تسويق شهرية متكاملة.</p>
          <section className="article-faq" id="faq"><h2>أسئلة شائعة</h2>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
          <ArticleShare lang="ar" title={title} path="/guides/digital-marketing-cost-saudi-arabia" /><section className="article-cta"><h2>تريد نطاقًا يناسب هدفك لا باقة مزدحمة؟</h2><p>نراجع وضعك ونحدد الأولوية والقنوات والقياس، ثم نبني نطاق عمل واضحًا يمكن تقييمه قبل زيادة الإنفاق.</p><Link className="button primary" href="/digital-marketing">استعرض خدمة التسويق الرقمي <span>←</span></Link></section>
        </div>
        <aside className="article-side" aria-label="محتويات الدليل"><b>في هذا الدليل</b><a href="#short-answer">الإجابة المختصرة</a><a href="#ranges">نطاقات الميزانية</a><a href="#included">مكونات العرض</a><a href="#separate">فصل الميزانيات</a><a href="#price-drivers">عوامل السعر</a><a href="#compare">مقارنة العروض</a><a href="#by-service">التكلفة حسب الخدمة</a><a href="#budget">تحديد الميزانية</a><a href="#faq">الأسئلة الشائعة</a><Link className="button primary" href="/contact">اطلب عرضًا واضحًا</Link></aside>
      </div>
    </article><Footer />
  </main>;
}
