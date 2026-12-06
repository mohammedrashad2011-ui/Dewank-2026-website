import { PromotionalPrice, PromotionalDeadline } from "../promotional-price";
import { createMetadata } from "../../../lib/seo";
import type { Metadata } from "next";
import { Footer, Header } from "../../../components/site-shell";
import { PackageWhatsAppCta } from "./package-cta";
import "../offers-page.css";
import "./ai-product-photography.css";

// PREVIEW ONLY. Not linked from navigation, hub or sitemap, and excluded from indexing until the owner approves
// prices, scope and the real-product fidelity test. Prices here are provisional (see docs/projects/ai-product-photography).
export const metadata: Metadata = {
  ...createMetadata({
    title: "تصوير منتجات بالذكاء الاصطناعي | استوديو ديوانك الافتراضي",
    description: "تصوير منتجاتك تجاريًا دون شحن ودون زيارة استوديو: أرسل صور هاتفك، ونبني لك بيئة تصوير احترافية تهدف إلى الحفاظ على شكل المنتج وملصقاته.",
    path: "/offers/ai-product-photography",
  }),
  robots: { index: false, follow: false },
};

const steps = [
  ["أرسل صور منتجك", "من هاتفك، من 4 إلى 6 زوايا، مع شعارك ومعلومات المنتج."],
  ["نبني الاتجاه الفني", "نحدد الإضاءة والبيئة والعمق والجو الذي يناسب علامتك."],
  ["نولّد المشاهد ونفحصها", "نتحقق من الشكل والملصق والشعار والألوان قبل أي تسليم."],
  ["تستلم الصور الجاهزة", "صيغ مناسبة للمتجر والسوشال، مع طلب صور إضافية عند الحاجة."],
];

const faqs = [
  ["هل المنتج نفسه يظهر في الصور؟", "نعمل على الحفاظ على شكل المنتج وملصقاته وألوانه كما تظهر في صورك، ولا نضيف تفاصيل لم تظهر فيها. إذا احتجنا زاوية إضافية نطلبها منك. ويُختبر ذلك على منتج حقيقي قبل إطلاق الخدمة."],
  ["هل أحتاج شحن المنتج؟", "لا. كل شيء يتم عن بُعد بصور الهاتف ومعلومات المنتج."],
  ["هل هذه صور حقيقية من عملاء؟", "الأمثلة الحالية مشاريع توضيحية لعلامات مفترضة، وليست أعمال عملاء. اختبار الدقة على منتجك الحقيقي يتم قبل إطلاق الخدمة."],
  ["كم يستغرق التسليم؟", "تقديرًا: بين 2 و7 أيام عمل حسب الباقة، بعد استلام المواد واعتماد الاتجاه."],
];

export default function AiProductPhotographyPreview() {
  return (
    <main className="inner-page offers-page aipp-page" dir="rtl" lang="ar">
      <Header />
      <div className="aipp-preview-banner" role="note">
        نسخة معاينة داخلية — الأسعار مبدئية ولم تُنشر بعد
      </div>

      <section className="aipp-hero" aria-labelledby="aipp-title">
        <div className="aipp-hero-copy">
          <p className="aipp-eyebrow">تصوير منتجات عن بُعد</p>
          <h1 id="aipp-title">منتجك يستحق أن يُرى بشكل مختلف.</h1>
          <p className="aipp-lede">
            أرسل صور هاتفك، ونحوّل منتجك إلى مشهد تجاري بإضاءة وعمق وأجواء تليق بعلامتك — دون شحن ودون استوديو.
          </p>
          <a className="aipp-cta" href="#aipp-packages">اختر باقتك</a>
        </div>
        <figure className="aipp-stage" aria-label="مشهد توضيحي">
          <div className="aipp-frame aipp-frame-back" data-placeholder="خلفية الاستوديو الافتراضي — صورة قيد الإنتاج" />
          <div className="aipp-frame aipp-frame-mid" data-placeholder="البيئة المتوسطة — صورة قيد الإنتاج" />
          <div className="aipp-frame aipp-frame-front" data-placeholder="المنتج الأمامي — صورة قيد الإنتاج" />
        </figure>
      </section>

      <section className="aipp-section aipp-story" aria-labelledby="aipp-story-title">
        <h2 id="aipp-story-title">من ضوء الهاتف إلى ضوء العلامة</h2>
        <p>صورة الهاتف تقول ما هو المنتج. المشهد يقول لماذا يهمّ.</p>
        <p>نبدأ بما تملكه: صور بسيطة من هاتفك. ثم نفتح الضوء ببطء، ونضيف العمق والبيئة، حتى يظهر المنتج في المكان الذي يتخيله عملاؤك: هادئًا وواضحًا.</p>
      </section>

      <section className="aipp-section" aria-labelledby="aipp-how">
        <h2 id="aipp-how">كيف يعمل</h2>
        <ol className="aipp-steps">
          {steps.map(([title, body]) => (
            <li key={title}><strong>{title}</strong><span>{body}</span></li>
          ))}
        </ol>
      </section>

      <section className="aipp-section aipp-before-after" aria-labelledby="aipp-transform">
        <h2 id="aipp-transform">من صورة الهاتف إلى مشهد تجاري</h2>
        <p className="aipp-note">المثال هنا كيس قهوة مفترض. الحالة «قبل» محاكاة توضيحية وليست صورة هاتف حقيقية، والنتيجة مشهد توضيحي. سيُستبدل الزوج بصور حقيقية مُعتمدة بعد اختبار الدقة على منتج فعلي.</p>
        <div className="aipp-compare">
          <div className="aipp-frame" data-placeholder="كيس قهوة — قبل (محاكاة توضيحية) — قيد الإنتاج" />
          <div className="aipp-frame aipp-frame-after" data-placeholder="كيس قهوة — النتيجة التجارية — قيد الإنتاج" />
        </div>
      </section>

      <section id="aipp-packages" className="aipp-section" aria-labelledby="aipp-packages-title">
        <h2 id="aipp-packages-title">الباقات</h2>
        <div className="aipp-note">الأسعار للمعاينة فقط. <PromotionalDeadline offerKey="ai-photo-essential" /></div>
        <div className="aipp-packages">
          <article className="aipp-package">
            <h3>Essential Studio</h3>
            <p>منتج واحد، 5 صور نهائية، اتجاه إبداعي واحد، مراجعة واحدة.</p>
            <PromotionalPrice offerKey="ai-photo-essential" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-essential" name="Essential Studio" />
          </article>
          <article className="aipp-package aipp-package-featured">
            <h3>Signature Studio</h3>
            <p>حتى منتجين، 12 صورة نهائية، 3 اتجاهات، مراجعتان.</p>
            <PromotionalPrice offerKey="ai-photo-signature" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-signature" name="Signature Studio" />
          </article>
          <article className="aipp-package">
            <h3>Campaign Studio</h3>
            <p>حتى 4 منتجات، 25 صورة نهائية، 5 اتجاهات، مراجعتان.</p>
            <PromotionalPrice offerKey="ai-photo-campaign" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-campaign" name="Campaign Studio" />
          </article>
        </div>
        <p className="aipp-note">الصور النهائية تختلف عن النسخ المُعاد تحجيمها. الباقات والمقاسات والمدد تُحدد بعد الاختبار التجريبي.</p>
      </section>

      <section className="aipp-section" aria-labelledby="aipp-faq">
        <h2 id="aipp-faq">أسئلة شائعة</h2>
        <dl className="aipp-faq">
          {faqs.map(([q, a]) => (
            <div key={q}><dt>{q}</dt><dd>{a}</dd></div>
          ))}
        </dl>
      </section>

      <Footer />
    </main>
  );
}
