import ArticleReader from "@/app/components/sculpted/article-reader";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../../components/site-shell";
import { ArticleShare } from "../../../components/article-share";
import { createMetadata, organizationId, siteUrl } from "../../../lib/seo";
import "../guides.css";
import "../whatsapp-family-links.css";

const title = "لماذا موقعك لا يجلب عملاء؟";
const description = "اكتشف لماذا لا يحول موقعك الزيارات إلى استفسارات أو مبيعات، وكيف تصلح الرسالة والثقة وتجربة الجوال والدعوة للإجراء والقياس بخطة عملية.";

export const metadata: Metadata = createMetadata({
  title: `${title} 9 أسباب وخطة إصلاح | ديوانك`,
  description,
  path: "/guides/why-website-does-not-generate-leads",
  keywords: ["لماذا موقعي لا يجلب عملاء", "زيادة تحويلات الموقع", "تحسين الموقع للمبيعات", "تحسين معدل التحويل", "موقع لا يحقق مبيعات", "تطوير مواقع الشركات"],
});

const faqs = [
  { question: "هل ضعف المبيعات يعني أن تصميم الموقع سيئ؟", answer: "ليس بالضرورة. قد يكون التصميم جيدًا بصريًا لكن الرسالة غير واضحة، أو الجمهور غير مناسب، أو الثقة ناقصة، أو مسار التواصل معقد. يجب تحديد موضع التسرب من البيانات وسلوك الزائر قبل إعادة التصميم." },
  { question: "كم معدل التحويل الجيد للموقع؟", answer: "لا يوجد رقم واحد يصلح لكل الأنشطة. يتأثر المعدل بنوع العرض ومصدر الزيارة والسعر وطول قرار الشراء وتعريف التحويل نفسه. قارن الموقع بأدائه السابق وبالقنوات والصفحات كلٌ على حدة بدل مطاردة متوسط عام." },
  { question: "هل أحتاج زيارات أكثر أم تحسين الموقع أولًا؟", answer: "إذا كانت الزيارات الحالية مناسبة ولا تتحول، فإن زيادة الميزانية تضخم الهدر. أصلح القياس ونقاط الاحتكاك الأساسية أولًا، ثم وسّع الزيارات بعد التأكد أن المسار يعمل." },
  { question: "هل يجب إعادة بناء الموقع بالكامل؟", answer: "غالبًا لا. ابدأ بالصفحات الأعلى زيارة، وحسّن العنوان والعرض وإثباتات الثقة والدعوة للإجراء والسرعة. تصبح إعادة البناء منطقية عندما تمنع التقنية الحالية القياس أو التعديل أو تقدم تجربة ضعيفة جوهريًا." },
];

const causes = [
  ["1. الزائر لا يفهم ما تقدمه بسرعة", "إذا احتاج الزائر إلى قراءة عدة فقرات ليعرف الخدمة ولمن تناسبه، فالمشكلة في وضوح الرسالة. اجعل العنوان يشرح النتيجة والجمهور، ثم ادعمه بسطر يوضح الطريقة أو القيمة."],
  ["2. الزيارة غير مناسبة للعرض", "قد يأتي الموقع بزيارات كثيرة من كلمات معلوماتية أو إعلان واسع لا يحمل نية شراء. راجع المصدر والكلمة وصفحة الهبوط؛ جودة الزيارة أهم من عددها."],
  ["3. العرض عام ولا يبرر الاختيار", "عبارات مثل الجودة والاحتراف لا تميزك. وضّح نطاق الخدمة، طريقة العمل، النتيجة المتوقعة، ولمن لا تناسب الخدمة أيضًا."],
  ["4. الثقة غير كافية", "الشعارات وحدها ليست إثباتًا. استخدم أعمالًا حقيقية، نتائج قابلة للتفسير، شهادات محددة، معلومات واضحة عن الشركة، وسياسات تزيل المخاطرة من القرار."],
  ["5. الدعوة للإجراء مبهمة", "زر تواصل معنا لا يشرح ما سيحدث. جرّب دعوة مرتبطة بالخطوة التالية مثل: اطلب تقييمًا، ناقش مشروعك، أو احصل على نطاق وتقدير أولي."],
  ["6. تجربة الجوال بطيئة أو مربكة", "المستخدم لن يكافح مع نص صغير أو نموذج طويل أو زر مخفي. اختبر الصفحة على هاتف حقيقي، وقلل العناصر الثقيلة، واجعل الإجراء الأساسي ظاهرًا وسهل اللمس."],
  ["7. الصفحة تحاول بيع كل الخدمات", "عندما تتحدث صفحة واحدة مع عدة جماهير وتعرض خدمات كثيرة، تصبح الرسالة ضعيفة. وجّه كل حملة أو نية بحث إلى صفحة تخدم قرارًا محددًا."],
  ["8. التواصل يقطع رحلة العميل", "قد ينجح الموقع في توليد الاستفسار ثم تضيع الفرصة بسبب تأخر الرد أو غياب المتابعة. التحويل لا ينتهي عند زر واتساب؛ يشمل الرد والتأهيل والحجز والمتابعة."],
  ["9. القياس ناقص", "من دون تتبع إرسال النماذج ونقرات واتساب والمكالمات، ستقيس الزيارات بدل النتائج. أصلح الأحداث أولًا حتى تعرف الصفحة والقناة التي تولد فرصة حقيقية."],
];

export default function WebsiteLeadsGuide() {
  const url = `${siteUrl}/guides/why-website-does-not-generate-leads`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", "@id": `${url}#article`, headline: title, description, inLanguage: "ar", datePublished: "2026-08-03", dateModified: "2026-10-05", mainEntityOfPage: url, author: { "@id": organizationId }, publisher: { "@id": organizationId }, about: ["تحسين معدل التحويل", "تصميم المواقع", "توليد العملاء المحتملين"] },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl }, { "@type": "ListItem", position: 2, name: "أدلة النمو", item: `${siteUrl}/guides` }, { "@type": "ListItem", position: 3, name: title, item: url }] },
  ] };

  return <main className="guides-page">
    <Header /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <article>
      <header className="article-hero shell">
        <nav className="article-breadcrumbs" aria-label="مسار الصفحة"><Link href="/">الرئيسية</Link><span>/</span><Link href="/guides">أدلة النمو</Link><span>/</span><span>تحويل المواقع</span></nav>
        <h1>{title}</h1>
        <p>وجود زيارات بلا استفسارات لا يعني تلقائيًا أنك تحتاج إعلانًا أكبر أو موقعًا جديدًا. غالبًا توجد نقطة تسرب محددة بين وعد الصفحة، ثقة الزائر، سهولة الخطوة التالية، وما يحدث بعد التواصل.</p>
        <div className="article-meta"><span>آخر تحديث: 5 أكتوبر 2026</span><span>وقت القراءة: 9 دقائق</span><span>التركيز: التحويل وتوليد العملاء</span></div>
      </header>
      <ArticleReader ar={true} />
      <div className="article-layout shell">
        <div className="article-body">
          <h2 id="short-answer">الإجابة المختصرة</h2>
          <div className="article-answer"><p>الموقع لا يجلب عملاء عندما يفشل واحد أو أكثر من أربعة أشياء: جذب الزائر المناسب، شرح قيمة واضحة، بناء الثقة، أو تسهيل الإجراء والمتابعة. لا تبدأ بتغيير الألوان؛ ابدأ بتحديد مكان التسرب.</p></div>
          <h2 id="diagnosis">قبل الإصلاح: شخّص المرحلة المعطلة</h2>
          <div className="article-table"><table><thead><tr><th>ما تراه</th><th>الاحتمال الأقرب</th><th>أول فحص</th></tr></thead><tbody>
            <tr><td><strong>زيارات قليلة</strong></td><td>ضعف ظهور أو استهداف</td><td>Search Console ومصادر الزيارات</td></tr>
            <tr><td><strong>زيارات كثيرة وخروج سريع</strong></td><td>رسالة أو تطابق ضعيف</td><td>صفحة الهبوط حسب المصدر والجهاز</td></tr>
            <tr><td><strong>تفاعل بلا تواصل</strong></td><td>ثقة أو عرض أو CTA</td><td>نقرات الأزرار وعمق الصفحة</td></tr>
            <tr><td><strong>استفسارات بلا مبيعات</strong></td><td>تأهيل أو متابعة أو عرض</td><td>الرد والحجز وأسباب الخسارة</td></tr>
          </tbody></table></div>
          <h2 id="causes">9 أسباب تمنع الموقع من جلب العملاء</h2>
          {causes.map(([heading, body]) => <section key={heading}><h3>{heading}</h3><p>{body}</p></section>)}
          <h2 id="plan">خطة إصلاح مرتبة من الأعلى أثرًا</h2>
          <ol>
            <li><strong>ثبّت القياس:</strong> تتبع نموذج التواصل ونقر واتساب والمكالمة والحجز كأحداث واضحة.</li>
            <li><strong>قسّم الأداء:</strong> قارن الصفحة ومصدر الزيارة والجهاز، ولا تعتمد على متوسط الموقع كله.</li>
            <li><strong>أعد صياغة الشاشة الأولى:</strong> خدمة واضحة، جمهور محدد، نتيجة مفهومة، وخطوة تالية واحدة.</li>
            <li><strong>أضف إثباتًا قريبًا من القرار:</strong> حالة أو نتيجة أو شهادة مرتبطة بالخدمة نفسها.</li>
            <li><strong>بسّط التواصل:</strong> حقول أقل، زر أوضح، ورسالة واتساب مجهزة بالسياق.</li>
            <li><strong>اختبر الجوال والسرعة:</strong> أصلح ما يمنع الاستخدام قبل إضافة مؤثرات أو أقسام جديدة.</li>
            <li><strong>راجع ما بعد الاستفسار:</strong> زمن الرد، الأسئلة، التأهيل، الحجز، والمتابعة.</li>
          </ol>
          <p>إذا كانت المشكلة مركزة في صفحة واحدة لحملة أو خدمة، فـ<Link className="article-link" href="/offers/landing-page-package">صفحة هبوط مخصصة</Link> قد تكون أنسب من إعادة بناء الموقع كله. وإذا كان موقعك يحتاج شرح عدة خدمات عبر عدة صفحات، فراجع <Link className="article-link" href="/offers/small-business-website">باقة الموقع الصغير</Link>. أما إذا أصبحت البنية الحالية نفسها عائقًا، فراجع <Link className="article-link" href="/website-design">خدمة تصميم وتطوير المواقع</Link>.</p>
          <h2 id="metrics">ما الذي تقيسه بدل عدد الزيارات؟</h2>
          <p>راقب معدل الوصول إلى الإجراء، نقرات واتساب أو النموذج، الاستفسارات المؤهلة، الحجوزات، والمبيعات حسب المصدر والصفحة. معدل التحويل وحده قد يخدعك إذا كانت جودة العملاء ضعيفة؛ اربطه بالنتيجة التجارية النهائية.</p>
          <p>إذا كانت الزيارات والاستفسارات موجودة لكنها لا تتحول إلى فرص مؤهلة، فالمشكلة غالبًا في مسار التحويل نفسه. نشرح في <Link className="article-link" href="/conversion-rate-optimization">خدمة تحسين معدل التحويل</Link> كيف نشخّص هذا المسار في تدقيق مدفوع لمسار محدد، مع تقرير بأولويات الإصلاح.</p>
          <h2 id="rebuild">متى تحتاج تحسينًا ومتى تحتاج إعادة بناء؟</h2>
          <p>ابدأ بتحسين موجّه عندما تستطيع تعديل المحتوى، إضافة القياس، وتحسين الجوال والسرعة. فكر في إعادة البناء إذا كانت المنصة تمنع هذه التغييرات، أو البنية مشتتة، أو الموقع غير قابل للإدارة والأمان والتوسع. قبل طلب عرض جديد، راجع دليل <Link className="article-link" href="/guides/website-design-cost-saudi-arabia">تكلفة تصميم موقع إلكتروني في السعودية</Link> لتقارن النطاق لا السعر وحده.</p>
          <p>وإذا كانت الزيارات قليلة أصلًا بسبب ضعف الفهرسة أو الظهور، فانتقل إلى <Link className="article-link" href="/seo-aeo">خدمة SEO وAEO</Link> أو ابدأ بـ<Link className="article-link" href="/offers/seo-audit">فحص SEO وAEO</Link> لتحديد المشكلة قبل زيادة الإنفاق.</p>
          <section className="article-faq" id="faq"><h2>أسئلة شائعة</h2>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
          <ArticleShare lang="ar" title={title} path="/guides/why-website-does-not-generate-leads" /><section className="article-cta"><h2>لا تعرف أين يتسرب العملاء؟</h2><p>نراجع الرسالة وتجربة الجوال ومسار التواصل والقياس، ثم نرتب التحسينات بحسب أثرها بدل البدء بإعادة تصميم عشوائية.</p><Link className="button primary" href="/website-design">استعرض خدمة تصميم المواقع <span>←</span></Link></section>
        </div>
        <aside className="article-side" aria-label="محتويات الدليل"><b>في هذا الدليل</b><a href="#short-answer">الإجابة المختصرة</a><a href="#diagnosis">تشخيص التسرب</a><a href="#causes">الأسباب التسعة</a><a href="#plan">خطة الإصلاح</a><a href="#metrics">المقاييس المهمة</a><a href="#rebuild">التحسين أم إعادة البناء</a><a href="#faq">الأسئلة الشائعة</a><Link className="button primary" href="/website-design">اطلب مراجعة موقعك</Link></aside>
      </div>
    </article><Footer />
  </main>;
}
