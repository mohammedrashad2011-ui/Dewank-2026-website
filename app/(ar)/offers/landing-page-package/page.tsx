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
import { OfferGuide } from "../offer-extras";
import { offerExtras } from "../offer-extras-data";
import { InlineOfferPrice } from "../inline-offer-price";
import { Footer, Header } from "../../../components/site-shell";
import { createMetadata, organizationId, siteUrl, servedMarkets, serviceId } from "../../../lib/seo";
import { AdJourney } from "./ad-journey";
import { LandingOfferSticky, LandingOfferWhatsApp } from "./localized-landing-offer";
import { OfferClientProof } from "../offer-client-proof";
import "../offers-page.css";
import "../offer-trust.css";
import "../landing-offer.css";
import "../offer-studio.css";
import "./ad-journey.css";

export const metadata: Metadata = createMetadata({
  title: "تصميم صفحة هبوط Landing Page (لاندنج بيج) لإعلاناتك | ديوانك",
  description: "صفحة هبوط احترافية تعرض خدمتك بوضوح، تربط واتساب والنماذج والتحليلات، وتُسلّم خلال 7 إلى 10 أيام. خيار أساسي وخيار كامل مع دومين واستضافة لمدة عام.",
  path: "/offers/landing-page-package",
  keywords: ["صفحة هبوط", "صفحات هبوط", "لاندنج بيج", "تصميم صفحة هبوط", "سعر تصميم لاندنج بيج", "صفحة مبيعات", "تصميم موقع صفحة واحدة", "landing page السعودية"],
});

const deliverables = [
  ["صفحة هبوط مخصصة", "صفحة واحدة مصممة حول خدمتك وهدفك، وليست قالبًا عامًا."],
  ["كتابة النص التسويقي", "ترتيب الرسالة والعناوين والمزايا والدعوة لاتخاذ الإجراء."],
  ["تصميم متوافق مع الموبايل", "تجربة سريعة وواضحة على الهاتف والكمبيوتر."],
  ["واتساب ونموذج بيانات", "زر تواصل مباشر ونموذج لجمع بيانات العملاء المحتملين."],
  ["التحليلات والتتبع", "ربط GA4 وGoogle Tag Manager وتتبع ضغطات واتساب والنماذج."],
  ["SEO أساسي", "إعداد العنوان والوصف والبنية الأساسية لمحركات البحث."],
];

const domainFacts = [
  "نسجّل الدومين باسم العميل وبريده الإلكتروني.",
  "نجهز الاستضافة ونربط SSL وننشر الصفحة.",
  "نسلم بيانات الدخول وتعليمات التجديد بوضوح.",
];

const faqItems = [
  ["هل يشمل السعر الدومين والاستضافة؟", "الباقة الأساسية لا تشمل رسوم الدومين والاستضافة. يمكنك اختيار الباقة الكاملة لتشمل دومينًا واستضافة لمدة عام مع الربط والإعداد."],
  ["من يملك الدومين؟", "يُسجّل الدومين باسم العميل وبريده الإلكتروني، حتى تظل الملكية كاملة وواضحة من البداية."],
  ["ماذا لو كان لدي دومين واستضافة بالفعل؟", "نراجع الاستضافة أولًا، وإذا كانت مناسبة ننشر الصفحة ونربط الدومين وSSL ضمن الباقة الأساسية دون رسوم إعداد إضافية."],
  ["كم مدة التنفيذ؟", "يتم التسليم عادة خلال 7 إلى 10 أيام عمل بعد استلام المعلومات والمواد واعتماد الاتجاه."],
  ["هل تشمل الصفحة متجرًا أو بوابة دفع؟", "لا. العرض مخصص لصفحة هبوط واحدة بهدف التواصل أو الحجز، ولا يشمل متجرًا إلكترونيًا أو بوابة دفع أو تعدد اللغات."],
];

const allFaqs = [...faqItems, ...offerExtras.ar.landing.faqs];

export default function LandingPageOffer() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId("/offers/landing-page-package"),
    name: "تصميم صفحة هبوط احترافية",
    description: "صفحة هبوط مخصصة تشمل النص التسويقي والتصميم وربط واتساب والنماذج والتحليلات وSEO أساسي.",
    url: `${siteUrl}/offers/landing-page-package`,
    provider: { "@id": organizationId },
    areaServed: servedMarkets,
    offers: [
      { "@type": "Offer", name: "باقة صفحة الهبوط", price: String(resolveCurrentOfferPrice("landing-page-package", null).amount), priceCurrency: "SAR" },
      { "@type": "Offer", name: "الباقة الكاملة مع دومين واستضافة", price: String(resolveCurrentOfferPrice("landing-page-package-full", null).amount), priceCurrency: "SAR" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <main data-sales={sharedFrameEnabled ? "landing-page-package" : undefined} className="inner-page offers-page oe-page st-page lp-page">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={true} guide={offerGuide("landing-page-package", true)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://dewank.com" }, { "@type": "ListItem", position: 2, name: "العروض", item: "https://dewank.com/offers" }, { "@type": "ListItem", position: 3, name: "تصميم صفحة هبوط", item: "https://dewank.com/offers/landing-page-package" }] }) }} />

      <section className="st-hero" aria-labelledby="lp-title">
        <div className="st-head">
          <div>
            <h1 id="lp-title">تصميم صفحة هبوط لإعلاناتك<br/><em>صفحة واحدة تحوّل الزائر إلى عميل</em></h1>
            <p className="st-price-line">الباقة الأساسية من <InlineOfferPrice offerKey="landing-page-package" />، والتسليم خلال 7 إلى 10 أيام عمل.</p>
          </div>
          <div className="st-lead">
            <p>اكتب العرض الذي تعلن عنه وامشِ رحلة عميلك من الإعلان حتى يصلك طلبه. نكتب النص ونصمم الصفحة ونربط واتساب والنموذج والتحليلات.</p>
            <CrmOfferActions enabled={crmVisible} locale="ar" offer="landing-page-package"><LandingOfferWhatsApp kind="base" id="order-hero" className="button primary offer-consultation-cta" label="ابدأ صفحتك" /></CrmOfferActions>
          </div>
        </div>
        <AdJourney locale="ar" />
      </section>

      <section className="lp-plans" aria-labelledby="lp-plans-title">
        <div className="st-facing">
          <h2 id="lp-plans-title">صفحة فقط، أو انطلاقة كاملة</h2>
          <p>إذا كان لديك دومين واستضافة فالأساسية تكفيك. وإذا كنت تبدأ من الصفر فالكاملة تجهز كل شيء لمدة عام.</p>
        </div>
        <div className="lp-plans-grid offer-fit-grid landing-package-grid">
          <aside id="order-panel" className="offer-price-panel dp-pilot-panel" aria-label="الباقة الأساسية">
            <small>لمن لديه دومين واستضافة</small>
            <h3>باقة صفحة الهبوط</h3>
            <PromotionalPrice offerKey="landing-page-package" decisionLayout />
            <ul className="dp-pilot-benefits"><li>تصميم وكتابة صفحة واحدة</li><li>ربط واتساب ونموذج البيانات</li><li>GA4 وGTM وتتبع التحويلات</li><li>SEO أساسي وSSL والنشر</li><li>جولتا تعديل</li></ul>
            <LandingOfferWhatsApp kind="base" id="order-cta" className="button primary offer-consultation-cta" label="ابدأ صفحتك" />
            <PromotionalDeadline offerKey="landing-page-package" />
          </aside>
          <article className="offer-fit-card limits landing-package-card dp-decision-card featured" aria-label="الباقة الكاملة">
            <small>لمن يبدأ من الصفر</small>
            <h3>الباقة الكاملة</h3>
            <PromotionalPrice offerKey="landing-page-package-full" decisionLayout />
            <ul><li>كل ما في الباقة الأساسية</li><li>دومين لمدة عام باسم العميل</li><li>استضافة لمدة عام</li><li>ربط الدومين وSSL والإعداد</li><li>بريد مهني واحد عند توفره</li></ul>
            <LandingOfferWhatsApp kind="full" className="button primary offer-consultation-cta" label="ابدأ بالباقة الكاملة" />
            <PromotionalDeadline offerKey="landing-page-package-full" />
          </article>
        </div>
      </section>

      <section className="shell offer-deliverables st-includes" aria-labelledby="lp-includes-title">
        <div>
          <h2 id="lp-includes-title">ماذا تستلم؟</h2>
          <dl>{deliverables.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <div className="lp-domain">
          <h3>الدومين باسمك، والقرار في يدك</h3>
          <ul>{domainFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
          <p>يبدأ العمل بدفع 50% من قيمة الباقة.</p>
          <details><summary>ما الذي لا يشمله العرض؟</summary><p>لا يشمل متجرًا إلكترونيًا، بوابة دفع، تعدد اللغات، نظام حجز مخصص، كتابة صفحات إضافية، إدارة الإعلانات، أو رسوم تجديد الدومين والاستضافة بعد السنة الأولى.</p></details>
        </div>
      </section>

      <OfferClientProof review="bithan" locale="ar" />

      <OfferGuide offer="landing" locale="ar" />

      <section className="shell offer-faq"><div className="offer-faq-head"><h2>أسئلة شائعة قبل أن تبدأ</h2></div><div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>

      <section id="order-final" className="shell offer-final-cta">
        <h2>اجعل خدمتك واضحة قبل أن تطلب من العميل شراءها</h2>
        <p>اختر الباقة المناسبة وسنسألك عن نشاطك وهدف الصفحة قبل بدء التنفيذ.</p>
        <CrmOfferActions enabled={crmVisible} locale="ar" offer="landing-page-package"><LandingOfferWhatsApp kind="base" className="button primary offer-consultation-cta" label="ابدأ صفحتك" /></CrmOfferActions>
        <div className="lp-links"><Link href="/offers/small-business-website">تحتاج موقعًا من عدة صفحات؟</Link><Link href="/guides/website-design-cost-saudi-arabia">قارن أسعار تصميم المواقع</Link><Link href="/work">أعمال ديوانك</Link><Link href="/offers">جميع العروض</Link></div>
      </section>
      <LandingOfferSticky watchIds={["order-hero", "ad-journey", "order-cta", "order-final", "order-footer"]} />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
