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
import { OfferGuide, OfferMicro, OfferSample } from "../offer-extras";
import { offerExtras } from "../offer-extras-data";
import { InlineOfferPrice } from "../inline-offer-price";
import { Footer, Header } from "../../../components/site-shell";
import { createMetadata, organizationId, siteUrl, servedMarkets } from "../../../lib/seo";
import { InstagramUpgradeSticky, InstagramUpgradeWhatsApp } from "./localized-instagram-upgrade";
import { OfferClientProof } from "../offer-client-proof";
import "../offers-page.css";
import "../offer-trust.css";
import "./instagram-upgrade.css";

const title = "تطوير حساب انستقرام خلال 14 يوم";
const description = "باقة تطوير حساب إنستجرام خلال 14 يوم: مراجعة الحساب، تحسين البايو والـCTA، الهايلايتس، محاور المحتوى، 6 تصميمات وخطة تنفيذ بسعر واضح.";

export const metadata: Metadata = createMetadata({
  title: "تطوير حساب انستقرام: بايو وهايلايت وتصميم 6 منشورات | ديوانك",
  description,
  path: "/offers/instagram-14-day-upgrade",
  keywords: ["بايو انستقرام", "هايلايت انستقرام", "تصميم انستقرام", "تطوير حساب انستقرام", "تحسين حساب انستقرام", "تطوير بروفايل انستقرام", "إدارة انستقرام السعودية", "بايو انستقرام احترافي", "خطة محتوى انستقرام", "تصميم انستقرام للشركات"],
});

const deliverables = [
  ["مراجعة الحساب", "نفحص البايو، الصورة، الرابط، الهايلايتس، شكل الجريد، وضوح العرض ومسار العميل من أول زيارة."],
  ["تحسين البايو والـCTA", "نعيد صياغة التعريف ودعوة الإجراء ليعرف الزائر من أنت، ماذا تقدم، وما الخطوة التالية."],
  ["محاور محتوى واضحة", "نحدد 3–5 محاور محتوى تناسب نشاطك وتوازن بين الثقة، الخبرة، الطلب والتفاعل."],
  ["ترتيب الهايلايتس", "نقترح الهيكل والأسماء والترتيب والمحتوى الأساسي للهايلايتس المهمة."],
  ["توجه بصري للحساب", "نحدد اتجاهًا بصريًا عمليًا للألوان والعناوين وأنواع المنشورات حتى يظهر الحساب بصورة متماسكة."],
  ["6 تصميمات تطبيقية", "نصمم 6 منشورات كنقطة انطلاق فعلية للتوجه الجديد، مع نصوص مختصرة مناسبة لكل منشور."],
  ["خطة 14 يومًا", "خطة تنفيذ قصيرة تحدد ما ينشر وما يتم تحسينه خلال أسبوعين بدل ترك الحساب بعد التعديل دون مسار."],
  ["مراجعة ختامية", "نراجع التطبيق في نهاية الفترة ونرسل ملاحظات التطوير التالية بحسب حالة الحساب."],
];

const faqs = [
  ["هل هذه إدارة حساب لمدة 14 يومًا؟", "لا. هي باقة تطوير مركزة للحساب خلال 14 يومًا: نراجع ونحسن ونبني اتجاهًا وخطة ونماذج تنفيذ. الإدارة اليومية والنشر المستمر خدمة منفصلة."],
  ["هل تشمل 6 تصميمات؟", "نعم، تشمل 6 تصميمات تطبيقية تعكس الاتجاه المقترح للحساب. أي كمية إضافية من المحتوى تُسعّر بشكل منفصل أو عبر باقة المحتوى الشهرية."],
  ["هل تشمل تصوير أو ريلز؟", "لا. التصوير وإنتاج الفيديو والريلز غير مشمولين في هذه الباقة، ويمكن إضافتهم حسب الحاجة."],
  ["هل تشمل الإعلانات؟", "لا. الإعلانات وإدارة الحملات خدمة مستقلة. هذه الباقة تركز على تجهيز الحساب نفسه ليكون أوضح وأقوى عند زيارة العميل له."],
  ["هل تناسب حسابًا جديدًا تمامًا؟", "إذا كان الحساب لم يبدأ بعد ولا توجد عليه بنية أو محتوى، فباقة إطلاق حساب جديد تكون أنسب. هذه الباقة موجهة أساسًا لحساب قائم يحتاج إعادة ترتيب وتطوير."],
  ["متى تبدأ مدة الـ14 يومًا؟", "تبدأ بعد استلام صلاحية الوصول أو المواد المطلوبة واعتماد المعلومات الأساسية عن النشاط والجمهور والخدمة."],
];

const allFaqs = [...faqs, ...offerExtras.ar.instagram.faqs];

export default function Instagram14DayUpgradeOffer() {
  const url = `${siteUrl}/offers/instagram-14-day-upgrade`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "باقة تطوير حساب إنستجرام خلال 14 يوم",
        description,
        serviceType: ["Instagram Profile Optimization", "Social Media Content Strategy", "Social Media Design"],
        provider: { "@id": organizationId },
        areaServed: servedMarkets,
        offers: { "@type": "Offer", price: String(resolveCurrentOfferPrice("instagram-14-day-upgrade", null).amount), priceCurrency: "SAR", availability: "https://schema.org/InStock", url },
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
          { "@type": "ListItem", position: 3, name: "تطوير حساب إنستجرام خلال 14 يوم", item: url },
        ],
      },
    ],
  };

  return (
    <main data-sales={sharedFrameEnabled ? "instagram-14-day-upgrade" : undefined} className="inner-page offers-page oe-page instagram-upgrade-page">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={true} guide={offerGuide("instagram-14-day-upgrade", true)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="shell offer-detail-hero instagram-upgrade-hero">
        <div>
          <div className="offer-availability"><span className="offer-spots-available"><i aria-hidden="true" /><strong>14</strong> يوم تطوير مركز</span></div>
          <h1>تطوير حساب انستقرام<br/><em>بايو وهايلايت و6 تصميمات في 14 يومًا</em></h1>
          <p>نرتب حساب إنستجرام من الداخل للخارج: البايو، دعوة الإجراء، الهايلايتس، محاور المحتوى، الاتجاه البصري، ثم نعطيك 6 تصميمات وخطة تنفيذ لمدة 14 يومًا.</p>
          <div className="oe-hero-actions">
            <p className="oe-price">باقة 14 يومًا من <InlineOfferPrice offerKey="instagram-14-day-upgrade" /></p>
            <InstagramUpgradeWhatsApp id="order-hero" className="button primary offer-consultation-cta" label="طوّر حسابك" />
            <OfferMicro offer="instagram" locale="ar" />
          </div>
          <div className="instagram-upgrade-answer" aria-label="الإجابة المختصرة">
            <b>الإجابة المختصرة</b>
            <span>هذه الباقة لحساب قائم يحتاج وضوحًا وشكلًا أكثر احترافية، وليست إدارة يومية للحساب ولا باقة محتوى شهر كامل.</span>
          </div>
        </div>
        <aside className="offer-price-panel dp-pilot-panel instagram-upgrade-price-panel">
          <small>باقة تطوير لمدة 14 يومًا</small>
          <PromotionalPrice offerKey="instagram-14-day-upgrade" decisionLayout />
          <ul className="dp-pilot-benefits"><li>مراجعة شاملة</li><li>6 تصميمات</li><li>خطة 14 يومًا</li></ul>
          
          <InstagramUpgradeWhatsApp id="order-cta" className="button primary offer-consultation-cta" label="طوّر حسابك" />
          <PromotionalDeadline offerKey="instagram-14-day-upgrade" />
          <div className="dp-pilot-secondary"><details className="dp-pilot-exclusions"><summary>تفاصيل النطاق وما لا تشمله الباقة</summary><p>سعر الباقة يشمل التطوير والنماذج والخطة فقط. لا يشمل الإعلانات أو التصوير أو الإدارة اليومية المستمرة.</p></details></div>
        </aside>
      </section>

      <section className="shell instagram-upgrade-proof">
        <div className="instagram-upgrade-proof-copy">
          <span className="section-label">أين تكون المشكلة؟</span>
          <h2>الزائر يدخل الحساب<br/>ويقرر خلال ثوانٍ</h2>
          <p>لو الرسالة غير واضحة، البايو لا يقول ماذا تقدم، الهايلايتس عشوائية والجريد بلا اتجاه، قد تخسر العميل قبل أن يقرأ أي منشور. الباقة تعيد ترتيب هذه النقاط كرحلة واحدة.</p>
        </div>
        <div className="instagram-profile-card" aria-label="تصور مبسط قبل وبعد تطوير الحساب">
          <div className="instagram-profile-top"><span>Instagram Profile</span><small>14-Day Upgrade</small></div>
          <div className="instagram-profile-head"><i>DW</i><div><b>اسم واضح للنشاط</b><span>وصف مختصر + قيمة + دعوة للإجراء</span></div></div>
          <div className="instagram-profile-highlights"><span>الخدمات</span><span>النتائج</span><span>الأسئلة</span><span>تواصل</span></div>
          <div className="instagram-profile-grid">{Array.from({ length: 6 }).map((_, index) => <i key={index} />)}</div>
        </div>
      </section>

      <OfferSample offer="instagram" locale="ar" />

      <section className="shell offer-deliverables instagram-upgrade-deliverables">
        <div><span className="section-label">ماذا تستلم؟</span><h2>ليس تعديلًا شكليًا<br/>بل إعادة ترتيب للحساب</h2><p>كل عنصر في الباقة له دور محدد في جعل الحساب أوضح وأسهل في التصفح واتخاذ القرار.</p></div>
        <div className="deliverable-list">{deliverables.map(([item, text]) => <article className="deliverable-item" key={item}><b>{item}</b><p>{text}</p></article>)}</div>
      </section>

      <section className="shell instagram-upgrade-fit">
        <div className="instagram-upgrade-fit-head"><span className="section-label">هل تناسبك؟</span><h2>مناسبة لحساب قائم<br/>وليس مشروعًا يبدأ من الصفر</h2></div>
        <div className="offer-fit-grid">
          <article className="offer-fit-card good"><h3>مناسبة لك إذا</h3><ul><li>الحساب موجود لكن شكله غير منظم</li><li>البايو والرسالة غير واضحين</li><li>لا تعرف ماذا تنشر أو كيف ترتب المحتوى</li><li>تحتاج اتجاهًا عمليًا قبل الإدارة الشهرية</li></ul></article>
          <article className="offer-fit-card limits"><h3>اختر خدمة أخرى إذا</h3><ul><li>تحتاج إدارة ونشرًا طوال الشهر</li><li>الحساب جديد تمامًا ولم يتم إطلاقه بعد</li><li>تحتاج تصويرًا أو ريلز بكميات كبيرة</li><li>هدفك الأساسي تشغيل إعلانات مدفوعة</li></ul></article>
        </div>
      </section>

      <section className="shell instagram-upgrade-process">
        <div className="instagram-upgrade-process-head"><span className="section-label">الـ14 يومًا</span><h2>نراجع. نرتب. نصمم. نثبت الاتجاه</h2></div>
        <div className="instagram-upgrade-process-grid">
          <article><b>اليوم 1–3</b><h3>تشخيص الحساب</h3><p>مراجعة الحساب والجمهور والعرض والمنافسين، وتحديد نقاط الخلل والأولوية.</p></article>
          <article><b>اليوم 4–6</b><h3>ترتيب البروفايل</h3><p>البايو، CTA، الهايلايتس ومحاور المحتوى والتوجه البصري الأساسي.</p></article>
          <article><b>اليوم 7–11</b><h3>التطبيق العملي</h3><p>تصميم 6 منشورات تعكس الاتجاه الجديد وتوضح كيف يستمر الحساب بصريًا ومحتوائيًا.</p></article>
          <article><b>اليوم 12–14</b><h3>الخطة والمراجعة</h3><p>تسليم خطة التنفيذ ومراجعة التعديلات الأساسية وتحديد الخطوة التالية للحساب.</p></article>
        </div>
      </section>

      <section className="shell offer-confidence instagram-upgrade-confidence">
        <div><span className="section-label">حدود الباقة</span><h2>واضحة من البداية</h2></div>
        <div className="offer-confidence-grid">
          <article><b>تشمل</b><p>مراجعة الحساب، تحسين البايو والـCTA، تنظيم الهايلايتس، محاور المحتوى، توجه بصري، 6 تصميمات، خطة 14 يومًا ومراجعة ختامية.</p></article>
          <article><b>لا تشمل</b><p>إدارة يومية، نشر مستمر، الرد على التعليقات والرسائل، إعلانات مدفوعة، تصوير، ريلز، مؤثرين أو إنتاج محتوى شهري كامل.</p></article>
          <article><b>قبل البدء</b><p>نحتاج رابط الحساب، وصف النشاط والخدمات، السوق المستهدف، الهوية إن وجدت، وأي حسابات تراها مرجعًا مناسبًا.</p></article>
        </div>
      </section>

      <OfferClientProof review="bithan" locale="ar" />

      <OfferGuide offer="instagram" locale="ar" />

      <section className="shell offer-faq">
        <div className="offer-faq-head"><span className="section-label">أسئلة شائعة</span><h2>قبل أن تبدأ</h2></div>
        <div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section id="order-final" className="shell offer-final instagram-upgrade-final">
        <div><small>14 DAY INSTAGRAM UPGRADE</small><h2>خلي أول زيارة للحساب<br/><em>تقول إنك مرتب وجاهز</em></h2><p>لو الحساب قائم لكنه لا يعكس مستوى مشروعك، هذه نقطة بداية مركزة قبل أن تدفع على محتوى أكثر أو إعلانات أكثر.</p></div>
        <CrmOfferActions enabled={crmVisible} locale="ar" offer="instagram-14-day-upgrade"><InstagramUpgradeWhatsApp className="button primary offer-consultation-cta" label="طوّر حسابك" /></CrmOfferActions>
        <div className="instagram-upgrade-links"><Link href="/offers/30-day-content-package">تحتاج محتوى شهر كامل؟</Link><Link href="/services/social-media-content">تحتاج إدارة سوشيال ميديا مستمرة؟</Link></div>
      </section>

      <InstagramUpgradeSticky watchIds={["order-hero", "order-cta", "order-final", "order-footer"]} />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
