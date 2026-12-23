import type { Metadata } from "next";
import Link from "next/link";
import SalesTools from "@/app/components/sculpted/sales-tools";
import { CrmOfferActions } from "@/app/components/crm-offer-actions";
import "@/app/components/crm-contact-preview.css";
import { crmVisible } from "@/app/lib/crm/capture-mode";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import { Footer, Header } from "../../../components/site-shell";
import { createMetadata, organizationId, servedMarkets, serviceId, siteUrl } from "../../../lib/seo";
import { InlineOfferPrice } from "../inline-offer-price";
import { OfferClientProof } from "../offer-client-proof";
import { resolveCurrentOfferPrice } from "../offer-pricing";
import { planCopy, planOrder, planPrice } from "./store-data";
import { storeGuide } from "./store-guide";
import { StoreOrderLink, StoreSticky } from "./store-order";
import { StoreCompareTable, StorePlans } from "./store-plans";
import { StoreStage } from "./store-stage";
import "../offers-page.css";
import "../offer-trust.css";
import "../offer-studio.css";
import "./online-store.css";

const path = "/offers/online-store";

export const metadata: Metadata = createMetadata({
  title: "إنشاء وتصميم متجر إلكتروني على سلة وزد | 3 باقات | ديوانك",
  description: "إنشاء متجر إلكتروني على سلة أو زد بثلاث باقات واضحة: تصميم الواجهة، رفع المنتجات، ربط الدفع والشحن، وتجربة طلب كامل قبل الإطلاق. التسليم من 5 إلى 14 يوم عمل.",
  path,
  keywords: ["انشاء متجر الكتروني", "تصميم متجر الكتروني", "تصميم متجر سلة", "تصميم متاجر سلة", "انشاء متجر سلة", "تصميم متجر زد", "انشاء متجر زد", "فتح متجر الكتروني", "تصميم متاجر الكترونية", "تكلفة انشاء متجر الكتروني"],
});

const exclusions = [
  "اشتراك سلة أو زد، ويُدفع للمنصة مباشرة",
  "الدومين والقوالب والتطبيقات المدفوعة",
  "رسوم بوابات الدفع وشركات الشحن",
  "تصميم الشعار والهوية",
  "برمجة قالب أو متجر من الصفر",
  "إدارة الطلبات والمخزون والإعلانات",
];

const processSteps = [
  ["نحدد", "نشاطك ومنتجاتك وبلدك، ثم المنصة والباقة التي تكفيك."],
  ["نجهز", "الواجهة والأقسام والمنتجات والدفع والشحن والسياسات."],
  ["نجرّب", "نشتري من متجرك كعميل على الجوال، ونصلح ما يعطّل الطلب."],
  ["نسلّم", "نشرح لك الإدارة، ونبقى معك خلال مدة الدعم في باقتك."],
];

const fitFor = [
  "تبيع عبر إنستجرام أو واتساب وتضيع منك الطلبات.",
  "لديك منتجات جاهزة وتريد متجرًا مرتبًا قبل الموسم.",
  "فتحت متجرًا على سلة أو زد وتوقفت في منتصف الإعداد.",
  "تجهز لحملة إعلانية وتحتاج متجرًا يقيس مصدر كل طلب.",
];

const faqs = [
  ["كم تكلفة إنشاء متجر إلكتروني؟", "تجهيز المتجر لدى ديوانك بثلاث باقات، لكل منها سعر واحد يظهر في الصفحة بعملة بلدك. ويضاف إليه ما تدفعه للمنصة مباشرة، مثل اشتراكها إن اخترت خطة مدفوعة، والدومين، وأي قالب أو تطبيق مدفوع."],
  ["هل أختار سلة أم زد؟", "كلتاهما منصة سعودية لها خطة مجانية وخطط مدفوعة، وتناسب أغلب المتاجر. نختار معك حسب منتجاتك وبلدك وطرق الدفع والشحن والأنظمة التي تحتاج ربطها."],
  ["هل تكفي الخطة المجانية في المنصة؟", "يمكنك أن تبدأ بها. لكن مزايا مثل الدفع بالبطاقات والدومين الخاص وبعض أدوات التتبع قد تحتاج خطة مدفوعة. نخبرك بالخطة المناسبة لباقتك قبل أن تدفع."],
  ["ماذا أحتاج لتفعيل الدفع في المتجر؟", "تطلب المنصة توثيق المتجر ببياناتك وحسابك البنكي. في سلة مثلًا يوثّق الفرد السعودي متجره بوثيقة العمل الحر، وتوثّق المؤسسة أو الشركة متجرها بالسجل التجاري. نرشدك إلى المطلوب، والموافقة قرار المنصة."],
  ["كم يستغرق إنشاء المتجر؟", "من 5 إلى 14 يوم عمل حسب الباقة، بعد استلام المنتجات والصور والأسعار واعتماد الاتجاه. مراجعة المنصة لتوثيق متجرك لها وقتها المنفصل."],
  ["ماذا أجهز قبل البدء؟", "اسم المتجر والشعار إن وُجد، وصور المنتجات وأسعارها وكمياتها، وسياسة الشحن والاستبدال التي تريدها. إذا كانت صورك ضعيفة فباقة الانطلاقة تشمل 6 صور، ويمكن طلب تصوير المنتجات وحده."],
  ["من يملك المتجر بعد التسليم؟", "أنت. تفتح الحساب باسمك وبريدك، وتمنحنا صلاحية موظف نعمل بها ثم تلغيها بعد التسليم. لا نحتاج كلمة مرورك."],
  ["هل تبرمجون متجرًا من الصفر؟", "ليس ضمن هذه الباقات. نعمل على قوالب سلة وزد ونخصصها لهويتك. إذا احتجت متجرًا مبرمجًا أو تكاملات خاصة، فهو مشروع مخصص يُحدَّد نطاقه قبل التسعير."],
  ["هل تديرون المتجر بعد التسليم؟", "الباقة تجهيز وتسليم مع شرح ودعم محدد المدة. إدارة الطلبات والمخزون والإعلانات الشهرية خارجها، ويمكن الاتفاق على التسويق كخدمة منفصلة."],
  ["هل تضمنون المبيعات؟", "لا. المبيعات تعتمد على المنتج والسعر والتسويق. نلتزم بمتجر واضح يعمل فيه الطلب من البداية إلى النهاية، وبتتبع يخبرك من أين جاء كل طلب في باقتي البيع والانطلاقة."],
];

export default function OnlineStoreOffer() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": serviceId(path),
        name: "إنشاء وتصميم متجر إلكتروني على سلة وزد",
        description: "تجهيز متجر إلكتروني على منصة سلة أو زد: تخصيص القالب، رفع المنتجات، ربط الدفع والشحن، صفحات السياسات، وتجربة طلب كامل قبل التسليم.",
        serviceType: ["إنشاء متجر إلكتروني", "تصميم متجر سلة", "تصميم متجر زد"],
        provider: { "@id": organizationId },
        areaServed: servedMarkets,
        url: `${siteUrl}${path}`,
        offers: planOrder.map((key) => ({
          "@type": "Offer",
          name: planCopy.ar.plans[key].message,
          price: String(resolveCurrentOfferPrice(planPrice[key], null).amount),
          priceCurrency: "SAR",
          availability: "https://schema.org/InStock",
          url: `${siteUrl}${path}#plan-${key}`,
        })),
      },
      { "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "العروض", item: `${siteUrl}/offers` },
          { "@type": "ListItem", position: 3, name: "إنشاء متجر إلكتروني", item: `${siteUrl}${path}` },
        ],
      },
    ],
  };

  return (
    <main data-sales={sharedFrameEnabled ? "online-store" : undefined} className="inner-page offers-page st-page os-page">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={true} guide={storeGuide.ar} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="st-hero" aria-labelledby="os-title">
        <div className="st-head">
          <div>
            <h1 id="os-title">إنشاء متجر إلكتروني<br/><em>على سلة أو زد، جاهز لأول طلب</em></h1>
            <p className="st-price-line">ثلاث باقات تبدأ من <InlineOfferPrice offerKey="store-start" />، والتسليم من 5 إلى 14 يوم عمل.</p>
          </div>
          <div className="st-lead">
            <p>اكتب اسم متجرك، وخذ منتجًا من الرف، وأتمم الطلب كما سيفعل عميلك. نحن نجهز الواجهة والمنتجات والدفع والشحن.</p>
            <CrmOfferActions enabled={crmVisible} locale="ar" offer="online-store"><StoreOrderLink locale="ar" id="order-cta" className="button primary offer-consultation-cta" label="ابدأ متجرك" /></CrmOfferActions>
          </div>
        </div>
        <StoreStage locale="ar" />
      </section>

      <section id="order-panel" className="os-plans" aria-labelledby="os-plans-title">
        <div className="st-facing">
          <h2 id="os-plans-title">ثلاث باقات،<br/>ولكل باقة سعر واحد</h2>
          <p>الفرق في عدد المنتجات وما نكتبه ونقيسه لك. نؤكد النطاق والسعر قبل أن تدفع.</p>
        </div>
        <StorePlans locale="ar" />
      </section>

      <section className="offer-deliverables os-compare" aria-labelledby="os-compare-title">
        <div>
          <h2 id="os-compare-title">قارن الباقات بندًا بندًا</h2>
          <StoreCompareTable locale="ar" />
        </div>
        <div className="os-out">
          <h3>خارج سعر الباقات</h3>
          <ul>{exclusions.map((item) => <li key={item}>{item}</li>)}</ul>
          <h3>المتجر باسمك من أول يوم</h3>
          <p>تفتح الحساب باسمك وتوثقه ببياناتك، ونعمل نحن بصلاحية موظف تلغيها بعد التسليم. راجع <a href="https://help.salla.sa/article/verifying-your-new-store-in-saudi-arabia/ig4b4l5hc542j4bcd2tp82bz" target="_blank" rel="noopener noreferrer">متطلبات توثيق المتجر في سلة</a>.</p>
          <p>بعض المزايا، مثل الدفع بالبطاقات والتتبع، تعتمد على خطتك في المنصة. ديوانك جهة مستقلة عن سلة وزد.</p>
        </div>
      </section>

      <section className="st-process" aria-labelledby="os-process-title">
        <div className="st-facing">
          <h2 id="os-process-title">من قائمة منتجاتك إلى أول طلب</h2>
          <p>يبدأ العدّ بعد استلام المنتجات والصور والأسعار واعتماد الاتجاه.</p>
        </div>
        <ol>{processSteps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="st-fit" aria-labelledby="os-fit-title">
        <div>
          <h2 id="os-fit-title">الباقات مناسبة لك إذا كنت</h2>
          <p className="os-fit-link">تقدم خدمة وليس منتجات؟ <Link href="/offers/small-business-website">موقع الشركة</Link> يكفيك. وتحتاج متجرًا مبرمجًا من الصفر؟ راجع <Link href="/website-design#custom-project">المشروع المخصص</Link>.</p>
        </div>
        <ul>{fitFor.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <OfferClientProof review="bithan" locale="ar" />

      <section className="shell offer-faq">
        <div className="offer-faq-head"><h2>أسئلة شائعة عن إنشاء المتجر</h2></div>
        <div className="offer-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section id="order-final" className="shell offer-final-cta">
        <h2>أرسل لنا ما تبيعه<br/><em>ونرشح لك الباقة</em></h2>
        <p>اكتب نشاطك وعدد منتجاتك، ونخبرك بالمنصة والباقة المناسبة قبل أن تدفع.</p>
        <CrmOfferActions enabled={crmVisible} locale="ar" offer="online-store"><StoreOrderLink locale="ar" className="button primary offer-consultation-cta" label="ابدأ متجرك" /></CrmOfferActions>
        <div className="os-links"><Link href="/offers/ai-product-photography">تصوير منتجات متجرك</Link><Link href="/offers/brand-naming">اختيار اسم المتجر</Link><Link href="/offers/visual-identity">شعار وهوية</Link><Link href="/offers/whatsapp-automation-starter">أتمتة واتساب</Link><Link href="/offers">جميع العروض</Link></div>
      </section>

      <StoreSticky locale="ar" watchIds={["order-cta", "store-stage", "order-panel", "order-final", "order-footer"]} />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
