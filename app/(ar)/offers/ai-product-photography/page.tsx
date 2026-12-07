import { PromotionalPrice, PromotionalDeadline } from "../promotional-price";
import { createMetadata } from "../../../lib/seo";
import type { Metadata } from "next";
import { Footer, Header } from "../../../components/site-shell";
import { PackageWhatsAppCta } from "./package-cta";
import { DevelopStage } from "./develop-stage";
import { HeroVideo } from "./hero-video";
import { CinematicSequence } from "./cinematic/CinematicSequence";
import "../offers-page.css";
import "./ai-product-photography.css";

// PREVIEW ONLY. Not linked from navigation, hub or sitemap, and excluded from indexing until the owner approves
// prices, scope and the real-product fidelity test. Prices here are provisional (see docs/projects/ai-product-photography).
export const metadata: Metadata = {
  ...createMetadata({
    title: "تصوير منتجات بالذكاء الاصطناعي | استوديو ديوانك الافتراضي",
    description: "تصوير منتجاتك تجاريًا دون شحن ودون زيارة استوديو: أرسل صور هاتفك، ونبني لك مشهدًا تجاريًا يحافظ على شكل المنتج وملصقه وألوانه.",
    path: "/offers/ai-product-photography",
  }),
  robots: { index: false, follow: false },
};

const heroVideoSources = [
  { src: "/offers/ai-product-photography/dewank-hero-motion-coffee-1280.webm", type: "video/webm" },
  { src: "/offers/ai-product-photography/dewank-hero-motion-coffee-1280.mp4", type: "video/mp4" },
];

const steps = [
  ["أرسل صور منتجك", "من هاتفك، من 4 إلى 6 زوايا، مع شعارك ومعلومات المنتج."],
  ["نبني الاتجاه الفني", "نحدد الإضاءة والبيئة والعمق والجو الذي يناسب علامتك."],
  ["نصنع المشاهد ونفحصها", "نتحقق من الشكل والملصق والشعار والألوان قبل أي تسليم."],
  ["تستلم الصور الجاهزة", "صيغ مناسبة للمتجر والسوشال، مع طلب صور إضافية عند الحاجة."],
];

const portraitScenes = [
  { src: "dewank-demo-coffee-editorial-portrait", alt: "كيس قهوة على ورق رملي مع ثلاث حبات بن في خط مائل", caption: "هدوء تحريري" },
  { src: "dewank-demo-coffee-lifestyle-portrait", alt: "كيس قهوة على كاونتر حجري بجانب مُقطّرة قهوة في ضوء الصباح", caption: "صباحك" },
  { src: "dewank-demo-fragrance-seasonal-winter", alt: "زجاجة عطر على خشب قديم بجانب فانوس مضاء تحت سماء صحراء ليلية", caption: "عطر ليالي الشتاء" },
  { src: "dewank-demo-skincare-lifestyle-portrait", alt: "سيروم للعناية بالبشرة مع علبته وكوب ماء على رخام بضوء نافذة ناعم", caption: "عناية بالبشرة" },
];

const packageMeta = [
  { best: "الأنسب: منتج واحد مميز" },
  { best: "الأنسب: الإطلاقات والحملات الموسمية" },
  { best: "الأنسب: الكتالوج الكامل" },
];

const faqs = [
  ["هل المنتج نفسه يظهر في الصور؟", "نحافظ على شكل المنتج وملصقه وألوانه كما تظهر في صورك، ولا نضيف تفاصيل لم تظهر فيها. وإذا احتجنا زاوية إضافية طلبناها منك. ويسبق كل تسليم فحص دقة نطابق فيه النتيجة مع منتجك الفعلي."],
  ["هل أحتاج شحن المنتج؟", "لا. كل شيء يتم عن بُعد بصور الهاتف ومعلومات المنتج."],
  ["ما أسلوب الصور المعروضة هنا؟", "نماذج من إخراج الاستوديو لأساليب تصوير تجاري متنوعة: الإضاءة والتكوين والأجواء. ما تحصل عليه لمنتجك يبدأ بفحص دقة على منتجك نفسه، من الشكل والملصق والشعار والألوان، قبل أي تسليم."],
  ["ماذا أستلم وهل يمكن طلب تعديلات؟", "تشمل الباقة عدد الصور النهائية المذكور في تفاصيلها، بالصيغ المناسبة للمتجر والسوشال، وعدد جولات المراجعة المذكور في كل باقة."],
  ["كم يستغرق التسليم؟", "تقديرًا: بين 2 و7 أيام عمل حسب الباقة، بعد استلام المواد واعتماد الاتجاه."],
];

export default function AiProductPhotographyPreview() {
  return (
    <main className="inner-page offers-page aipp-page" dir="rtl" lang="ar">
      <Header />

      <link rel="preload" as="image" type="image/webp" fetchPriority="high" imageSrcSet="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp 1280w" imageSizes="100vw" />
      <section className="aipp-cine" aria-labelledby="aipp-title">
        <div className="aipp-cine-media" aria-hidden="true">
          <picture>
            <source media="(max-width: 899px)" type="image/webp" srcSet="/offers/ai-product-photography/dewank-hero-portrait-640.webp 640w, /offers/ai-product-photography/dewank-hero-portrait-941.webp 941w" sizes="100vw" />
            <source type="image/webp" srcSet="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp 1280w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1672.webp 1672w" sizes="100vw" />
            <img className="aipp-cine-img" src="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp" width={1672} height={941} alt="" fetchPriority="high" />
          </picture>
          <HeroVideo poster="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp" sources={heroVideoSources} />
        </div>
        <div className="aipp-cine-copy">
          <p className="aipp-eyebrow">استوديو تصوير تجاري عن بُعد</p>
          <h1 id="aipp-title">منتجك يستحق أن يُرى بشكل مختلف.</h1>
          <p className="aipp-lede">
            أرسل صور هاتفك، ونحوّل منتجك إلى مشهد تجاري بإضاءة وعمق وأجواء تليق بعلامتك — دون شحن ودون استوديو.
          </p>
          <a className="aipp-cta" href="#aipp-packages">اختر باقتك</a>
        </div>
      </section>

      <p className="aipp-sr-only">
        تصوير منتجات بالذكاء الاصطناعي من استوديو ديوانك الافتراضي: ترسل 4 إلى 6 صور من هاتفك، ونبني مشهدًا تجاريًا يحافظ على شكل المنتج وملصقه وألوانه، ونفحص الدقة قبل التسليم. تتوفر ثلاث باقات هي Essential Studio وSignature Studio وCampaign Studio، والتسليم تقديرًا بين 2 و7 أيام عمل.
      </p>

      <CinematicSequence
        eyebrow="من الصورة العادية إلى المشهد"
        headline="من ضوء الهاتف إلى مشهد يخصّ علامتك"
        headlineId="aipp-cinematic-title"
        captions={["الضجيج الذي يحيط بمنتجك", "نُزيل ما لا يخصّ المنتج", "ما يبقى هو المنتج"]}
        cta={{ label: "اختر باقتك", href: "#aipp-packages" }}
      />

      <section className="aipp-section aipp-story"aria-labelledby="aipp-story-title">
        <h2 id="aipp-story-title">من ضوء الهاتف إلى ضوء العلامة</h2>
        <p>صورة الهاتف تقول ما هو المنتج. المشهد يقول لماذا يهمّ.</p>
        <p>ما رأيته للتو هو الفكرة: يتراجع الضجيج حول المنتج، ويبقى المنتج وحده في ضوء صُنع له.</p>
        <p>نبدأ من صور هاتفك، ثم نبني حولها الضوء والعمق والبيئة. نطابق الشكل والملصق مع منتجك الفعلي، مع فحص دقة قبل التسليم.</p>
      </section>

      <figure className="aipp-interlude">
        <picture>
          <source type="image/webp" srcSet="/offers/ai-product-photography/dewank-demo-coffee-concept-liquid-earth-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-concept-liquid-earth-1280.webp 1280w" sizes="100vw" />
          <img src="/offers/ai-product-photography/dewank-demo-coffee-concept-liquid-earth-1280.webp" width={1672} height={941} alt="تيار من القهوة السائلة ينحني نحو الكيس فوق طين صحراوي متشقق" loading="lazy" />
        </picture>
        <figcaption className="aipp-concept-tag">مفهوم بصري (عمل توضيحي)</figcaption>
      </figure>

      <section className="aipp-section" aria-labelledby="aipp-how">
        <h2 id="aipp-how">كيف يعمل</h2>
        <ol className="aipp-steps">
          {steps.map(([title, body]) => (
            <li key={title}><strong>{title}</strong><span>{body}</span></li>
          ))}
        </ol>
      </section>

      <section className="aipp-section aipp-before-after" aria-labelledby="aipp-transform">
        <DevelopStage
          eyebrow="من الفكرة إلى الصورة"
          headline="نفس المنتج. عالم بصري مختلف."
          headlineId="aipp-transform"
          labels={{ input: "الصورة الأولية", output: "الرؤية الإبداعية", disclosure: "معالجتان بصريتان لمنتج واحد." }}
          inputAlt="كيس قهوة على مكتب بإضاءة يومية عادية"
          outputAlt="كيس قهوة مع شعاع ضوء دافئ على رخام أسود"
        />
        <div className="aipp-gallery">
          {portraitScenes.map((s) => (
            <figure key={s.src} className="aipp-gallery-card">
              <picture>
                <source type="image/webp" srcSet={`/offers/ai-product-photography/${s.src}-640.webp 640w, /offers/ai-product-photography/${s.src}-1122.webp 1122w`} sizes="(min-width: 900px) 30vw, 100vw" />
                <img src={`/offers/ai-product-photography/${s.src}-1122.webp`} width={1122} height={1402} alt={s.alt} loading="lazy" />
              </picture>
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="aipp-packages" className="aipp-section" aria-labelledby="aipp-packages-title">
        <h2 id="aipp-packages-title">الباقات</h2>
        <div className="aipp-note"><PromotionalDeadline offerKey="ai-photo-essential" /></div>
        <div className="aipp-packages">
          <article className="aipp-package">
            <h3>Essential Studio</h3>
            <p className="aipp-package-best">{packageMeta[0].best}</p>
            <p>منتج واحد، 5 صور نهائية، اتجاه إبداعي واحد، مراجعة واحدة.</p>
            <PromotionalPrice offerKey="ai-photo-essential" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-essential" name="Essential Studio" />
          </article>
          <article className="aipp-package aipp-package-featured">
            <span className="aipp-package-tag">الأكثر طلبًا</span>
            <h3>Signature Studio</h3>
            <p className="aipp-package-best">{packageMeta[1].best}</p>
            <p>حتى منتجين، 12 صورة نهائية، 3 اتجاهات، مراجعتان.</p>
            <PromotionalPrice offerKey="ai-photo-signature" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-signature" name="Signature Studio" />
          </article>
          <article className="aipp-package">
            <h3>Campaign Studio</h3>
            <p className="aipp-package-best">{packageMeta[2].best}</p>
            <p>حتى 4 منتجات، 25 صورة نهائية، 5 اتجاهات، مراجعتان.</p>
            <PromotionalPrice offerKey="ai-photo-campaign" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-campaign" name="Campaign Studio" />
          </article>
        </div>
        <p className="aipp-note">الصور النهائية تختلف عن النسخ المُعاد تحجيمها. الباقات والمقاسات والمدد تُحدد بعد فحص الدقة على منتجك.</p>
      </section>

      <section className="aipp-section" aria-labelledby="aipp-faq">
        <h2 id="aipp-faq">أسئلة شائعة</h2>
        <div className="aipp-faq">
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="aipp-section aipp-final" aria-labelledby="aipp-final-title">
        <h2 id="aipp-final-title">جاهز لصورة تليق بمنتجك؟</h2>
        <p className="aipp-note">أرسل صور منتجك واحصل على تقدير مبدئي للباقة المناسبة. تُؤكَّد الأسعار قبل البدء.</p>
        <PackageWhatsAppCta offerKey="ai-photo-signature" name="Signature Studio" />
      </section>

      <Footer />
    </main>
  );
}
