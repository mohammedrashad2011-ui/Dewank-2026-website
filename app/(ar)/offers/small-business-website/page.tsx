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
import { createMetadata, siteUrl, servedMarkets, serviceId, organizationId } from "../../../lib/seo";
import { SmallWebsiteSticky, SmallWebsiteWhatsApp } from "./localized-small-website";
import { OfferClientProof } from "../offer-client-proof";
import { InlineOfferPrice } from "../inline-offer-price";
import { WebsiteSectors, websiteExtraFaqs } from "./website-extras";
import { OrderMessageSync, SitePreview } from "./site-preview";
import "../offers-page.css";
import "../offer-trust.css";
import "./small-business-website.css";
import "./website-extras.css";
import "../offer-studio.css";
import "./site-preview.css";

export const metadata: Metadata = createMetadata({
  title: "تصميم وإنشاء موقع إلكتروني لشركتك | 5 صفحات | ديوانك",
  description: "باقة موقع تعريفي صغير حتى 5 صفحات تشمل التصميم والتطوير المتجاوب وربط واتساب والنماذج والتحليلات وSEO أساسي وتجهيز الإطلاق.",
  path: "/offers/small-business-website",
  keywords: [
    "تصميم موقع شركة صغير",
    "سعر تصميم موقع شركة",
    "موقع تعريفي للشركات",
    "تصميم موقع 5 صفحات",
    "تصميم مواقع السعودية",
    "موقع جاهز للإطلاق",
  ],
});

const deliverables = [
  ["حتى 5 صفحات", "الرئيسية والخدمات ومن نحن والتواصل، وصفحة إضافية تختارها حسب نشاطك."],
  ["تصميم متجاوب", "واجهة مرتبة على الجوال والتابلت والكمبيوتر، والأولوية لوضوح التواصل."],
  ["إنشاء الموقع وتطويره", "صفحات فعلية سريعة، مع مراجعة الروابط والمكونات الأساسية."],
  ["واتساب ونموذج تواصل", "مسار واضح لاستقبال الاستفسارات من أي صفحة."],
  ["تحليلات أساسية", "ربط Google Analytics وقياس التفاعلات الأساسية مع الموقع."],
  ["SEO أساسي", "العناوين والوصف والروابط الأساسية (Canonical) والسكيما وخريطة الموقع."],
  ["مراجعة قبل الإطلاق", "اختبار الجوال والكمبيوتر والروابط والنماذج قبل النشر."],
  ["7 أيام دعم بعد الإطلاق", "معالجة الأخطاء الناتجة عن التنفيذ بعد نشر الموقع."],
];

const processSteps = [
  ["نحدد الصفحات", "نفهم النشاط والخدمات والهدف، ثم نحدد الصفحات الخمس أو أقل وما يحتاجه كل جزء."],
  ["نرتب المحتوى", "نحدد التسلسل والعناوين والمعلومات المطلوبة قبل تفاصيل التصميم."],
  ["نصمم ونطوّر", "نبني الواجهة وننفذها بصورة متجاوبة، ونربط التواصل والتحليلات الأساسية."],
  ["نراجع ونطلق", "نختبر الموقع ونغلق الملاحظات المتفق عليها، ثم نجهز النسخة النهائية."],
];

const fitFor = [
  "شركة أو مكتب خدمات يحتاج حضورًا احترافيًا بدل الاعتماد على السوشيال ميديا فقط.",
  "مشروع جديد يحتاج موقعًا بسيطًا وسريعًا قبل الحملات أو التواصل التجاري.",
  "نشاط لديه خدمات واضحة ولا يحتاج متجرًا إلكترونيًا أو نظامًا برمجيًا معقدًا.",
  "عميل يريد تكلفة ونطاقًا معروفين من البداية بدل مشروع مفتوح بلا حدود.",
];

const exclusions = [
  "متجر إلكتروني أو بوابة دفع أو إدارة مخزون.",
  "أنظمة حجز أو عضويات أو لوحات تحكم مخصصة وبرمجة خاصة.",
  "تكاملات CRM أو API أو أتمتة معقدة.",
  "كتابة كمية كبيرة من المحتوى أو تصوير وإنتاج صور وفيديوهات خاصة.",
  "تكاليف الدومين والاستضافة والخدمات الخارجية المدفوعة ما لم يتم الاتفاق عليها ضمن عرض مستقل.",
  "SEO شهري أو إدارة محتوى مستمرة بعد الإطلاق.",
];

const faqItems = [
  ["كم صفحة تشمل الباقة؟", "تشمل حتى خمس صفحات أساسية. إذا احتاج المشروع صفحات أكثر أو أنواع صفحات خاصة يتم تسعير الإضافة قبل بدء التنفيذ."],
  ["هل يشمل السعر الدومين والاستضافة؟", "السعر الأساسي يغطي تصميم وتطوير وتجهيز الموقع. الدومين والاستضافة وأي خدمات خارجية مدفوعة ليست ضمن الباقة الأساسية إلا إذا تم الاتفاق عليها بشكل منفصل."],
  ["هل تكتبون محتوى الموقع؟", "نساعد في ترتيب وصياغة العناوين والرسائل الأساسية ضمن الصفحات المشمولة. المحتوى الطويل أو المتخصص أو كميات المقالات الكبيرة يحتاج نطاقًا إضافيًا."],
  ["هل الموقع مناسب للجوال؟", "نعم. الباقة تشمل تصميمًا وتطويرًا متجاوبًا مع مراجعة الاستخدام على الشاشات الأساسية قبل الإطلاق."],
  ["هل يشمل SEO؟", "يشمل الأساس التقني للصفحات المشمولة، مثل العناوين والوصف والسكيما وخريطة الموقع. المنافسة المستمرة على الكلمات تحتاج خدمة SEO منفصلة."],
  ["هل يمكن إضافة متجر لاحقًا؟", "يمكن تقييم التوسع لاحقًا، لكن المتجر الإلكتروني ليس جزءًا من هذه الباقة وقد يحتاج بنية أو مشروع تطوير مستقل."],
  ["كم يستغرق إنشاء موقع إلكتروني لشركتي؟", "غالبًا من 7 إلى 12 يوم عمل بعد استلام المحتوى والمعلومات المطلوبة واعتماد اتجاه التنفيذ، وقد تتغير المدة إذا تأخرت الملاحظات أو المواد."],
];

const allFaqs = [...faqItems, ...websiteExtraFaqs.ar];

export default function SmallBusinessWebsiteOfferPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": serviceId("/offers/small-business-website"),
        name: "باقة موقع صغير جاهز للإطلاق",
        description: "تصميم وتطوير موقع تعريفي صغير حتى 5 صفحات مع ربط التواصل والتحليلات وSEO أساسي وتجهيز الإطلاق.",
        provider: { "@id": organizationId },
        areaServed: servedMarkets,
        url: `${siteUrl}/offers/small-business-website`,
        offers: {
          "@type": "Offer",
          price: String(resolveCurrentOfferPrice("small-business-website", null).amount),
          priceCurrency: "SAR",
          availability: "https://schema.org/InStock",
          url: `${siteUrl}/offers/small-business-website`,
        },
      },
      {
        "@type": "FAQPage",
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
          { "@type": "ListItem", position: 3, name: "موقع صغير جاهز للإطلاق", item: `${siteUrl}/offers/small-business-website` },
        ],
      },
    ],
  };

  return (
    <main data-sales={sharedFrameEnabled ? "small-business-website" : undefined} className="inner-page offers-page small-website-page st-page">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={true} guide={offerGuide("small-business-website", true)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="st-hero" aria-labelledby="sws-title">
        <div className="st-head">
          <div>
            <h1 id="sws-title">تصميم موقع إلكتروني لشركتك<br/><em>حتى 5 صفحات، جاهز للإطلاق</em></h1>
            <p className="st-price-line">تبدأ من <InlineOfferPrice offerKey="small-business-website" />، والتنفيذ غالبًا من 7 إلى 12 يوم عمل. الدومين والاستضافة خارج السعر.</p>
          </div>
          <div className="st-lead">
            <p>اكتب اسم نشاطك وشاهد موقعك يتشكل أمامك، ثم أرسله لنا. الباقة تشمل التصميم والتطوير المتجاوب مع الجوال، وواتساب ونموذج تواصل، وتحليلات وSEO أساسي.</p>
            <CrmOfferActions enabled={crmVisible} locale="ar" offer="small-business-website"><SmallWebsiteWhatsApp id="order-cta" className="button primary offer-consultation-cta" label="ابدأ موقعك" /></CrmOfferActions>
          </div>
        </div>
        <SitePreview locale="ar" />
      </section>

      <section className="shell offer-deliverables st-includes" aria-labelledby="st-includes-title">
        <div>
          <h2 id="st-includes-title">ماذا يشمل السعر؟</h2>
          <dl>{deliverables.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <aside id="order-panel" className="offer-price-panel dp-pilot-panel small-website-price-panel" aria-label="سعر الباقة">
          <small>الباقة كاملة من</small>
          <PromotionalPrice offerKey="small-business-website" decisionLayout />
          <ul className="dp-pilot-benefits"><li>حتى 5 صفحات</li><li>متجاوب مع الجوال</li><li>واتساب وتحليلات</li></ul>
          <p className="sw-assure">مراجعة كاملة قبل الإطلاق، و7 أيام دعم تقني بعده ضمن السعر. الدومين والاستضافة خارج السعر.</p>
          <SmallWebsiteWhatsApp id="order-panel-cta" className="button primary offer-consultation-cta" label="ابدأ موقعك" />
          <PromotionalDeadline offerKey="small-business-website" />
          <div className="dp-pilot-secondary"><details className="dp-pilot-exclusions"><summary>كل ما لا تشمله الباقة</summary><ul>{exclusions.map((item) => <li key={item}>{item}</li>)}</ul></details></div>
        </aside>
      </section>

      <section className="st-process" aria-labelledby="st-process-title">
        <div className="st-facing">
          <h2 id="st-process-title">من أول رسالة إلى الإطلاق</h2>
          <p>غالبًا من 7 إلى 12 يوم عمل، تبدأ بعد استلام المحتوى واعتماد اتجاه التصميم.</p>
        </div>
        <ol>{processSteps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="st-fit" aria-labelledby="st-fit-title">
        <div>
          <h2 id="st-fit-title">الباقة مناسبة لك إذا كنت</h2>
          <p className="sw-bigger">تبيع منتجات؟ <Link href="/offers/online-store">قارن باقات المتجر الإلكتروني</Link>. وتحتاج نظام حجز أو CRM أو عدد صفحات أكبر؟ <Link href="/website-design">شاهد خدمة تصميم وتطوير المواقع</Link></p>
        </div>
        <ul>{fitFor.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <OfferClientProof review="bithan" locale="ar" />

      <WebsiteSectors locale="ar" />

      <section className="shell offer-faq small-website-faq">
        <div className="offer-faq-head"><h2>أسئلة شائعة قبل حجز الباقة</h2></div>
        <div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section id="order-final" className="shell offer-final-cta small-website-final">
        <h2>اجعل لمشروعك<br/><em>عنوانًا رقميًا حقيقيًا</em></h2>
        <p>ابدأ بموقع واضح وسريع، وبعدها وسّعه فقط عندما يحتاج المشروع فعلًا.</p>
        <CrmOfferActions enabled={crmVisible} locale="ar" offer="small-business-website"><SmallWebsiteWhatsApp className="button primary offer-consultation-cta" label="ابدأ موقعك" /></CrmOfferActions>
        <div className="small-website-links"><Link href="/work">أعمال ديوانك</Link><Link href="/offers/landing-page-package">تحتاج صفحة هبوط فقط؟</Link><Link href="/website-design">تحتاج موقعًا أكبر؟</Link><Link href="/guides/website-design-cost-saudi-arabia">قارن أسعار تصميم المواقع</Link><Link href="/offers/ai-product-photography">تصوير منتجات لموقعك</Link></div>
      </section>

      <SmallWebsiteSticky watchIds={["order-cta", "sws-studio", "order-panel-cta", "order-final", "order-footer"]} />
      <OrderMessageSync locale="ar" />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
