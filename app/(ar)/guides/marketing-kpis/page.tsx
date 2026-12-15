import ArticleReader from "@/app/components/sculpted/article-reader";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../../components/site-shell";
import { ArticleShare } from "../../../components/article-share";
import { createMetadata, organizationId, siteUrl } from "../../../lib/seo";
import "../guides.css";
import "../whatsapp-family-links.css";

const title = "مؤشرات الأداء في التسويق: أهم KPIs للشركات";
const description = "دليل عملي لمؤشرات الأداء التسويقي: الوصول، CTR، التحويل، تكلفة العميل المحتمل، CAC، ROAS، الإيراد، والفرق بين المؤشرات التشغيلية والتجارية.";

export const metadata: Metadata = createMetadata({
  title: `${title} | ديوانك`,
  description,
  path: "/guides/marketing-kpis",
  keywords: ["مؤشرات الأداء", "مؤشرات الأداء التسويقي", "KPIs التسويق", "مؤشرات التسويق", "قياس أداء التسويق"],
});

const metrics = [
  ["Reach / Impressions", "مفيد لمعرفة حجم الظهور، لكنه لا يثبت وحده وجود طلب أو أثر تجاري."],
  ["CTR", "يقيس قدرة الإعلان أو الرابط على تحويل الظهور إلى زيارة، ويكشف غالبًا قوة الرسالة أو مدى ملاءمتها للجمهور."],
  ["Conversion Rate", "نسبة الزوار الذين أكملوا الإجراء المطلوب. تربط جودة الزيارة بوضوح الصفحة والعرض والـCTA."],
  ["CPL", "تكلفة العميل المحتمل. يجب قراءتها مع جودة الـLead، لأن الرقم المنخفض قد يخفي فرصًا ضعيفة."],
  ["CAC", "تكلفة اكتساب عميل فعلي، وهي أهم من تكلفة الـLead عندما تتوفر بيانات المبيعات والمتابعة."],
  ["ROAS", "الإيراد المنسوب للإنفاق الإعلاني. مفيد للحملات، لكنه لا يشمل دائمًا كامل تكاليف التسويق والتشغيل."],
  ["Lead-to-Sale Rate", "نسبة الفرص التي تتحول إلى مبيعات. تكشف أثر التأهيل وسرعة الرد والمتابعة بجانب جودة التسويق."],
  ["Revenue / Pipeline", "المؤشر الأقرب للهدف التجاري: قيمة المبيعات أو الفرص الناتجة عن التسويق خلال فترة محددة."],
];

export default function MarketingKpisGuide() {
  const url = `${siteUrl}/guides/marketing-kpis`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", "@id": `${url}#article`, headline: title, description, inLanguage: "ar", datePublished: "2026-08-30", dateModified: "2026-08-30", mainEntityOfPage: url, author: { "@id": organizationId }, publisher: { "@id": organizationId }, about: ["مؤشرات الأداء التسويقي", "KPIs", "قياس التسويق"] },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl }, { "@type": "ListItem", position: 2, name: "أدلة النمو", item: `${siteUrl}/guides` }, { "@type": "ListItem", position: 3, name: title, item: url }] },
  ] };

  return <main className="guides-page">
    <Header /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <article>
      <header className="article-hero shell">
        <nav className="article-breadcrumbs" aria-label="مسار الصفحة"><Link href="/">الرئيسية</Link><span>/</span><Link href="/guides">أدلة النمو</Link><span>/</span><span>مؤشرات الأداء</span></nav>
        <h1>{title}</h1>
        <p>مؤشرات الأداء ليست لوحة مليئة بالأرقام. المؤشر الجيد يجيب عن سؤال: هل نتحرك نحو هدف تجاري، وأين يتسرب العميل إذا لم نصل إليه؟</p>
        <div className="article-meta"><span>آخر تحديث: 30 أغسطس 2026</span><span>وقت القراءة: 8 دقائق</span><span>التركيز: القياس والقرار</span></div>
      </header>
      <ArticleReader ar={true} />
      <div className="article-layout shell">
        <div className="article-body">
          <h2>ما أهم مؤشرات الأداء في التسويق؟</h2>
          <div className="article-answer"><p>ابدأ من النتيجة النهائية ثم ارجع للخلف: <strong>الإيراد أو الـPipeline → العملاء → الفرص المؤهلة → التحويلات → الزيارات → الظهور.</strong> كلما اقترب المؤشر من المبيعات، زادت قيمته في اتخاذ القرار.</p></div>
          <h2>أهم KPIs التي تحتاجها الشركات</h2>
          {metrics.map(([heading, body]) => <section key={heading}><h3>{heading}</h3><p>{body}</p></section>)}
          <h2>مؤشرات حسب مرحلة رحلة العميل</h2>
          <div className="article-table"><table><thead><tr><th>المرحلة</th><th>مؤشرات مناسبة</th></tr></thead><tbody>
            <tr><td>الوعي</td><td>Reach، Impressions، Video Views</td></tr>
            <tr><td>الاهتمام</td><td>CTR، Engagement، Landing Page Views</td></tr>
            <tr><td>التحويل</td><td>Conversion Rate، CPL، Qualified Leads</td></tr>
            <tr><td>المبيعات</td><td>Lead-to-Sale Rate، CAC، Revenue، ROAS</td></tr>
            <tr><td>الاحتفاظ</td><td>Repeat Purchase، Retention، LTV عند توفر البيانات</td></tr>
          </tbody></table></div>
          <h2 id="formulas">المعادلات الأساسية</h2>
          <div className="article-table"><table><thead><tr><th>المؤشر</th><th>المعادلة</th><th>ماذا يخبرك؟</th></tr></thead><tbody>
            <tr><td>CTR</td><td>النقرات ÷ الظهور × 100</td><td>قدرة الرسالة على دفع الجمهور للزيارة</td></tr>
            <tr><td>Conversion Rate</td><td>التحويلات ÷ الزيارات × 100</td><td>جودة الصفحة ووضوح الخطوة التالية</td></tr>
            <tr><td>CPL</td><td>تكلفة الإعلان ÷ عدد الـLeads</td><td>تكلفة الاستفسار، لا تكلفة العميل</td></tr>
            <tr><td>Lead-to-Sale Rate</td><td>العملاء الجدد ÷ الـLeads × 100</td><td>جودة الفرص والمتابعة</td></tr>
            <tr><td>CAC</td><td>إجمالي تكلفة الاكتساب ÷ عدد العملاء الجدد</td><td>التكلفة الفعلية للعميل، بما فيها تكلفة الفريق والأدوات المرتبطة</td></tr>
            <tr><td>ROAS</td><td>الإيراد المنسوب ÷ تكلفة الإعلان</td><td>العائد على الإعلان وحده</td></tr>
          </tbody></table></div>
          <h3>مثال عملي</h3>
          <p>افترض إنفاقًا إعلانيًا بقيمة 10,000 وحدة عملة، و40 Lead، و10 عملاء جدد، وإجمالي تكلفة اكتساب 16,000، وإيرادًا منسوبًا 30,000. الأرقام توضيحية.</p>
          <ul>
            <li>CPL = 10,000 ÷ 40 = 250</li>
            <li>Lead-to-Sale = 10 ÷ 40 = 25%</li>
            <li>CAC = 16,000 ÷ 10 = 1,600</li>
            <li>ROAS = 30,000 ÷ 10,000 = 3.0</li>
          </ul>
          <p>يبدو ROAS جيدًا عند 3.0، لكن CAC هو الذي يحدد الربحية بعد احتساب الفريق والأدوات، وهو هنا أعلى من CPL بنحو 6.4 مرة (1,600 مقابل 250).</p>
          <h2 id="limits">حدود استخدام المؤشرات</h2>
          <ul>
            <li><strong>CTR:</strong> قد يرتفع بنقرات من فضوليين لا يشترون. اقرأه مع جودة الزيارة وعدد الاستفسارات المؤهلة.</li>
            <li><strong>CPL:</strong> الاستفسار الرخيص ليس عميلًا بالضرورة. لا تحكم على القناة بهذا الرقم وحده.</li>
            <li><strong>ROAS:</strong> يعتمد على الإسناد، ولا يشمل تكاليف الإنتاج والإدارة والأدوات، وقد يتأخر في دورات البيع الطويلة.</li>
            <li><strong>CAC:</strong> يحتاج بيانات مبيعات موثوقة، ونافذة زمنية محددة، وقاعدة واضحة لتوزيع تكلفة الفريق.</li>
            <li><strong>الإسناد:</strong> منصات الإعلان تنسب لنفسها نتائج متداخلة، وGA4 وCRM قد يعطيان أرقامًا مختلفة. اختر مصدرًا واحدًا لكل قرار، واشرح الفرق بين المصادر.</li>
          </ul>
          <h2>لا تقرأ الإعلان بمعزل عن باقي الرحلة</h2>
          <p>إذا كان CTR جيدًا لكن المبيعات ضعيفة، فالمشكلة قد تكون في الصفحة أو العرض أو المتابعة. راجع <Link className="article-link" href="/paid-ads">خدمة إدارة الإعلانات</Link>، و<Link className="article-link" href="/seo-aeo">SEO وAEO</Link>، و<Link className="article-link" href="/whatsapp-automation">أتمتة واتساب وCRM</Link> كأجزاء مترابطة من نفس مسار القياس.</p>
          <h2>أسئلة شائعة</h2>
          <h3>ما الفرق بين KPI والمقياس؟</h3>
          <p>كل KPI مقياس، لكن ليس كل مقياس KPI. المؤشر الرئيسي مرتبط بهدف وقرار ومالك وفترة زمنية، أما المقياس فقد يكون رقمًا مساعدًا للمراقبة أو التشخيص فقط.</p>
          <h3>هل يكفي ROAS لتقييم التسويق؟</h3>
          <p>لا. ROAS يقيس عائد الإعلان وحده. استخدمه مع CAC والربحية وجودة الإسناد لتعرف هل ينمو النشاط فعلًا.</p>
          <h2>حوّل المؤشرات إلى قرارات</h2>
          <p>حدد مؤشرًا رئيسيًا واحدًا لكل هدف، ومجموعة صغيرة من المؤشرات التشخيصية. إذا كانت شركتك تحتاج نظامًا أشمل، ابدأ من <Link className="article-link" href="/digital-marketing">استراتيجية التسويق الرقمي</Link> أو راجع <Link className="article-link" href="/services">خدمات ديوانك</Link>.</p>
        <ArticleShare lang="ar" title={title} path="/guides/marketing-kpis" />
        </div>
        <aside className="article-aside"><div className="article-aside-card"><small>الأرقام كثيرة؟</small><h3>اربط القياس بالقرار</h3><p>نحدد ما يستحق القياس وما الذي يجب تجاهله حتى تصبح التقارير أداة نمو لا أرشيفًا.</p><Link className="button primary" href="/contact">ناقش القياس <span>←</span></Link></div></aside>
      </div>
    </article>
    <Footer />
  </main>;
}
