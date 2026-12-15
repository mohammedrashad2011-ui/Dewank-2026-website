import ArticleReader from "@/app/components/sculpted/article-reader";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../../components/site-shell";
import { ArticleShare } from "../../../components/article-share";
import { createMetadata, organizationId, siteUrl } from "../../../lib/seo";
import "../guides.css";
import "../whatsapp-family-links.css";

const title = "تحليل بيانات Search Console وGA4 بالذكاء الاصطناعي: دليل عملي لنمو موقعك";
const description = "كيف تربط Search Console وGA4 بالذكاء الاصطناعي للقراءة فقط، وما الأسئلة التي تسألها، وكيف تحوّل الأرقام إلى قرارات نمو، مع حدود المنهج والخصوصية.";
const path = "/guides/analyze-search-console-ga4-with-ai";

export const metadata: Metadata = createMetadata({
  title: "تحليل Search Console وGA4 بالذكاء الاصطناعي لنمو موقعك | دليل ديوانك",
  description,
  path,
  keywords: ["تحليل بيانات Search Console", "تحليل GA4 بالذكاء الاصطناعي", "Claude Code للتسويق", "ربط جوجل أناليتكس بالذكاء الاصطناعي", "تحسين الموقع من البيانات", "تقارير SEO بالذكاء الاصطناعي"],
});

const faqs = [
  { question: "هل يستطيع الذكاء الاصطناعي تحليل Search Console وGA4 مباشرة؟", answer: "نعم، عبر موصلات تقرأ بيانات حسابك وتعرضها للأداة، فتسأل بالعربي وتحصل على إجابة مبنية على أرقامك. في إعدادنا تكون الصلاحية للقراءة فقط، فلا تعدّل الأداة الحساب ولا الإعلانات ولا الوسوم." },
  { question: "أين تذهب بياناتي عندما أسأل الأداة؟", answer: "الأرقام التي تقرأها الأداة من Search Console وGA4 تُرسل إلى خدمة Claude لتحليلها. نعمل بصلاحية قراءة فقط ولا ننسخ بياناتك إلى أنظمتنا، ويمكنك إلغاء الوصول في أي وقت من حسابك في Google. راجع سياسة الخصوصية لدى Anthropic قبل البدء، ولا تُدخل بيانات شخصية لعملائك في الأسئلة." },
  { question: "هل أرقام الذكاء الاصطناعي دقيقة؟", answer: "قد يسيء قراءة الأرقام أو يبالغ في استنتاجها، خاصة مع العينات الصغيرة. اطلب منه دائمًا عرض الأرقام الأصلية والفترة الزمنية، وقارنها بتقرير Search Console أو GA4 نفسه قبل اتخاذ قرار مكلف." },
  { question: "هل أحتاج خبرة برمجية؟", answer: "لا. بعد الربط تكتب أسئلتك كما تكتب رسالة. في جلسة التسليم نعلّمك الأسئلة الأساسية وكيف تتحقق من الإجابة." },
  { question: "ما الفرق بين Search Console وGA4؟", answer: "Search Console يخبرك كيف ظهر موقعك في نتائج Google قبل الزيارة: الاستعلامات والانطباعات والنقرات والترتيب. GA4 يخبرك ماذا فعل الزوار بعد وصولهم: من أين جاؤوا، وأي الصفحات زاروا، وأي الأحداث المهمة سجّلوا." },
  { question: "متى أرى أثر التحسينات؟", answer: "لا يوجد موعد مضمون. تحتاج Google إلى وقت لإعادة الزحف، وتتأخر بيانات Search Console أيامًا. راقب نفس الصفحات على مدى أسبوعين إلى أربعة أسابيع، وقارنها بالفترة السابقة نفسها، ولا تحكم من أيام قليلة." },
  { question: "كم تكلفة إعداد الربط؟", answer: "السعر ظاهر بعملتك في صفحة العرض، وهو دفعة واحدة للإعداد والتسليم. اشتراك Claude يُدفع مباشرة لشركة Anthropic وليس جزءًا من السعر." },
];

const tools = [
  ["كيف ظهر موقعي في نتائج Google؟", "Search Console", "الانطباعات والنقرات ونسبة النقر ومتوسط الترتيب لكل استعلام وصفحة"],
  ["من أين يأتي الزوار وماذا يفعلون؟", "GA4", "الجلسات حسب القناة وصفحة الدخول ومدة التفاعل"],
  ["هل تتحول الزيارات إلى طلبات؟", "GA4", "الأحداث المهمة: نقرات واتساب وإرسال النموذج والحجز"],
  ["ما الصفحة التي تستحق التحسين أولًا؟", "الاثنان معًا", "صفحة لها ظهور كثير ونقرات قليلة أو زيارات بلا أحداث مهمة"],
];

const decisions = [
  ["ظهور كثير ونسبة نقر منخفضة", "العنوان والوصف لا يطابقان ما يبحث عنه الناس", "أعد كتابة العنوان والوصف بصياغة الاستعلام نفسه"],
  ["ترتيب بين 8 و20", "الصفحة قريبة من الصفحة الأولى", "قوِّ العناوين الفرعية والإجابة المباشرة والروابط الداخلية"],
  ["نقرات كثيرة بلا استفسارات", "مشكلة في الرسالة أو الثقة أو التتبع", "راجع الصفحة وتأكد أن أحداث واتساب والنموذج تُسجَّل"],
  ["قناة تجلب زيارات بلا أحداث مهمة", "جمهور غير مناسب أو تتبع ناقص", "افحص الصفحة التي يصلون إليها قبل زيادة الإنفاق"],
];

const questions = [
  "ما الاستعلامات التي ظهرت كثيرًا في آخر 28 يومًا وحصلت على أقل من 1% نقرات؟",
  "أي الصفحات ترتيبها بين 8 و20 ولها أكثر من 30 ظهورًا؟",
  "من أي القنوات جاءت الجلسات في GA4، وأيها سجّلت أحداثًا مهمة؟",
  "أي صفحات الدخول فيها زيارات كثيرة ولا تسجّل نقرات واتساب أو إرسال نموذج؟",
  "قارن آخر 28 يومًا بالفترة السابقة لها: ما الذي تغيّر في الظهور والنقرات؟",
];

export default function AnalyzeSearchConsoleGa4Guide() {
  const url = `${siteUrl}${path}`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", "@id": `${url}#article`, headline: title, description, inLanguage: "ar", datePublished: "2026-12-16", dateModified: "2026-12-16", mainEntityOfPage: url, author: { "@id": organizationId }, publisher: { "@id": organizationId }, about: ["Google Search Console", "Google Analytics 4", "Claude Code", "تحليل بيانات التسويق"] },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl }, { "@type": "ListItem", position: 2, name: "أدلة النمو", item: `${siteUrl}/guides` }, { "@type": "ListItem", position: 3, name: title, item: url }] },
  ] };

  return <main className="guides-page">
    <Header /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <article>
      <header className="article-hero shell">
        <nav className="article-breadcrumbs" aria-label="مسار الصفحة"><Link href="/">الرئيسية</Link><span>/</span><Link href="/guides">أدلة النمو</Link><span>/</span><span>تحليل البيانات بالذكاء الاصطناعي</span></nav>
        <h1>{title}</h1>
        <p>لديك أرقام كثيرة في Search Console وGA4، لكن القرار ليس واضحًا: أي صفحة تحسّن أولًا؟ وأي قناة تستحق الإنفاق؟ هذا الدليل يشرح كيف يختصر الذكاء الاصطناعي الطريق من الأرقام إلى القرار، وأين تنتهي حدوده.</p>
        <div className="article-meta"><span>آخر تحديث: 16 ديسمبر 2026</span><span>وقت القراءة: 9 دقائق</span><span>التركيز: تحليلات + ذكاء اصطناعي</span></div>
      </header>
      <ArticleReader ar={true} />
      <div className="article-layout shell">
        <div className="article-body">
          <h2 id="short-answer">الإجابة المختصرة</h2>
          <div className="article-answer"><p><strong>يمكنك ربط Search Console وGA4 بأداة ذكاء اصطناعي مثل Claude Code بصلاحية قراءة فقط</strong>، ثم تسأل عن أداء موقعك بالعربي. تعطيك الأداة قائمة بالصفحات والاستعلامات التي تستحق التحسين أولًا. الأرقام قراءة وليست ضمانًا: تحقق منها، وقِس الأثر بعد أسبوعين على الأقل.</p></div>

          <h2 id="two-tools">ما الذي يجيب عنه كل تقرير؟</h2>
          <p>الخلط بين الأداتين يضيّع القرار. Search Console يصف ما قبل الزيارة، وGA4 يصف ما بعدها. لا يكفي أحدهما وحده.</p>
          <div className="article-table"><table><thead><tr><th>السؤال</th><th>الأداة</th><th>المؤشرات</th></tr></thead><tbody>{tools.map(([q, tool, metrics]) => <tr key={q}><td><strong>{q}</strong></td><td>{tool}</td><td>{metrics}</td></tr>)}</tbody></table></div>
          <p>لمعرفة ما تقيسه كل مؤشرات الأداء وكيف تختار منها، راجع دليل <Link className="article-link" href="/guides/marketing-kpis">مؤشرات الأداء في التسويق</Link>. وللتفاصيل الرسمية عن تقرير الأداء، راجع <a className="article-link" href="https://support.google.com/webmasters/answer/7576553" target="_blank" rel="noopener noreferrer">مساعدة Search Console</a>.</p>

          <h2 id="why-ai">لماذا يفيد الذكاء الاصطناعي هنا؟</h2>
          <p>المشكلة ليست غياب البيانات. المشكلة أن التقارير تعرض جداول طويلة، وصاحب العمل لا يملك وقتًا ليقارن الفترات ويفرز الاستعلامات ويربط الصفحة بالقناة. الذكاء الاصطناعي يقرأ الجداول ويجمعها ويرتبها حسب سؤالك. بدل أن تقضي ساعتين بين التقارير، تسأل سؤالًا واضحًا وتحصل على قائمة مبدئية خلال دقائق.</p>

          <h2 id="how-to-connect">كيف يتم الربط؟</h2>
          <ol>
            <li><strong>صلاحية قراءة:</strong> تمنح حساب العمل صلاحية قراءة على Search Console وGA4، دون كلمات مرور تُشارك.</li>
            <li><strong>موصل بيانات:</strong> أداة وسيطة (تُعرف بـ MCP) تتيح لـ Claude Code قراءة التقارير من حسابك.</li>
            <li><strong>أسئلة جاهزة:</strong> نجهّز لك ثلاثة تقارير أساسية عن البحث وصفحات الدخول والاستفسارات المسجّلة.</li>
            <li><strong>جلسة تسليم:</strong> تجرّب الأسئلة بنفسك وتتعلم كيف تتحقق من الإجابة.</li>
          </ol>
          <p>تفاصيل الباقات والسعر بعملتك في صفحة <Link className="article-link" href="/offers/claude-code-marketing">ربط Claude Code بـ GA4 وSearch Console</Link>.</p>

          <h2 id="questions">5 أسئلة تبدأ بها</h2>
          <ol>{questions.map((q) => <li key={q}>{q}</li>)}</ol>
          <p>اطلب في كل مرة عرض الأرقام الأصلية والفترة الزمنية بجانب الاستنتاج، حتى تتحقق بنفسك.</p>

          <h2 id="real-example">مثال حقيقي من موقع تجاري</h2>
          <p>هذه نتائج من Search Console وGA4 لموقع حقيقي نعمل عليه، للفترة من 14 نوفمبر إلى 12 ديسمبر 2026. الأرقام صغيرة، لذلك نقرأها كاتجاه لا كحقيقة نهائية.</p>
          <div className="article-table"><table><thead><tr><th>ما ظهر في البيانات</th><th>المؤشر</th><th>القرار</th></tr></thead><tbody>
            <tr><td><strong>مقال دليل واحد</strong></td><td>915 ظهورًا و8 نقرات (نسبة نقر 0.9%) بترتيب 7.8</td><td>إعادة كتابة العنوان والوصف ليطابقا استعلامات حقيقية مثل "اسم تجاري غير محجوز"</td></tr>
            <tr><td><strong>صفحة خدمة أتمتة</strong></td><td>أكثر صفحة نقرًا (13 نقرة) بترتيب 16.5</td><td>تقوية عنوان فرعي ووصف يحملان عبارة "أتمتة عملية الحجز والمتابعة"</td></tr>
            <tr><td><strong>زيارات من مساعدات الذكاء الاصطناعي</strong></td><td>24 جلسة في 28 يومًا بلا أحداث مهمة، نصفها على صفحة عرض واحدة</td><td>حماية تلك الصفحة ودعمها بدل تغييرها</td></tr>
          </tbody></table></div>
          <p>طبّقنا التعديلات على العناوين والأوصاف، وسنقارن نفس الصفحات بعد أسبوعين. لا ننسب أي تحسن لها قبل القياس، خصوصًا أن الموقع غيّر تصميمه بعد هذه الفترة، فسيتداخل الأثران.</p>

          <h2 id="decisions">كيف تحوّل الأرقام إلى قرار نمو؟</h2>
          <div className="article-table"><table><thead><tr><th>ما تراه</th><th>الاحتمال الأقرب</th><th>الخطوة الأولى</th></tr></thead><tbody>{decisions.map(([seen, cause, step]) => <tr key={seen}><td><strong>{seen}</strong></td><td>{cause}</td><td>{step}</td></tr>)}</tbody></table></div>
          <p>ابدأ بتغيير واحد أو اثنين، وسجّل التاريخ، حتى تعرف أيها أثّر. لفهم كيف تبني ظهورًا يمكن قياسه في Google وأنظمة الإجابة، راجع <Link className="article-link" href="/guides/seo-vs-aeo">SEO مقابل AEO</Link>.</p>

          <h2 id="limits">حدود لا تتجاهلها</h2>
          <ul>
            <li><strong>الارتباط ليس سببًا:</strong> انخفاض النقرات بعد تغيير لا يعني أن التغيير هو السبب.</li>
            <li><strong>العينات الصغيرة:</strong> نقرتان إضافيتان قد تغيّران النسبة. لا تقرر من 10 أو 20 ظهورًا.</li>
            <li><strong>تأخر البيانات:</strong> يسجّل Search Console الأرقام بعد أيام، ويُخفي بعض الاستعلامات النادرة حماية للخصوصية.</li>
            <li><strong>التتبع الناقص:</strong> غياب الأحداث لا يعني غياب الاستفسارات. قد يكون التتبع نفسه غير مكتمل.</li>
            <li><strong>أخطاء الأداة:</strong> قد يسيء الذكاء الاصطناعي قراءة رقم. تحقق قبل أي قرار مكلف.</li>
          </ul>
          <p>إذا كانت أحداث واتساب والنموذج غير مسجّلة أصلًا، فابدأ بمعالجة التتبع في <Link className="article-link" href="/services/analytics-conversion-tracking">خدمة التتبع وقياس التحويلات</Link>.</p>

          <h2 id="privacy">الخصوصية والأمان</h2>
          <p>الربط بصلاحية قراءة على حسابك، ويمكنك إلغاؤه في أي وقت. الأرقام التي تُقرأ تُرسل إلى خدمة Claude للتحليل، ولا نخزّنها في أنظمتنا. لا تُدخل أسماء عملاء أو بيانات شخصية في الأسئلة، وراجع <a className="article-link" href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">سياسة الخصوصية لدى Anthropic</a> قبل البدء.</p>

          <h2 id="diy-or-setup">تفعلها بنفسك أم تطلب الإعداد؟</h2>
          <p>إن كان لديك وقت وخبرة تقنية، يمكنك ربط الموصلات بنفسك. إن أردت نتيجة أسرع وصلاحيات مضبوطة وجلسة تسليم تعلّمك الأسئلة والتحقق، فالإعداد يوفّر عليك التجربة والخطأ. وإن أردت معرفة مشكلات موقعك أولًا قبل أي ربط، ابدأ بـ<Link className="article-link" href="/offers/seo-audit">فحص SEO وAEO</Link>.</p>
          <p><small>Claude وClaude Code علامتان تجاريتان لشركة Anthropic، وGoogle Analytics وSearch Console علامتان تجاريتان لشركة Google. ديوانك وكالة مستقلة وغير تابعة لأي منهما.</small></p>

          <section className="article-faq" id="faq"><h2>أسئلة شائعة</h2>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
          <ArticleShare lang="ar" title={title} path={path} /><section className="article-cta"><h2>تريد أن تسأل بياناتك وتحصل على قرار؟</h2><p>نربط Search Console وGA4 بصلاحية قراءة فقط، ونجهّز لك ثلاثة تقارير وجلسة تسليم و7 أيام دعم.</p><Link className="button primary" href="/offers/claude-code-marketing">قارن الباقات <span>←</span></Link></section>
        </div>
        <aside className="article-side" aria-label="محتويات الدليل"><b>في هذا الدليل</b><a href="#short-answer">الإجابة المختصرة</a><a href="#two-tools">ما يجيب عنه كل تقرير</a><a href="#why-ai">لماذا الذكاء الاصطناعي؟</a><a href="#how-to-connect">كيف يتم الربط</a><a href="#questions">5 أسئلة تبدأ بها</a><a href="#real-example">مثال حقيقي</a><a href="#decisions">من الأرقام إلى القرار</a><a href="#limits">الحدود</a><a href="#privacy">الخصوصية</a><a href="#diy-or-setup">بنفسك أم إعداد؟</a><a href="#faq">الأسئلة الشائعة</a><Link className="button primary" href="/offers/claude-code-marketing">قارن الباقات</Link></aside>
      </div>
    </article><Footer />
  </main>;
}
