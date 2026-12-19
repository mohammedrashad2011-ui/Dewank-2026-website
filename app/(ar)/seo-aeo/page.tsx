import Decision from "@/app/components/sculpted/decision";
import { serviceGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import { SearchSample } from "@/app/components/sculpted/web-tools";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../components/site-shell";
import { createMetadata, organizationId, siteUrl, servedMarkets } from "../../lib/seo";
import { SeoAuditOfferPrice } from "../offers/seo-audit/localized-seo-audit-offer";
import "./seo-aeo-page.css";
import "./seo-cluster.css";

export const metadata: Metadata = createMetadata({
  title: "شركة سيو وAEO في السعودية: تحسين البحث والإجابة | ديوانك",
  description: "شركة سيو في السعودية: خدمات SEO وتحسين محركات الإجابة (AEO) لتحسين الظهور في Google وإجابات الذكاء الاصطناعي، عبر المحتوى وSchema والربط الداخلي والقياس.",
  path: "/seo-aeo",
  keywords: ["شركة سيو", "شركة سيو في السعودية", "خدمات سيو", "خدمات SEO", "تحسين SEO في السعودية", "تحسين محركات البحث", "AEO", "تحسين محركات الإجابة", "خدمات AEO في السعودية", "GEO", "الظهور في إجابات الذكاء الاصطناعي", "تحسين الظهور في جوجل", "Technical SEO", "شركة SEO في السعودية", "Schema Markup"],
});

const services = [
  ["Technical SEO", "مراجعة الفهرسة والزحف والسرعة والروابط والهيكل التقني الذي تعتمد عليه محركات البحث."],
  ["Search Intent", "ربط كل صفحة بما يبحث عنه المستخدم فعلًا بدل استهداف كلمات لا تخدم قرارًا واضحًا."],
  ["On-page SEO", "تحسين العناوين والمحتوى والروابط والوسائط بما يرفع الوضوح والملاءمة والتحويل."],
  ["Content Architecture", "بناء خريطة موضوعات وصفحات تمنح الموقع عمقًا وسلطة بدل نشر مقالات متفرقة."],
  ["Schema & Entities", "تعريف الخدمات والمنظمة والأسئلة والكيانات بطريقة تساعد أنظمة البحث والإجابة على الفهم."],
  ["AEO Formatting", "صياغة المحتوى ليقدم إجابات مباشرة، منظمة، قابلة للاقتباس، ومدعومة بسياق موثوق."],
];

const process = [
  ["01", "تدقيق", "نفحص البنية التقنية والمحتوى والفهرسة والسرعة والفرص المهدرة."],
  ["02", "خريطة", "نحدد الكلمات والنيات والصفحات الحالية والجديدة وفق الأولوية التجارية."],
  ["03", "إصلاح", "نعالج المشكلات التقنية والعناوين والروابط والصفحات الأضعف."],
  ["04", "توسّع", "نبني محتوى وصفحات تدعم السلطة الموضوعية والأسئلة التي يطرحها السوق."],
  ["05", "تهيئة AEO", "نضيف البنية الدلالية وSchema وإجابات واضحة تسهّل الفهم والاستخدام."],
  ["06", "قياس", "نراجع Search Console وGA4 والتحويلات ونرتب الخطوات التالية حسب الأثر."],
];

const deliverables = ["تقرير SEO Audit مرتب حسب الأولوية والأثر.", "Keyword Map تربط الكلمات بالصفحات والنية.", "خطة محتوى وصفحات جديدة قابلة للتنفيذ.", "قائمة إصلاحات Technical SEO واضحة.", "تحسينات On-page للصفحات الأساسية.", "Schema Plan وتهيئة الأسئلة والكيانات.", "خريطة ربط داخلي تدعم الصفحات المهمة.", "تقارير Search Console وGA4 مع قرارات عملية."];
const fitFor = ["شركة موقعها لا يظهر رغم وجود خدمة قوية.", "موقع يحصل على زيارات لكن الاستفسارات ضعيفة.", "نشاط يريد تقليل الاعتماد على الإعلانات على المدى الطويل.", "شركة تستهدف السعودية أو الخليج وتحتاج بنية محلية أو موضوعية أقوى.", "موقع لديه محتوى كثير لكن بدون استراتيجية أو ربط واضح.", "علامة تريد الاستعداد لمحركات البحث وأنظمة الإجابة المدعومة بالذكاء الاصطناعي."];
const faqs = [
  { question: "ما هو AEO أو تحسين محركات الإجابة؟", answer: "AEO (Answer Engine Optimization) هو تنظيم صفحات موقعك لتجيب عن أسئلة محددة بشكل مباشر، بحيث تستطيع محركات البحث ومساعدات الذكاء الاصطناعي فهم الإجابة واستخراجها: كتل إجابة قصيرة، عناوين تطابق الأسئلة الفعلية، قسم أسئلة شائعة، وبيانات منظمة Schema. هو امتداد لـ SEO وليس بديلًا عنه." },
  { question: "ما الفرق بين SEO وGEO وAEO؟", answer: "SEO يحسّن ظهور صفحاتك في نتائج البحث. AEO يجعل الإجابة داخل الصفحة واضحة وقابلة للاستخراج. أما GEO (Generative Engine Optimization) فيركّز على أن تفهم أنظمة الذكاء الاصطناعي التوليدية مثل ChatGPT وGemini علامتك ومحتواك وتثق به. الثلاثة تشترك في الأساس نفسه: صفحات واضحة وموثوقة ومنظمة." },
  { question: "كيف أظهر في إجابات ChatGPT والذكاء الاصطناعي؟", answer: "لا توجد طريقة تضمن الظهور. ما يمكن تحسينه: محتوى يجيب مباشرة عن أسئلة عملائك، معلومات واضحة عن نشاطك وسوقك، بيانات منظمة، وجود الصفحات في الفهرسة، وإشارات موثوقة خارج موقعك. نقيس بعد ذلك ما يصل إلى موقعك من هذه المساعدات في GA4." },
  { question: "هل تقدمون خدمات AEO في السعودية؟", answer: "نعم. ديوانك في الرياض ونعمل مع شركات في السعودية والخليج بالعربية والإنجليزية. نبني صفحات وإجابات عربية تناسب السوق المحلي وليست ترجمة حرفية، ونبدأ بتشخيص ما يظهر لك الآن قبل اقتراح التنفيذ." },
  { question: "متى تظهر نتائج SEO؟", answer: "تختلف المدة حسب قوة الموقع والمنافسة والمشكلات الحالية. بعض الإصلاحات تظهر إشاراتها مبكرًا، بينما النمو المستقر يحتاج تنفيذًا وتراكمًا وقياسًا مستمرًا." },
  { question: "هل AEO يضمن الظهور في إجابات الذكاء الاصطناعي؟", answer: "لا توجد جهة تستطيع ضمان الاقتباس أو الظهور، لكن يمكن تحسين وضوح المحتوى وبنيته وموثوقيته والبيانات المنظمة لرفع فرص فهمه واستخدامه." },
  { question: "هل نحتاج محتوى جديدًا؟", answer: "ليس دائمًا. نبدأ بتحسين الصفحات الحالية، ثم نحدد الفجوات التي تستحق صفحات أو محتوى جديدًا وفق الطلب والنية التجارية." },
  { question: "هل تشمل الخدمة الإصلاحات التقنية؟", answer: "يمكن أن تشمل التنفيذ أو تسليم قائمة تفصيلية لفريق التطوير، حسب التقنية الحالية ونطاق المشروع." },
  { question: "هل تعملون على موقع قائم؟", answer: "نعم. نراجع الوضع الحالي أولًا ثم نقرر ما يمكن تحسينه تدريجيًا وما يحتاج إعادة بناء أو إعادة هيكلة." },
  { question: "هل أبدأ بـ SEO أم بإعلانات Google؟", answer: "يعتمد على مرحلتك. إعلانات Google تساعدك على اختبار الطلب والعرض بسرعة أكبر لكنها تحتاج ميزانية مستمرة، بينما SEO يبني ظهورًا تراكميًا يحتاج وقتًا وتنفيذًا. وفي الحالتين تحتاج الصفحات إلى أساس تقني ورسالة واضحة، وليس هناك اختيار واحد صحيح للجميع." },
  { question: "ما الذي أحتاجه لأبدأ؟", answer: "رابط الموقع ونوع النشاط والسوق المستهدف والخدمة الأهم التي تريد أن تظهر. وقد نطلب لاحقًا وصولًا إلى Search Console وGA4 لتشخيص أدق، ونوضح ذلك قبل استخدامه." },
  { question: "ما الفرق بين التدقيق وخدمة SEO الشهرية؟", answer: "التدقيق يشخّص ويحدد الأولويات، بينما الخدمة المستمرة تشمل التنفيذ والمحتوى والقياس والتحسين على مراحل." },
];

const expectations = ["لا نعد بترتيب محدد في Google ولا باقتباس من ChatGPT أو نتائج الذكاء الاصطناعي.", "لا توجد مدة ثابتة للنتائج؛ تتغير حسب قوة الموقع والمنافسة وما يمكن تنفيذه.", "التدقيق يشخّص ويحدد الأولويات، أما التنفيذ المستمر فقرار منفصل بعد معرفة ما يحتاجه الموقع.", "نقيس الظهور والنقرات والصفحات التي تولد استفسارات، لا الزيارات وحدها."];

const seoGuides = [
  { href: "/guides/seo-vs-aeo", title: "ما الفرق بين SEO وAEO؟", text: "افهم كيف يتكامل الظهور في Google مع وضوح المحتوى لمحركات الإجابة والذكاء الاصطناعي." },
  { href: "/guides/why-website-does-not-generate-leads", title: "موقعك يظهر لكن لا يجلب عملاء؟", text: "إذا كانت المشكلة بعد الزيارة، شخّص الرسالة والثقة والـCTA والقياس قبل زيادة الزيارات." },
  { href: "/paid-ads", title: "تحتاج طلبًا أسرع؟ قارن SEO مع الإعلانات", text: "SEO يبني ظهورًا تراكميًا، بينما إعلانات Google تختبر الطلب بسرعة أكبر لكن بميزانية مدفوعة. راجع خدمة Google Ads لتحديد ما يناسب مرحلتك." },
];

export default function SeoAeoPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": `${siteUrl}/seo-aeo#service`, name: "شركة سيو وخدمات SEO وAEO في السعودية", alternateName: "SEO and Answer Engine Optimization Services", description: "خدمات سيو وSEO وAEO لتحسين ظهور المواقع في محركات البحث وأنظمة الإجابة عبر التحسين التقني والمحتوى والبيانات المنظمة.", serviceType: ["SEO", "AEO", "Technical SEO", "Content SEO", "Schema Markup"], provider: { "@id": organizationId }, areaServed: servedMarkets, url: `${siteUrl}/seo-aeo` },
      { "@type": "FAQPage", "@id": `${siteUrl}/seo-aeo#faq`, mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl }, { "@type": "ListItem", position: 2, name: "الخدمات", item: `${siteUrl}/services` }, { "@type": "ListItem", position: 3, name: "SEO وAEO", item: `${siteUrl}/seo-aeo` }] },
    ],
  };

  const panel = (
      <div className="sa-search-board" aria-label="تصور لظهور الموقع في البحث والإجابات"><div className="sa-board-top"><span>SEARCH VISIBILITY</span><b>LIVE MAP</b></div><div className="sa-query">كيف أختار شركة SEO في السعودية؟</div><div className="sa-answer"><small>ANSWER SIGNAL</small><strong>صفحة واضحة + خبرة + Schema + سياق موثوق</strong><p>ليست كثافة الكلمات هي الهدف؛ بل سهولة الفهم والاختيار.</p></div><div className="sa-signals"><div><small>INDEXING</small><b>Healthy</b></div><div><small>TOPICS</small><b>Connected</b></div><div><small>ANSWERS</small><b>Structured</b></div></div></div>
  );
  return (
    <main data-web-service={sharedFrameEnabled ? "search" : undefined} className="sa-page">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="sa-hero shell"><div className="sa-hero-copy"><div className="sa-kicker"><span>SEO</span><span>AEO</span><span>SEARCH SYSTEMS</span></div><h1>لا نطارد ترتيبًا فقط<br/><em>نبني حضورًا يُفهم ويُختار</em></h1><p>كديوانك، شركة سيو في السعودية، نحسّن موقعك ليظهر في Google ويصبح أوضح لمحركات الإجابة والذكاء الاصطناعي، عبر Technical SEO ومحتوى منظم وSchema وربط داخلي وقياس يربط الظهور بالتحويل.</p><div className="sa-actions"><Link className="button primary" href="/contact">اطلب مراجعة موقعك <span>←</span></Link><a href="#process">استعرض المنهج</a></div></div>{sharedFrameEnabled ? <SearchSample ar={true}>{panel}</SearchSample> : panel}
      </section>
      {sharedFrameEnabled && <Decision ar={true} data={serviceGuide("seo-aeo", true)} />}
      <section className="sa-truth"><div className="shell sa-truth-grid"><div><span className="sa-label">المشهد الجديد</span><h2>SEO يجلب الزيارة<br/><em>AEO يساعد على أن تكون الإجابة</em></h2></div><div><p>الظهور لم يعد محصورًا في قائمة روابط. المستخدم قد يحصل على إجابة مباشرة قبل أن يزور أي موقع.</p><p>لذلك نبني صفحات مفهومة للبشر والأنظمة معًا، ونربطها بعلامة موثوقة وتجربة تقود إلى إجراء واضح.</p><p><strong>باختصار:</strong> SEO (تحسين محركات البحث) يساعد موقعك على الظهور في نتائج Google، وAEO (Answer Engine Optimization) ينظم المحتوى ليقدم إجابات مباشرة يسهل فهمها واستخدامها. لا يستطيع أي مزود خدمة ضمان ترتيب محدد أو اقتباس من أنظمة الذكاء الاصطناعي.</p></div></div></section>
      <section className="sa-fit" id="aeo" aria-labelledby="sa-aeo-title"><div className="shell sa-fit-grid"><div><span className="sa-label">AEO · GEO</span><h2 id="sa-aeo-title">ما هو AEO؟<br/><em>تحسين محركات الإجابة</em></h2></div><div><p><strong>AEO هو تنظيم صفحاتك لتجيب مباشرة عن الأسئلة التي يطرحها عملاؤك، بحيث تفهمها محركات البحث ومساعدات الذكاء الاصطناعي وتستطيع استخراج الإجابة منها.</strong> لا نقدمه بديلًا عن SEO، بل طبقة فوقه.</p><p><span>01</span>إجابة قصيرة في أول الصفحة تجيب عن السؤال الرئيسي.</p><p><span>02</span>عناوين وأقسام تطابق الأسئلة التي يكتبها الناس فعلًا.</p><p><span>03</span>أسئلة شائعة وبيانات منظمة Schema تعرّف النشاط والخدمة والأسئلة.</p><p><span>04</span>معلومات واضحة عن الشركة والسوق المخدوم لتسهيل الثقة بها.</p><p>للمقارنة بين المفهومين اقرأ <Link href="/guides/seo-vs-aeo">الفرق بين SEO وAEO</Link>.</p></div></div></section>
      <section className="sa-services shell"><div className="sa-section-head"><div><span className="sa-label">نطاق التحسين</span><h2>من التقنية إلى المحتوى<br/><em>من الفهم إلى التحويل</em></h2></div><p>النتيجة لا تأتي من تعديل عنوان واحد، بل من منظومة صفحات وموضوعات وإشارات تعمل معًا.</p></div><div className="sa-service-grid">{services.map((item, index) => <article key={item[0]}><span>0{index + 1}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}</div></section>
      <section id="process" className="sa-process"><div className="shell"><div className="sa-section-head"><div><span className="sa-label">رحلة العمل</span><h2>نرتب الأولويات<br/><em>ثم ننفذ ما يصنع الأثر</em></h2></div><p>لا نوزع الجهد بالتساوي؛ نبدأ بما يمنع الظهور أو يضعف الصفحات التجارية الأساسية.</p></div><div className="sa-process-list">{process.map((item) => <article key={item[0]}><span>{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p></article>)}</div></div></section>
      <section className="sa-measure"><div className="shell sa-measure-grid"><div><span className="sa-label">القياس الحقيقي</span><h2>الزيارات وحدها لا تكفي<br/><em>نقيس الظهور الذي يخدم النمو</em></h2></div><div className="sa-measure-list">{["نمو الظهور والكلمات ذات القيمة", "النقرات والزيارات المؤهلة", "الصفحات التي تولد استفسارات", "تحسن الفهرسة والنتائج الغنية", "التحويل من البحث العضوي", "وضوح المحتوى لمحركات الإجابة"].map((item, index) => <p key={item}><span>0{index + 1}</span>{item}</p>)}</div></div></section>
      <section className="sa-deliverables shell"><div className="sa-section-head"><div><span className="sa-label">ما تستلمه</span><h2>خطة قابلة للتنفيذ<br/><em>لا تقرير يُنسى</em></h2></div><p>كل مخرج مرتبط بأولوية ومسؤولية وخطوة تالية واضحة.</p></div><div className="sa-deliverables-list">{deliverables.map((item, index) => <div key={item}><b>0{index + 1}</b><p>{item}</p></div>)}</div></section>
      <section className="sa-fit"><div className="shell sa-fit-grid"><div><span className="sa-label">مناسبة لمن؟</span><h2>عندما يكون لديك موقع<br/><em>لكن البحث لا يعمل لصالحك</em></h2></div><div>{fitFor.map((item, index) => <p key={item}><span>0{index + 1}</span>{item}</p>)}</div></div></section>

      <section className="sa-fit" aria-labelledby="sa-expect-title"><div className="shell sa-fit-grid"><div><span className="sa-label">قبل أن تبدأ</span><h2 id="sa-expect-title">ماذا تتوقع؟<br/><em>وماذا لا نعدك به</em></h2></div><div>{expectations.map((item, index) => <p key={item}><span>0{index + 1}</span>{item}</p>)}</div></div></section>

      <section className="sa-cluster shell" aria-labelledby="sa-cluster-title"><div className="sa-cluster-head"><div><span className="sa-label">قبل القرار</span><h2 id="sa-cluster-title">شخّص الظهور أولًا.<em>ثم اختر مستوى التنفيذ</em></h2></div><p>دليلان يوضحان الفرق بين SEO وAEO ومتى تكون المشكلة في الظهور أو التحويل، وخدمة الإعلانات إذا كنت تحتاج طلبًا أسرع، ثم عرض تدقيق لمن يريد نقطة بداية محددة.</p></div><div className="sa-guide-grid">{seoGuides.map((guide,index)=><Link className="sa-guide-card" href={guide.href} key={guide.href}><div className="sa-guide-top"><span>{guide.href.startsWith("/guides/") ? `دليل 0${index+1}` : "خدمة ذات صلة"}</span><span className="sa-guide-arrow" aria-hidden="true">↗</span></div><h3>{guide.title}</h3><p>{guide.text}</p></Link>)}</div><Link className="sa-audit-card" href="/offers/seo-audit"><small>لبداية تشخيصية محددة</small><strong>SEO + AEO Audit</strong><p>فحص للفهرسة والسرعة والمحتوى والكلمات والتحويل مع تقرير وخطة تحسين مرتبة.</p><span className="sa-audit-price"><SeoAuditOfferPrice/><span className="sa-audit-link">شاهد العرض ↗</span></span></Link></section>

      <section className="sa-faq shell"><div className="sa-section-head"><div><span className="sa-label">الأسئلة الشائعة</span><h2>قبل أن تبدأ<br/><em>هذه أهم الإجابات</em></h2></div><p>نحدد النطاق بعد مراجعة الموقع والسوق والهدف، وليس وفق باقة عامة فقط.</p></div><div className="sa-faq-grid">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}</div></section>
      <section className="sa-final shell"><div><span className="sa-label">الخطوة التالية</span><h2>أرسل رابط موقعك<br/><em>لنحدد أين تضيع فرصة الظهور</em></h2></div><div><p>أرسل نوع النشاط والسوق المستهدف، وسنبدأ بمراجعة المشكلات والفرص الأعلى تأثيرًا.</p><Link className="button primary" href="/contact">ابدأ مراجعة موقعك <span>←</span></Link></div></section>
      <Footer />
    </main>
  );
}
