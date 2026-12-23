import { SiteLinkForm } from "../../components/site-link-form";
import { WebsiteCompare } from "../../components/website-compare/website-compare";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../components/site-shell";
import { whatsappUrl } from "../../lib/whatsapp";
import { createMetadata, organizationId, siteUrl, servedMarkets } from "../../lib/seo";
import { LandingOfferPrice } from "../offers/landing-page-package/localized-landing-offer";
import { SmallWebsitePrice } from "../offers/small-business-website/localized-small-website";
import "../offers/offer-studio.css";
import "./website-design.css";

export const metadata: Metadata = createMetadata({
  title: "شركة تصميم مواقع في السعودية | تصميم مواقع للشركات | ديوانك",
  description:
    "شركة تصميم مواقع في السعودية: تصميم وتطوير مواقع الشركات وصفحات الهبوط مع UX وSEO وCRO والتتبع، لتحويل الزيارات إلى استفسارات وفرص بيع.",
  path: "/website-design",
  keywords: [
    "شركة تصميم مواقع",
    "شركة تصميم مواقع في السعودية",
    "أفضل شركة تصميم مواقع",
    "شركات تصميم مواقع الكترونية",
    "تصميم مواقع في السعودية",
    "تطوير مواقع للشركات",
    "تصميم صفحات هبوط",
    "تحسين تحويل المواقع",
    "تصميم موقع شركة",
    "تصميم موقع احترافي",
    "SEO للمواقع",
    "CRO للمواقع",
  ],
  socialImagePath: "/website-design-social-preview.png",
});

const paths = [
  {
    id: "landing-pages",
    title: "صفحة هبوط",
    fits: "تعلن عن خدمة أو عرض واحد وتريد من الزائر إجراءً واحدًا.",
    scope: "صفحة واحدة بهدف تحويل واحد.",
    time: "عادة 7 إلى 10 أيام عمل بعد اعتماد المعلومات.",
    domain: "ضمن الباقة الكاملة فقط، لمدة عام.",
    href: "/offers/landing-page-package",
    cta: "شاهد باقة صفحة الهبوط",
  },
  {
    id: "company-website",
    title: "موقع شركة",
    fits: "تحتاج حضورًا احترافيًا وصفحات خدمات واضحة تربط البحث والإعلانات بالتواصل.",
    scope: "حتى 5 صفحات أساسية.",
    time: "غالبًا 7 إلى 12 يوم عمل بعد استلام المحتوى.",
    domain: "خارج الباقة الأساسية إلا باتفاق منفصل.",
    href: "/offers/small-business-website",
    cta: "جرّب شكل موقعك باسم نشاطك",
  },
  {
    id: "custom-project",
    title: "مشروع مخصص",
    fits: "تحتاج صفحات أكثر أو متجرًا أو حجزًا أو CRM أو أتمتة وتكاملات.",
    scope: "الصفحات والوظائف تُحدَّد في نطاق مكتوب قبل التسعير.",
    time: "حسب النطاق.",
    domain: "يُحدَّد في عرض النطاق.",
    href: whatsappUrl("مرحبًا ديوانك، أحتاج تصميم أو تطوير موقع مخصص يتضمن خصائص إضافية. نشاطي هو: "),
    cta: "ناقش مشروعك المخصص على واتساب",
  },
];

const includes = [
  ["استراتيجية وUX", "دور الموقع والجمهور والصفحات، مع خريطة موقع وWireframes قبل التصميم."],
  ["تصميم الواجهات UI", "واجهات متجاوبة متسقة مع هويتك وتعكس مستوى خدمتك."],
  ["محتوى ورسائل", "عناوين ونصوص تُبنى مع التصميم حسب النطاق، لأن كليهما يؤثر في القرار."],
  ["تطوير سريع ومتجاوب", "صفحات ومكونات ونماذج تعمل بكفاءة على الجوال والكمبيوتر."],
  ["SEO وAEO تقني", "عناوين ووصف وسكيما وخريطة موقع تفهمها محركات البحث وأنظمة الإجابة."],
  ["CRO وتحسين التحويل", "رسالة وثقة وزر ونموذج تقلل التردد وترفع الاستفسارات."],
  ["التتبع والربط", "GA4 وMeta Pixel، وربط النماذج وواتساب أو CRM حسب المشروع."],
  ["الاختبار والتسليم", "فحص السرعة والروابط والنماذج قبل الإطلاق، وتدريب مختصر عند الحاجة."],
];

const process = [
  ["نكتشف", "نفهم النشاط والجمهور والعرض والمنافسين ودور الموقع في رحلة البيع."],
  ["نخطط", "نحدد الصفحات والبنية والمسارات والمحتوى المطلوب لكل مرحلة."],
  ["نصمم", "نبني الاتجاه البصري والواجهات مع مراجعات واضحة قبل التطوير."],
  ["نطوّر", "نحوّل التصميم إلى موقع سريع ومتجاوب ونربط النماذج والأنظمة."],
  ["نختبر ونطلق", "نراجع الأداء والبحث والتتبع وتجربة الجوال ثم نطلق بثقة."],
];

const fitFor = [
  "موقعك القديم لا يعكس مستوى خدمتك أو علامتك.",
  "تعتمد على السوشيال ميديا وتحتاج أصلًا رقميًا تملك بياناته.",
  "تدفع على الإعلانات لكن صفحة الوصول لا تحوّل الزيارات إلى طلبات.",
  "تطلق علامة جديدة وتحتاج موقعًا احترافيًا قبل التوسع.",
  "تحتاج ربط الموقع بواتساب أو CRM أو أنظمة الحجز والمتابعة.",
];

const faqs = [
  { question: "هل أحتاج صفحة هبوط أم موقعًا كاملًا؟", answer: "صفحة الهبوط تناسب إعلانًا أو خدمة أو عرضًا واحدًا بإجراء واحد. أما موقع الشركة فيناسب من يحتاج شرح عدة خدمات وبناء الثقة والظهور في البحث عبر عدة صفحات. وإذا كانت احتياجاتك أكبر، كالمتجر أو الحجز أو التكاملات، فتحتاج مشروعًا مخصصًا يُحدَّد نطاقه قبل التسعير." },
  { question: "كم يستغرق تصميم وتطوير الموقع؟", answer: "في باقاتنا الجاهزة يكون التسليم عادة خلال 7–10 أيام عمل لصفحة الهبوط، وغالبًا 7–12 يوم عمل للموقع الصغير، بعد استلام المعلومات والمحتوى واعتماد الاتجاه. أما المشاريع الأكبر أو متعددة الأنظمة فتعتمد المدة على عدد الصفحات والتكاملات وجاهزية المحتوى، وتحتاج خطة مراحل." },
  { question: "هل يشمل السعر الدومين والاستضافة؟", answer: "ليس في الباقات الأساسية. باقة صفحة الهبوط الأساسية لا تشملهما، وتشملهما الباقة الكاملة لمدة عام. والموقع الصغير لا يشملهما إلا باتفاق منفصل. وفي المشاريع المخصصة يُحدَّد ذلك في عرض النطاق." },
  { question: "من يملك الدومين بعد التسليم؟", answer: "في باقة صفحة الهبوط يُسجَّل الدومين باسم العميل وبريده الإلكتروني، ونسلّم بيانات الدخول وتعليمات التجديد. وفي بقية المشاريع تُحدَّد الملكية والحسابات بوضوح في الاتفاق قبل البدء." },
  { question: "هل تشمل الخدمة كتابة محتوى الموقع؟", answer: "يمكن أن تشمل كتابة الرسائل والعناوين والمحتوى الكامل حسب النطاق. نفضل بناء المحتوى والتصميم معًا لأن بنية الصفحة والرسالة تؤثران مباشرة في التحويل." },
  { question: "هل سيكون الموقع مناسبًا للجوال؟", answer: "نعم. نصمم ونختبر الصفحات لتعمل على الجوال والتابلت والكمبيوتر، مع إعطاء أولوية لسهولة القراءة وسرعة الوصول إلى الإجراء الأساسي." },
  { question: "هل يشمل الموقع SEO؟", answer: "يشمل الأساس التقني للصفحات مثل العناوين والوصف والروابط الأساسية (Canonical) والسكيما وخريطة الموقع. أما المنافسة على كلمات واسعة فتحتاج استراتيجية محتوى وروابط وتحسينًا مستمرًا." },
  { question: "هل يمكن تطوير موقعي الحالي بدل بنائه من جديد؟", answer: "نعم بعد تقييم البنية والأداء والتقنية الحالية. أحيانًا يكون التطوير التدريجي أفضل، وأحيانًا تكون إعادة البناء أقل تكلفة وأكثر أمانًا على المدى الطويل." },
  { question: "هل تربطون الموقع بواتساب أو CRM؟", answer: "نعم. يمكن ربط النماذج وواتساب والحجز وCRM وأدوات التحليل والأتمتة حسب رحلة العميل والأنظمة المستخدمة في النشاط." },
];

const websiteGuides = [
  { href: "/guides/website-design-cost-saudi-arabia", title: "كم تكلفة تصميم موقع إلكتروني في السعودية؟", text: "افهم ما الذي يغيّر السعر وكيف تقارن نطاق التنفيذ قبل طلب عرض." },
  { href: "/guides/why-website-does-not-generate-leads", title: "لماذا موقعك لا يجلب عملاء؟", text: "شخّص الرسالة والثقة والجوال والـCTA والقياس قبل إعادة البناء." },
];

export default function WebsiteDesignPage() {
  const whatsappHref = whatsappUrl("مرحبًا ديوانك، أريد مناقشة تصميم أو تطوير موقع. النشاط هو: ");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${siteUrl}/website-design#service`,
        name: "شركة تصميم مواقع وخدمات تطوير المواقع في السعودية",
        alternateName: "Website Design and Development Services",
        description: "تصميم وتطوير مواقع الشركات وصفحات الهبوط وتجارب رقمية سريعة ومتجاوبة في السعودية والخليج، مع SEO وCRO وقياس التحويل.",
        serviceType: ["Website Design", "Web Development", "UX Design", "UI Design", "Landing Page Design", "Conversion Rate Optimization", "Technical SEO"],
        provider: { "@id": organizationId },
        areaServed: servedMarkets,
        url: `${siteUrl}/website-design`,
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/website-design#faq`,
        mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "الخدمات", item: `${siteUrl}/services` },
          { "@type": "ListItem", position: 3, name: "تصميم وتطوير المواقع", item: `${siteUrl}/website-design` },
        ],
      },
    ],
  };

  return (
    <main className="web-design-page">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="st-hero wdx-hero" aria-labelledby="wdx-title">
        <div className="st-head">
          <div>
            <h1 id="wdx-title">تصميم مواقع للشركات<br/><em>موقع يساعد عميلك على اتخاذ خطوة</em></h1>
            <p className="st-price-line">ديوانك شركة تصميم مواقع في السعودية. نصمم ونطوّر مواقع الشركات وصفحات الهبوط بمحتوى واضح وUX متجاوب وأساس SEO ومسار مباشر للتواصل أو الحجز أو الشراء.</p>
          </div>
          <SiteLinkForm locale="ar" href={whatsappHref} />
        </div>
        <WebsiteCompare locale="ar" />
      </section>

      <section className="shell wdx-paths" id="choose-path" aria-labelledby="wdx-paths-title">
        <div className="st-facing">
          <h2 id="wdx-paths-title">أي موقع يناسبك؟</h2>
          <p>قارن النطاق والمدة وما يشمله كل خيار، وابدأ بأصغر نطاق يخدم هدفك.</p>
        </div>
        <div className="wdx-path-grid">
          {paths.map((path) => (
            <article key={path.id} id={path.id}>
              <h3>{path.title}</h3>
              <div className="wdx-price">{path.id === "landing-pages" ? <><small>من</small><LandingOfferPrice kind="base" /></> : path.id === "company-website" ? <><small>من</small><SmallWebsitePrice /></> : <strong>السعر حسب النطاق</strong>}</div>
              <dl>
                <div><dt>يناسبك إذا كنت</dt><dd>{path.fits}</dd></div>
                <div><dt>النطاق</dt><dd>{path.scope}</dd></div>
                <div><dt>المدة</dt><dd>{path.time}</dd></div>
                <div><dt>الدومين والاستضافة</dt><dd>{path.domain}</dd></div>
              </dl>
              {path.href.startsWith("https://wa.me/") ? <a href={path.href} target="_blank" rel="noopener noreferrer">{path.cta} <span aria-hidden="true">←</span></a> : <Link href={path.href}>{path.cta} <span aria-hidden="true">←</span></Link>}
            </article>
          ))}
        </div>
      </section>

      <section className="shell wdx-includes" id="foundations" aria-labelledby="wdx-includes-title">
        <div className="st-facing">
          <h2 id="wdx-includes-title">ما الذي يدخل في تصميم موقعك؟</h2>
          <p>SEO والسرعة والتحويل والتتبع جزء من البناء من أول يوم، وليست إضافات بعد التسليم.</p>
        </div>
        <dl>{includes.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        <p className="wdx-more"><Link href="/offers/online-store">إنشاء متجر إلكتروني</Link><Link href="/seo-aeo">خدمة SEO وAEO</Link><Link href="/paid-ads">إدارة الإعلانات</Link><Link href="/work">أعمال ديوانك</Link></p>
      </section>

      <section className="wdx-fit" aria-labelledby="wdx-fit-title">
        <div className="shell">
          <h2 id="wdx-fit-title">متى تحتاج موقعًا جديدًا؟</h2>
          <ul>{fitFor.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="st-process wdx-process" id="process" aria-labelledby="wdx-process-title">
        <div className="st-facing">
          <h2 id="wdx-process-title">من الهدف التجاري إلى موقع يعمل</h2>
          <p>نبدأ بدور الموقع والرسالة والمسار، ثم نبني التصميم والتقنية حولها.</p>
        </div>
        <ol>{process.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="shell wdx-guides" aria-labelledby="wdx-guides-title">
        <h2 id="wdx-guides-title">اقرأ قبل أن تقرر</h2>
        <div>{websiteGuides.map((guide) => <Link href={guide.href} key={guide.href}><h3>{guide.title}</h3><p>{guide.text}</p></Link>)}</div>
      </section>

      <section className="shell wdx-faq" aria-labelledby="wdx-faq-title">
        <h2 id="wdx-faq-title">أسئلة شائعة قبل أن نبدأ</h2>
        <div>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <section className="shell wdx-final">
        <h2>أرسل رابط موقعك الحالي، أو اشرح لنا المشروع</h2>
        <div>
          <p>نحدد هل الأنسب صفحة هبوط، أو موقع شركة، أو تطوير موقعك الحالي، أو مشروع مخصص، قبل أن تبدأ في تكلفة أكبر من المطلوب.</p>
          <a className="button primary" href={whatsappHref} target="_blank" rel="noopener noreferrer">ناقش موقعك على واتساب <span aria-hidden="true">←</span></a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
