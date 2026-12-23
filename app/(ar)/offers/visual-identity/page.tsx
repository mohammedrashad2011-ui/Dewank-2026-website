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
import { IdentityGallery } from "./identity-gallery";
import { IdentityOrderSync, IdentityStudio } from "./identity-studio";
import { IdentityProject, IdentitySectors, identityExtraFaqs } from "./identity-extras";
import { InlineOfferPrice } from "../inline-offer-price";
import "../offers-page.css";
import "../offer-trust.css";
import "../offer-studio.css";
import "./identity-extras.css";
import "./identity-studio.css";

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

const processSteps = [
  ["نفهم المشروع", "النشاط، الجمهور، المنافسون، شخصية العلامة وما يجب أن يشعر به العميل عند رؤيتها."],
  ["نحدد الاتجاه", "نقترح توجهًا بصريًا يربط الشعار بالألوان والخطوط بدل تصميم كل عنصر بشكل منفصل."],
  ["نطبّق ونسلّم", "نطور العناصر المعتمدة ونطبقها على 3 نماذج عملية ثم نسلّم الملفات والمرجع المختصر."],
];

const fitFor = [
  "مشروع جديد لديه اسم معتمد ويحتاج شكلًا احترافيًا قبل الإطلاق.",
  "نشاط صغير يستخدم شعارًا ضعيفًا أو غير متناسق ويريد أساسًا أوضح.",
  "مؤسس يريد توحيد شكل الموقع والسوشيال ميديا والعروض قبل التوسع.",
];

const exclusions = [
  "استراتيجية براند متكاملة أو كتابة نظام رسائل.",
  "بحث تسمية أو اختيار الاسم.",
  "دليل هوية تفصيلي أو موشن جرافيك.",
  "تغليف منتجات أو تصميم موقع.",
  "إدارة السوشيال ميديا أو المحتوى.",
  "عدد مفتوح من التطبيقات والتعديلات خارج النطاق المتفق عليه.",
];

const faqs = [
  ["ما هي الهوية البصرية؟", "الهوية البصرية هي كل ما يراه العميل من علامتك: الشعار والألوان والخطوط والصور وطريقة ترتيبها على اللافتة والبطاقة وحسابات التواصل. وظيفتها أن يتعرف العميل عليك من أول نظرة، وأن تبدو كل تصميماتك من جهة واحدة."],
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
    <main data-sales={sharedFrameEnabled ? "visual-identity" : undefined} className="inner-page offers-page mini-identity-page st-page">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={true} guide={offerGuide("visual-identity", true)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="st-hero" aria-labelledby="idn-title">
        <div className="st-head">
          <div>
            <h1 id="idn-title">تصميم هوية بصرية وشعار لمشروعك<br/><em>هوية تجارية أساسية لعلامتك</em></h1>
            <p className="st-price-line">تبدأ من <InlineOfferPrice offerKey="mini-visual-identity" />، والتسليم عادة خلال <span className="vi-days">7–10 أيام</span> عمل، مع جولتي تعديل ضمن السعر.</p>
          </div>
          <div className="st-lead">
            <p>اكتب اسم مشروعك وشاهده على لافتة وكيس وبطاقة. بعدها نرسم لك الشعار ونبني حوله الألوان والخطوط والتطبيقات.</p>
            <MiniIdentityWhatsApp id="order-cta" className="button primary offer-consultation-cta" label="ابدأ تصميم هويتك" />
          </div>
        </div>
        <IdentityStudio locale="ar" />
      </section>

      <section className="shell offer-deliverables st-includes" aria-labelledby="st-includes-title">
        <div>
          <h2 id="st-includes-title">ماذا يشمل تصميم الهوية البصرية؟</h2>
          <dl>{deliverables.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <aside className="offer-price-panel dp-pilot-panel mini-identity-price-panel" aria-label="سعر الباقة">
          <small>الباقة الأساسية</small>
          <PromotionalPrice offerKey="mini-visual-identity" decisionLayout />
          <ul className="dp-pilot-benefits"><li>شعار أساسي</li><li>3 تطبيقات</li><li>جولتا تعديل</li></ul>
          <p className="vi-assure">جولتا تعديل ضمن السعر بعد عرض الاتجاه الأولي.</p>
          <MiniIdentityWhatsApp id="order-panel" className="button primary offer-consultation-cta" label="ابدأ تصميم هويتك" />
          <PromotionalDeadline offerKey="mini-visual-identity" />
          <div className="dp-pilot-secondary"><details className="dp-pilot-exclusions"><summary>كل ما لا تشمله الباقة</summary><ul>{exclusions.map((item) => <li key={item}>{item}</li>)}</ul></details></div>
        </aside>
      </section>

      <IdentityGallery locale="ar" />

      <IdentityProject locale="ar" />

      <section className="st-process" aria-labelledby="st-process-title">
        <div className="st-facing">
          <h2 id="st-process-title">كيف نصمم شعارك وهويتك؟</h2>
          <p>عادة من 7 إلى 10 أيام عمل، تبدأ بعد استلام معلومات المشروع واعتماد الاتجاه الأولي.</p>
        </div>
        <ol>{processSteps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="st-fit" aria-labelledby="st-fit-title">
        <div>
          <h2 id="st-fit-title">الباقة مناسبة لك إذا كنت</h2>
          <blockquote><p>«…مبادر ومنتبه جدًا لاحتياجاتي، وصمّم شعارًا يعكس قيم شركتي بشكل مثالي.»</p><cite>صوفيا فلوريس، الولايات المتحدة</cite></blockquote>
        </div>
        <ul>{fitFor.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <IdentitySectors locale="ar" />

      <section className="shell offer-faq" id="faq">
        <div className="offer-faq-head"><h2>أسئلة شائعة عن تصميم الهوية والشعار</h2></div>
        <div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section id="order-final" className="shell offer-final-cta mini-identity-final">
        <h2>اجعل مشروعك يبدو كعلامة،<br/><em>لا كمجموعة تصميمات منفصلة</em></h2>
        <p>أرسل نوع النشاط والاسم والسوق المستهدف، ونبدأ بتحديد الاتجاه قبل تصميم الشعار.</p>
        <CrmOfferActions enabled={crmVisible} locale="ar" offer="visual-identity"><MiniIdentityWhatsApp className="button primary offer-consultation-cta" label="ابدأ تصميم هويتك" /></CrmOfferActions>
        <div className="mini-identity-links"><Link href="/offers/name-identity">تحتاج الاسم أيضًا؟ الاسم + الهوية</Link><Link href="/branding">خدمة البراند والهوية الكاملة</Link><Link href="/guides/branding-identity-cost-saudi-arabia">كم تكلفة الهوية الكاملة؟</Link><Link href="/offers/brand-naming">لم تختر الاسم بعد؟</Link><Link href="/work">أعمال ديوانك</Link><Link href="/offers">العودة إلى العروض</Link></div>
      </section>

      <MiniIdentitySticky watchIds={["order-cta", "idn-studio", "order-panel", "order-final", "order-footer"]} />
      <IdentityOrderSync locale="ar" />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
