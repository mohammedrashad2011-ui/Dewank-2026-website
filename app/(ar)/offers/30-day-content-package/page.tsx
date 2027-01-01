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
import { createMetadata, organizationId, siteUrl, servedMarkets, serviceId } from "../../../lib/seo";
import { ContentOfferSticky, LocalizedInlinePrice, LocalizedOfferKicker, LocalizedWhatsAppLink } from "../localized-offer";
import { ContentGallery } from "./content-gallery";
import { ContentSectors, contentExtraFaqs } from "./content-extras";
import { monthCopyAr } from "./month-copy-ar";
import { MonthOrderSync, MonthStudio } from "./month-studio";
import "../offers-page.css";
import "../offer-trust.css";
import "../offer-studio.css";
import "./content-extras.css";
import "./month-studio.css";

export const metadata: Metadata = createMetadata({
  title: "صناعة محتوى وتصاميم سوشيال ميديا 30 يومًا | ديوانك",
  description: "باقة محتوى محددة المخرجات لمدة 30 يومًا: 10 منشورات و5 ستوري وريل واحد مع الأفكار والكابشنات وخطة النشر، وليست إدارة حساب شهرية.",
  path: "/offers/30-day-content-package",
  keywords: [
    "باقة محتوى سوشيال ميديا",
    "سعر صناعة المحتوى",
    "أسعار صناعة المحتوى في السعودية",
    "إدارة محتوى السوشيال ميديا",
    "أسعار إدارة السوشيال ميديا",
    "باقة محتوى انستقرام",
    "تصميم محتوى سوشيال ميديا",
    "إدارة محتوى انستقرام",
    "تكلفة إدارة حساب انستقرام",
  ],
});

const deliverables = [
  ["تصميم 10 منشورات", "تصاميم سوشيال ميديا متناسقة مع نشاطك، وليست قوالب جاهزة مكررة."],
  ["5 تصاميم ستوري", "قصص موجهة للتفاعل أو عرض الخدمة أو تحريك الطلب."],
  ["ريل واحد", "مونتاج ريل قصير من الصور أو الفيديوهات التي ترسلها."],
  ["الأفكار وكتابة المحتوى", "فكرة واضحة ونص جاهز للنشر لكل قطعة محتوى."],
  ["خطة نشر 30 يومًا", "ترتيب مقترح للنشر حتى تعرف ماذا تنشر ومتى."],
  ["تحسين البايو وCTA", "مراجعة الرسالة الأساسية وطريقة توجيه الزائر للخطوة التالية."],
];

const processSteps = [
  ["ترسل نشاطك", "نوع نشاطك وهدفك في رسالة واحدة على واتساب."],
  ["نراجع احتياجك", "ونخبرك من البداية إذا كان خارج نطاق الباقة."],
  ["تعتمد الاتجاه", "الأسلوب ومواعيد التسليم، قبل أن نتوسع في التنفيذ."],
  ["تستلم محتواك", "ومعه جولتا تعديل على التصميمات ضمن النطاق."],
];

const contentFits = [
  "لديك مشروع أو خدمة واضحة وتحتاج حضورًا أكثر احترافية.",
  "احتياجك الأساسي هو الأفكار والتصميم والكابشنات واستمرارية المحتوى.",
  "تريد شهرًا من المحتوى قبل الالتزام بإدارة شهرية كاملة.",
  "يمكنك تزويدنا بصور أو فيديوهات مناسبة للريل عند الحاجة.",
];

const managementFits = [
  "تحتاج نشرًا وجدولة مستمرة على الحساب.",
  "تحتاج من يتولّى الرد على التعليقات والرسائل. الردود مشمولة في الباقتين الثانية والثالثة فقط.",
  "تحتاج تقارير وتحسينًا شهريًا مستمرًا.",
  "تحتاج نطاقًا متعدد المنصات أو فريقًا أكبر.",
];

const faqItems = [
  ["هل هذه إدارة كاملة لحساب السوشيال ميديا؟", "لا. هذه باقة إنتاج محتوى لمدة 30 يومًا: أفكار وتصميم وكابشنات وخطة نشر وتحسين البايو. لا تشمل النشر اليومي أو إدارة الرسائل أو الحملات الإعلانية."],
  ["ما الفرق بين هذه الباقة والإدارة الشهرية؟", "هذه الباقة مناسبة إذا كان احتياجك الأساسي هو تجهيز المحتوى بنطاق وسعر واضحين. الإدارة الشهرية قد تشمل النشر المستمر والمتابعة والتقارير وإدارة المجتمع حسب الاتفاق، ولذلك يكون نطاقها وسعرها مختلفين."],
  ["كيف أعرف أن الباقة مناسبة لنشاطي؟", "احصل على استشارة مبدئية مجانية عبر واتساب. نراجع احتياجك ونوضح لك إذا كانت هذه الباقة مناسبة أو إذا كنت تحتاج إدارة شهرية أو نطاقًا مختلفًا."],
  ["كم سعر تجهيز محتوى شهر؟", "السعر المعروض في الصفحة هو سعر الباقة الكامل حسب دولتك، ويشمل 10 منشورات و5 ستوري وريل واحد مع الأفكار والكابشنات وخطة النشر. ولأسعار الإدارة الشهرية الأوسع راجع دليل أسعار إدارة السوشيال ميديا."],
  ["كم مدة التسليم؟", "عادة خلال 10 إلى 14 يوم عمل بعد استلام المعلومات والمواد المطلوبة واعتماد الاتجاه."],
  ["ماذا لو لم يناسبني الاتجاه؟", "نبدأ باتجاه واضح قبل التوسع في التنفيذ، ويشمل العرض جولتي تعديل على التصميمات ضمن نطاق الباقة."],
];

const showcaseSchemaItems = [
  ["تصميم محتوى لتطبيق ترفيهي", "نموذج تصميم سوشيال ميديا لتطبيق ترفيهي بإخراج بصري حديث.", "/showcase/content/nova-play.png"],
  ["تصميم محتوى لمقهى", "نموذج محتوى إنستقرام لمقهى عربي يعرض المنتج بأسلوب دافئ واحترافي.", "/showcase/content/bunnah.png"],
  ["تصميم محتوى للسفر والسياحة", "نموذج تصميم سوشيال ميديا لعلامة سفر وسياحة وتجربة حجز.", "/showcase/content/rihla.png"],
  ["تصميم إعلان لمطعم", "نموذج إعلان سوشيال ميديا لمطعم مع تكوين بصري قوي ودعوة واضحة للطلب.", "/showcase/content/qrmsha.png"],
  ["تصميم محتوى لمخبز", "نموذج تصميم محتوى إنستقرام لمخبز وكروسان بهوية مرحة وعرض منتج احترافي.", "/showcase/content/buno.png"],
  ["تصميم محتوى لخدمات احترافية", "نموذج تصميم سوشيال ميديا لخدمات واستراتيجية أعمال موجهة للسوق الخليجي.", "/showcase/content/madar.png"],
  ["تصميم محتوى لمنتجات عناية", "نموذج تصميم إعلان سوشيال ميديا لمنتجات عناية شخصية بهوية نظيفة وواضحة.", "/showcase/content/calm-root.png"],
];

const [definition, ...extraFaqs] = contentExtraFaqs.ar;
const allFaqs = [definition, ...faqItems, ...extraFaqs];

export default function ContentOfferPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId("/offers/30-day-content-package"),
    name: "باقة صناعة محتوى السوشيال ميديا لمدة 30 يومًا",
    description: "باقة محتوى محددة المخرجات لمدة 30 يومًا تشمل 10 منشورات و5 ستوري وريل واحد مع الأفكار والكابشنات وخطة النشر وتحسين البايو، وليست إدارة حساب شهرية كاملة.",
    url: `${siteUrl}/offers/30-day-content-package`,
    provider: { "@id": organizationId },
    areaServed: servedMarkets,
    offers: { "@type": "Offer", price: String(resolveCurrentOfferPrice("30-day-content-package", null).amount), priceCurrency: "SAR", availability: "https://schema.org/InStock", url: `${siteUrl}/offers/30-day-content-package` },
  };

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: allFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) };
  const showcaseSchema = { "@context": "https://schema.org", "@type": "ItemList", name: "نماذج تصميم سوشيال ميديا من ديوانك", itemListElement: showcaseSchemaItems.map(([name, description, image], index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "CreativeWork", name, description, image: `${siteUrl}${image}`, creator: { "@id": organizationId } } })) };

  return (
    <main data-sales={sharedFrameEnabled ? "30-day-content-package" : undefined} className="inner-page offers-page content-offer-page st-page">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={true} guide={offerGuide("30-day-content-package", true)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(showcaseSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://dewank.com" }, { "@type": "ListItem", position: 2, name: "العروض", item: "https://dewank.com/offers" }, { "@type": "ListItem", position: 3, name: "باقة محتوى 30 يوم", item: "https://dewank.com/offers/30-day-content-package" }] }) }} />

      <section className="st-hero" aria-labelledby="mst-title">
        <div className="st-head">
          <div>
            <h1 id="mst-title">محتوى سوشيال ميديا لشهر كامل<br/><em>تستلمه دفعة واحدة</em></h1>
            <p className="st-price-line">الباقة كاملة بـ <span className="cp-price"><LocalizedInlinePrice /></span>: 10 منشورات و5 ستوري وريل واحد مع خطة 30 يومًا.</p>
          </div>
          <div className="st-lead">
            <p>اكتب اسم مشروعك وشاهد شكل شهرك. نجهّز الأفكار والتصاميم والنصوص وخطة النشر، ويتولّى فريقك النشر.</p>
            <LocalizedWhatsAppLink id="order-cta" className="button primary offer-consultation-cta" label="ابدأ محتوى شهرك" />
          </div>
        </div>
        <MonthStudio copy={monthCopyAr} locale="ar" />
      </section>

      <section className="shell offer-deliverables st-includes" aria-labelledby="st-includes-title">
        <div>
          <h2 id="st-includes-title">ماذا تشمل باقة صناعة المحتوى؟</h2>
          <dl>{deliverables.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <aside className="offer-price-panel dp-pilot-panel cp-panel" aria-label="سعر الباقة">
          <small>سعر الباقة الكامل</small>
          <PromotionalPrice offerKey="30-day-content-package" decisionLayout />
          <ul className="dp-pilot-benefits" aria-label="مزايا الأمان والثقة"><li>لا عقد شهري</li><li>اتجاه معتمد أولًا</li><li>جولتا تعديل</li></ul>
          <p className="cp-assure">تعتمد الاتجاه قبل التنفيذ، وجولتا تعديل على التصميمات ضمن السعر. لا تشمل الباقة إدارة الحساب أو الإعلانات.</p>
          <LocalizedWhatsAppLink id="order-panel" className="button primary offer-consultation-cta" label="ابدأ محتوى شهرك" />
          <PromotionalDeadline offerKey="30-day-content-package" />
          <p className="cp-monthly"><Link href="/services/social-media-content#monthly-management">هل تريد أن نتولّى النشر والمتابعة؟ قارن باقات الإدارة الشهرية</Link></p>
        </aside>
      </section>

      <ContentGallery locale="ar" />

      <section className="cp-choose" aria-labelledby="cp-choose-title">
        <h2 id="cp-choose-title">تحتاج محتوى فقط، أم إدارة كاملة؟</h2>
        <div>
          <article><h3>هذه الباقة مناسبة لك إذا</h3><ul>{contentFits.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article><h3>اختر الإدارة الشهرية إذا</h3><ul>{managementFits.map((item) => <li key={item}>{item}</li>)}</ul><Link href="/services/social-media-content#monthly-management">استعرض الإدارة الشهرية ←</Link></article>
        </div>
      </section>

      <section className="st-process" aria-labelledby="st-process-title">
        <div className="st-facing">
          <h2 id="st-process-title">كيف نجهّز محتوى شهرك؟</h2>
          <p>عادة خلال 10–14 يوم عمل، تبدأ بعد استلام المعلومات والمواد المطلوبة واعتماد الاتجاه.</p>
        </div>
        <ol>{processSteps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <ContentSectors locale="ar" />

      <section className="shell offer-faq" id="faq" aria-labelledby="offer-faq-title">
        <div className="offer-faq-head"><h2 id="offer-faq-title">أسئلة عن باقة المحتوى وسعرها</h2></div>
        <div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        <p className="cp-links"><Link href="/guides/social-media-management-cost-saudi-arabia">قارن أسعار إدارة السوشيال ميديا والإدارة الشهرية</Link><Link href="/offers/ai-product-photography">تحتاج صورًا تجارية لمنتجاتك؟ تعرف على تصوير المنتجات عن بُعد</Link></p>
      </section>

      <section id="order-final" className="shell offer-final-cta">
        <LocalizedOfferKicker /><h2>ابدأ شهرك القادم بمحتوى جاهز</h2><p>أرسل لنا نوع نشاطك. نراجع هل باقة 30 يومًا هي الأنسب، أو تحتاج إدارة شهرية أوسع، ثم نوضح لك الخطوة التالية.</p><CrmOfferActions enabled={crmVisible} locale="ar" offer="30-day-content-package"><LocalizedWhatsAppLink className="button primary offer-consultation-cta" label="ابدأ محتوى شهرك" /></CrmOfferActions>
      </section>

      <ContentOfferSticky watchIds={["order-cta", "month-studio", "order-panel", "order-final", "order-footer"]} />
      <MonthOrderSync copy={monthCopyAr} locale="ar" />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
