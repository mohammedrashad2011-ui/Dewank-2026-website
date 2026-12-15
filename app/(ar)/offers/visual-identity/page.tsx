import { offerGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import SalesTools from "@/app/components/sculpted/sales-tools";
import { PromotionalPrice, PromotionalDeadline } from "@/app/(ar)/offers/promotional-price";
import { resolveCurrentOfferPrice } from "@/app/(ar)/offers/offer-pricing";
import "@/app/components/crm-contact-preview.css";
import { crmVisible } from "@/app/lib/crm/capture-mode";
import { CrmOfferActions } from "@/app/components/crm-offer-actions";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../../components/site-shell";
import { createMetadata, organizationId, siteUrl, servedMarkets } from "../../../lib/seo";
import { MiniIdentitySticky, MiniIdentityWhatsApp } from "./localized-mini-identity";
import { IdentityReel } from "./identity-reel";
import { IdentityCaseFile, IdentityProblems, IdentitySectors, identityExtraFaqs } from "./identity-extras";
import { InlineOfferPrice } from "../inline-offer-price";
import "../offers-page.css";
import "../offer-trust.css";
import "./mini-visual-identity.css";
import "./identity-reel.css";
import "./identity-extras.css";

const title = "تصميم شعار وهوية بصرية وتجارية لشركتك";
const description = "تصميم شعار وهوية بصرية لمشروعك خلال 7–10 أيام عمل: شعار أساسي ونسخة مبسطة، ألوان، خطوط، توجه بصري و3 تطبيقات عملية. هوية تجارية أساسية بسعر واضح من ديوانك.";

export const metadata: Metadata = createMetadata({
  title: `${title} | ديوانك`,
  description,
  path: "/offers/visual-identity",
  socialImagePath: "/offers/visual-identity/opengraph-image",
  keywords: ["تصميم هوية بصرية", "تصميم هوية تجارية", "تصميم شعار", "مصمم شعارات", "تصميم شعار شركة", "تصميم لوجو احترافي", "سعر تصميم هوية بصرية", "هوية بصرية السعودية"],
});

const deliverables = [
  ["شعار أساسي (لوجو)", "تصميم لوجو رئيسي واضح وقابل للاستخدام على القنوات الرقمية والمطبوعات الأساسية."],
  ["نسخة مبسطة للشعار", "نسخة مختصرة أو رمز مساعد للاستخدام في الصور الشخصية والأيقونات والمساحات الصغيرة."],
  ["لوحة ألوان", "اختيار مجموعة ألوان رئيسية ومساندة مع أكوادها للاستخدام بشكل متناسق."],
  ["خطوط مقترحة", "تحديد خطوط مناسبة للعناوين والنصوص بالعربية والإنجليزية بحسب شخصية العلامة."],
  ["توجه بصري", "اتجاه واضح للصور والعناصر والزخارف وطريقة ظهور العلامة حتى لا يبدأ المحتوى من الصفر كل مرة."],
  ["3 تطبيقات عملية", "تطبيق الهوية على 3 نماذج متفق عليها، مثل بطاقة أعمال أو قالب سوشيال ميديا أو غلاف أو توقيع بريد."],
  ["ملف إرشادي مختصر", "صفحة أو ملف مختصر يوضح الاستخدام الأساسي للشعار والألوان والخطوط."],
  ["جولتا تعديل", "جولتا تعديل مجمعتان بعد عرض الاتجاه الأولي لضبط الهوية قبل التسليم النهائي."],
];

const faqs = [
  ["كم سعر تصميم هوية بصرية وشعار في السعودية؟", "يظهر سعر بداية الباقة الأساسية في أعلى الصفحة بعملة بلدك، وتشمل الشعار الأساسي، لوحة الألوان، الخطوط، التوجه البصري، 3 تطبيقات عملية وملف إرشادي مختصر."],
  ["هل هذه الباقة شعار فقط؟", "لا. تشمل الشعار الأساسي مع نسخة مبسطة، ولوحة ألوان، وخطوطًا مقترحة، وتوجهًا بصريًا، و3 تطبيقات عملية، وملفًا إرشاديًا مختصرًا. وهي ليست هوية متكاملة، فلا تشمل استراتيجية براند أو اختيار الاسم."],
  ["ما الفرق بينها وبين الهوية البصرية الكاملة؟", "الباقة الأساسية مناسبة لمن يحتاج أساسًا بصريًا احترافيًا وسريعًا. الهوية الكاملة تشمل عادة بحثًا أوسع، استراتيجية البراند، نظام رسائل، تطبيقات أكثر ودليل استخدام تفصيلي."],
  ["ما الفرق بين الهوية التجارية والهوية البصرية؟", "الهوية التجارية أوسع: تشمل اسم العلامة ورسالتها وطريقة حديثها وتجربة العميل معها. الهوية البصرية جزء منها، وهي ما يراه العميل: الشعار والألوان والخطوط والصور. هذه الباقة تغطي الأساس البصري للهوية التجارية."],
  ["هل تصممون شعار أو لوجو لشركة أو متجر أو مطعم؟", "نعم. الباقة مناسبة للمتاجر الإلكترونية والمطاعم والمقاهي والعيادات وشركات المقاولات والخدمات. نبدأ بفهم النشاط والجمهور والمنافسين قبل رسم الشعار، حتى يناسب الشكل طبيعة القطاع."],
  ["هل تشمل اختيار الاسم التجاري؟", "لا. يجب أن يكون الاسم معتمدًا قبل بدء التصميم. إذا لم يتم اختيار الاسم بعد، يمكن استخدام باقة اختيار الاسم التجاري أولًا."],
  ["هل تشمل كتابة المحتوى أو إدارة السوشيال ميديا؟", "لا. الباقة تبني النظام البصري الأساسي، بينما صناعة المحتوى وإدارة الحسابات خدمات مستقلة."],
  ["كم مدة التنفيذ؟", "التسليم عادة خلال 7–10 أيام عمل بعد استلام معلومات المشروع واعتماد الاتجاه الأولي."],
  ["ما الملفات التي أستلمها؟", "تستلم ملفات الشعار الأساسية للاستخدام الرقمي والطباعة، أكواد الألوان، الخطوط المقترحة، التطبيقات المتفق عليها والملف الإرشادي المختصر."],
];

const allFaqs = [...faqs, ...identityExtraFaqs.ar];

export default function MiniVisualIdentityOffer() {
  const url = `${siteUrl}/offers/visual-identity`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "باقة الهوية البصرية الأساسية",
        description,
        serviceType: ["Visual Identity Design", "Logo Design", "Brand Identity"],
        provider: { "@id": organizationId },
        areaServed: servedMarkets,
        offers: { "@type": "Offer", price: String(resolveCurrentOfferPrice("mini-visual-identity", null).amount), priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
        url,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: allFaqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "العروض", item: `${siteUrl}/offers` },
          { "@type": "ListItem", position: 3, name: "هوية بصرية أساسية", item: url },
        ],
      },
    ],
  };

  return (
    <main data-sales={sharedFrameEnabled ? "visual-identity" : undefined} className="inner-page offers-page mini-identity-page">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={true} guide={offerGuide("visual-identity", true)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="shell offer-detail-hero mini-identity-hero">
        <div>
          <div className="offer-availability"><span className="offer-spots-available"><i aria-hidden="true" /><strong>7–10</strong> أيام عمل</span></div>
          <h1>تصميم هوية بصرية وشعار لمشروعك<br/><em>هوية تجارية أساسية لعلامتك</em></h1>
          <p>تحصل على شعار أساسي ونسخة مبسطة، لوحة ألوان، خطوط مقترحة، توجه بصري، 3 تطبيقات عملية وملف إرشادي مختصر، لتظهر علامتك بصورة متماسكة من أول يوم. الباقة تبدأ من <span className="vi-inline-price"><InlineOfferPrice offerKey="mini-visual-identity" /></span>.</p>
          <div className="vi-hero-actions">
            <MiniIdentityWhatsApp id="order-cta" className="button primary offer-consultation-cta" label="ابدأ تصميم هويتك" />
            <p className="vi-microcopy">بدون أي التزام. اكتب اسم مشروعك ونشاطك، ونخبرك بالخطوة التالية.</p>
          </div>
        </div>
        <aside className="offer-price-panel dp-pilot-panel mini-identity-price-panel">
          <small>الباقة الأساسية</small>
          <PromotionalPrice offerKey="mini-visual-identity" decisionLayout />
          <ul className="dp-pilot-benefits"><li>شعار أساسي</li><li>3 تطبيقات</li><li>جولتا تعديل</li></ul>
          
          <p className="vi-assure">جولتا تعديل ضمن السعر بعد عرض الاتجاه الأولي.</p>
          <MiniIdentityWhatsApp id="order-panel" className="button primary offer-consultation-cta" label="ابدأ تصميم هويتك" />
          <PromotionalDeadline offerKey="mini-visual-identity" />
          <div className="dp-pilot-secondary"><details className="dp-pilot-exclusions"><summary>تفاصيل النطاق وما لا تشمله الباقة</summary><p>لا تشمل استراتيجية براند كاملة أو اختيار الاسم أو إدارة المحتوى أو تطبيقات موسعة خارج النطاق المتفق عليه.</p></details></div>
        </aside>
      </section>

      <section className="shell mini-identity-proof">
        <div className="mini-identity-proof-copy">
          <span className="section-label">لماذا هوية أساسية؟</span>
          <h2>لأن الشكل المرتجل<br/>يتعب العلامة بسرعة</h2>
          <p>المشروع في بدايته لا يحتاج دائمًا إلى نظام براند ضخم. لكنه يحتاج قواعد بصرية كافية تمنع كل تصميم جديد من أن يبدو وكأنه تابع لشركة مختلفة.</p>
          <blockquote className="mini-identity-quote"><p>«…مبادر ومنتبه جدًا لاحتياجاتي، وصمّم شعارًا يعكس قيم شركتي بشكل مثالي.»</p><cite>صوفيا فلوريس، الولايات المتحدة</cite></blockquote>
          <blockquote className="mini-identity-quote"><p>«…يشتغل بضمير واحترافية، ومتعاون ومتقبل للنقاش والملاحظات ومرن في التعامل، ويهتم فعلًا بجودة الشغل، وأهم شي النتيجة ترضي العميل. تجربة موفقة جدًا.»</p><cite><Link href="/work/bithan">دراسة الحالة</Link></cite></blockquote>
          <Link className="mini-identity-work-link" href="/work">شاهد هويات بصرية صممناها ←</Link>
        </div>
        <IdentityReel locale="ar" cta={<MiniIdentityWhatsApp className="button primary offer-consultation-cta" label="اطلب هوية لمشروعك" />} />
      </section>

      <section className="shell offer-deliverables mini-identity-deliverables">
        <div><span className="section-label">ماذا تستلم؟</span><h2>الأساس الذي يحتاجه<br/>مشروعك ليظهر بثبات</h2><p>نصمم شعارك وهويتك التجارية حول العناصر التي ستستخدمها فعلًا في بداية العلامة، بدل تضخيم الباقة بعناصر لا تحتاجها الآن.</p></div>
        <div className="deliverable-list">{deliverables.map(([item, text]) => <article className="deliverable-item" key={item}><b>{item}</b><p>{text}</p></article>)}</div>
      </section>

      <section className="shell mini-identity-process">
        <div className="mini-identity-process-head"><span className="section-label">3 مراحل</span><h2>نفهم. نحدد الاتجاه. ثم نبني النظام</h2></div>
        <div className="mini-identity-process-grid">
          <article><b>01</b><h3>نفهم المشروع</h3><p>النشاط، الجمهور، المنافسون، شخصية العلامة وما يجب أن يشعر به العميل عند رؤيتها.</p></article>
          <article><b>02</b><h3>نحدد الاتجاه</h3><p>نقترح توجهًا بصريًا يربط الشعار بالألوان والخطوط بدل تصميم كل عنصر بشكل منفصل.</p></article>
          <article><b>03</b><h3>نطبّق ونسلّم</h3><p>نطور العناصر المعتمدة ونطبقها على 3 نماذج عملية ثم نسلّم الملفات والمرجع المختصر.</p></article>
        </div>
      </section>

      <section className="shell offer-confidence mini-identity-confidence">
        <div className="offer-confidence-head"><span className="section-label">مناسبة لمن؟</span><h2>بداية قوية بدون تعقيد الهوية الكاملة</h2></div>
        <div className="offer-confidence-grid"><article><b>01</b><span>مشروع جديد لديه اسم معتمد ويحتاج شكلًا احترافيًا قبل الإطلاق.</span></article><article><b>02</b><span>نشاط صغير يستخدم شعارًا ضعيفًا أو غير متناسق ويريد أساسًا أوضح.</span></article><article><b>03</b><span>مؤسس يريد توحيد شكل الموقع والسوشيال ميديا والعروض قبل التوسع.</span></article></div>
        <IdentityProblems locale="ar" />
        <details className="offer-policy"><summary>ما الذي لا يشمله العرض؟</summary><p>لا يشمل استراتيجية براند متكاملة، بحث تسمية، كتابة نظام رسائل، دليل هوية تفصيلي، موشن جرافيك، تغليف منتجات، تصميم موقع، إدارة سوشيال ميديا أو عددًا مفتوحًا من التطبيقات والتعديلات.</p></details>
      </section>

      <IdentityCaseFile locale="ar" />

      <IdentitySectors locale="ar" />

      <section className="shell offer-faq" id="faq"><div className="offer-faq-head"><span className="section-label">أسئلة شائعة</span><h2>قبل أن نرسم أول خط</h2></div><div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>

      <section id="order-final" className="shell offer-final-cta mini-identity-final">
        <span className="offer-kicker">هوية بصرية أساسية · 7–10 أيام</span>
        <h2>اجعل مشروعك يبدو كعلامة، لا كمجموعة تصميمات منفصلة</h2>
        <p>أرسل نوع النشاط والاسم والسوق المستهدف، ونبدأ بتحديد الاتجاه قبل تصميم الشعار.</p>
        <CrmOfferActions enabled={crmVisible} locale="ar" offer="visual-identity"><MiniIdentityWhatsApp className="button primary offer-consultation-cta" label="ابدأ تصميم هويتك" /></CrmOfferActions>
        <div className="mini-identity-links"><Link href="/offers/name-identity">تحتاج الاسم أيضًا؟ الاسم + الهوية</Link><Link href="/branding">خدمة البراند والهوية الكاملة</Link><Link href="/guides/branding-identity-cost-saudi-arabia">كم تكلفة الهوية الكاملة؟</Link><Link href="/offers/brand-naming">لم تختر الاسم بعد؟</Link><Link href="/offers">العودة إلى العروض</Link></div>
      </section>
      <MiniIdentitySticky watchIds={["order-cta", "order-panel", "order-final", "order-footer"]} />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
