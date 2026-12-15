import { offerGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import SalesTools from "@/app/components/sculpted/sales-tools";
import { PromotionalPrice, PromotionalDeadline } from "../promotional-price";
import { createMetadata } from "../../../lib/seo";
import type { Metadata } from "next";
import { Footer, Header } from "../../../components/site-shell";
import { PackageWhatsAppCta } from "./package-cta";
import { HeroVideo } from "./hero-video";
import { CinematicSequence } from "./cinematic/CinematicSequence";
import "../offers-page.css";
import "./ai-product-photography.css";

// Public offer page. Indexable, listed in the offers hub and in the sitemap (activation approved 2026-12-09).
// Fidelity wording: we work to preserve product identity, subject to source-image quality and production review.
export const metadata: Metadata = {
  ...createMetadata({
    title: "تصوير المنتجات التجاري عن بُعد | ديوانك",
    description: "أرسل صور هاتفك ونبني لك مشهدًا تجاريًا يحرص على الحفاظ على هوية منتجك: شكله وملصقه وألوانه، دون شحن ودون زيارة استوديو.",
    path: "/offers/ai-product-photography",
  }),
};

const heroVideoSources = [
  { src: "/offers/ai-product-photography/dewank-hero-motion-coffee-1280.webm", type: "video/webm" },
  { src: "/offers/ai-product-photography/dewank-hero-motion-coffee-1280.mp4", type: "video/mp4" },
];

const steps = [
  ["أرسل صور منتجك", "من 4 إلى 6 زوايا بهاتفك، مع شعارك ومعلومات المنتج."],
  ["نحدد الاتجاه الفني", "الإضاءة والبيئة والعمق والجو الذي يناسب علامتك."],
  ["نبني المشاهد ونفحصها", "نراجع الشكل والملصق والشعار والألوان على صورك الأصلية قبل أي تسليم."],
  ["تستلم الصور", "بصيغ جاهزة للمتجر والسوشال، وزاوية إضافية عند الحاجة."],
];

const portraitScenes = [
  { src: "dewank-demo-coffee-editorial-portrait", alt: "كيس قهوة على ورق رملي مع ثلاث حبات بن في خط مائل", caption: "هدوء تحريري" },
  { src: "dewank-demo-coffee-lifestyle-portrait", alt: "كيس قهوة على كاونتر حجري بجانب مُقطّرة قهوة في ضوء الصباح", caption: "ضوء الصباح" },
  { src: "dewank-demo-fragrance-seasonal-winter", alt: "زجاجة عطر على خشب قديم بجانب فانوس مضاء تحت سماء صحراء ليلية", caption: "ليالي الشتاء" },
  { src: "dewank-demo-skincare-lifestyle-portrait", alt: "سيروم للعناية بالبشرة مع علبته وكوب ماء على رخام بضوء نافذة ناعم", caption: "نعومة الضوء" },
];

const packageBest = [
  "الأنسب: منتج واحد مميز",
  "الأنسب: الإطلاقات والحملات الموسمية",
  "الأنسب: الكتالوج الكامل",
];

const faqs = [
  ["هل المنتج نفسه يظهر في الصور؟", "نعمل على الحفاظ على هوية منتجك: شكله وملصقه وشعاره وألوانه كما تظهر في صورك، ولا نضيف تفاصيل منتج لم تظهر في صورك، وأي فرق نجده في المراجعة نصححه قبل التسليم. ودقة النتيجة تعتمد على جودة الصور التي ترسلها، ويخضع كل تسليم لمراجعة إنتاج قبل اعتماده. وإذا احتجنا زاوية إضافية طلبناها منك."],
  ["هل أحتاج شحن المنتج؟", "لا. كل شيء يتم عن بُعد بصور الهاتف ومعلومات المنتج."],
  ["ما الصور المعروضة في هذه الصفحة؟", "صور استعراضية من إنتاج استوديو ديوانك الإبداعي، أُنجزت بأساليب رقمية بدعم من أدوات الذكاء الاصطناعي، تعرض أساليب إخراج مختلفة: الإضاءة والتكوين والأجواء. وهي ليست نتائج عميل بعينه. أما صور منتجك فتبدأ بفحص دقة على منتجك نفسه، من الشكل والملصق والشعار والألوان."],
  ["ماذا أستلم، ومتى؟", "صور نهائية لمنتجك في مشاهد تجارية تُنشأ رقميًا انطلاقًا من صور هاتفك، بعدد الصور والصيغ وجولات المراجعة المذكورة في كل باقة. التسليم تقديرًا بين 2 و7 أيام عمل بعد استلام المواد واعتماد الاتجاه."],
];

export default function AiProductPhotographyPreview() {
  return (
    <main data-sales={sharedFrameEnabled ? "ai-product-photography" : undefined} className="inner-page offers-page aipp-page" dir="rtl" lang="ar">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={true} guide={offerGuide("ai-product-photography", true)} />}

      <link rel="preload" as="image" type="image/webp" fetchPriority="high" media="(max-width: 899px)" imageSrcSet="/offers/ai-product-photography/dewank-hero-portrait-640.webp 640w, /offers/ai-product-photography/dewank-hero-portrait-941.webp 941w" imageSizes="100vw" />
      <link rel="preload" as="image" type="image/webp" fetchPriority="high" media="(min-width: 900px)" imageSrcSet="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp 1280w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1672.webp 1672w" imageSizes="100vw" />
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
          <h1 id="aipp-title">منتجك يستحق أن يُرى بشكل مختلف.</h1>
          <p className="aipp-lede">
            أرسل صور هاتفك، ونبني منها مشهدًا تجاريًا بإضاءة وعمق يليقان بعلامتك. دون شحن ودون استوديو.
          </p>
          <a className="aipp-cta" href="#aipp-packages">اختر باقتك</a>
        </div>
      </section>

      <p className="aipp-sr-only">
        تصوير تجاري لمنتجاتك عن بُعد من استوديو ديوانك: ترسل من 4 إلى 6 صور من هاتفك، ونبني مشهدًا يحرص على الحفاظ على هوية المنتج وشكله وملصقه وألوانه، مع مراجعة إنتاج قبل التسليم. تتوفر ثلاث باقات هي Essential Studio وSignature Studio وCampaign Studio، والتسليم تقديرًا بين 2 و7 أيام عمل.
      </p>

      <CinematicSequence
        headline="من ضوء الهاتف إلى مشهد يخصّ علامتك"
        headlineId="aipp-cinematic-title"
        captions={["الضجيج الذي يحيط بمنتجك", "نُزيل ما لا يخصّ المنتج", "ما يبقى هو المنتج"]}
        cta={{ label: "اختر باقتك", href: "#aipp-packages" }}
      />

      <section className="aipp-section aipp-how" aria-labelledby="aipp-how">
        <div className="aipp-how-intro">
          <h2 id="aipp-how">صورة الهاتف تقول ما هو المنتج. المشهد يقول لماذا يهمّ.</h2>
        </div>
        <ol className="aipp-steps">
          {steps.map(([title, body]) => (
            <li key={title}><strong>{title}</strong><span>{body}</span></li>
          ))}
        </ol>
      </section>

      <section className="aipp-section aipp-showcase" aria-labelledby="aipp-showcase-title">
        <h2 id="aipp-showcase-title">نفس المنتج، أجواء مختلفة</h2>
        <div className="aipp-pair">
          <figure>
            <picture>
              <source type="image/webp" srcSet="/offers/ai-product-photography/dewank-demo-coffee-before-simulated-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-before-simulated-1280.webp 1280w" sizes="(min-width: 900px) 46vw, 100vw" />
              <img src="/offers/ai-product-photography/dewank-demo-coffee-before-simulated-1280.webp" width={1672} height={941} alt="كيس قهوة على مكتب بإضاءة يومية عادية" loading="lazy" decoding="async" />
            </picture>
            <figcaption>الصورة الأولية</figcaption>
          </figure>
          <figure>
            <picture>
              <source type="image/webp" srcSet="/offers/ai-product-photography/dewank-develop-after-640.webp 640w, /offers/ai-product-photography/dewank-develop-after-1280.webp 1280w" sizes="(min-width: 900px) 46vw, 100vw" />
              <img src="/offers/ai-product-photography/dewank-develop-after-1280.webp" width={1672} height={941} alt="كيس قهوة مع شعاع ضوء دافئ على رخام أسود" loading="lazy" decoding="async" />
            </picture>
            <figcaption>الرؤية الإبداعية</figcaption>
          </figure>
        </div>
        <div className="aipp-gallery">
          {portraitScenes.map((s) => (
            <figure key={s.src} className="aipp-gallery-card">
              <picture>
                <source type="image/webp" srcSet={`/offers/ai-product-photography/${s.src}-640.webp 640w, /offers/ai-product-photography/${s.src}-1122.webp 1122w`} sizes="(min-width: 900px) 22vw, 46vw" />
                <img src={`/offers/ai-product-photography/${s.src}-640.webp`} width={640} height={800} alt={s.alt} loading="lazy" decoding="async" />
              </picture>
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="aipp-packages" className="aipp-section aipp-pack-section" aria-labelledby="aipp-packages-title">
        <h2 id="aipp-packages-title">الباقات</h2>
        <div className="aipp-note"><PromotionalDeadline offerKey="ai-photo-essential" /></div>
        <div className="aipp-packages">
          <article className="aipp-package">
            <h3>Essential Studio</h3>
            <p className="aipp-package-best">{packageBest[0]}</p>
            <p className="aipp-package-scope">منتج واحد، 5 صور نهائية، اتجاه إبداعي واحد، مراجعة واحدة.</p>
            <PromotionalPrice offerKey="ai-photo-essential" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-essential" name="Essential Studio" />
          </article>
          <article className="aipp-package aipp-package-featured">
            <h3>Signature Studio <span className="aipp-package-tag">الموصى بها</span></h3>
            <p className="aipp-package-best">{packageBest[1]}</p>
            <p className="aipp-package-scope">حتى منتجين، 12 صورة نهائية، 3 اتجاهات، مراجعتان.</p>
            <PromotionalPrice offerKey="ai-photo-signature" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-signature" name="Signature Studio" />
          </article>
          <article className="aipp-package">
            <h3>Campaign Studio</h3>
            <p className="aipp-package-best">{packageBest[2]}</p>
            <p className="aipp-package-scope">حتى 4 منتجات، 25 صورة نهائية، 5 اتجاهات، مراجعتان.</p>
            <PromotionalPrice offerKey="ai-photo-campaign" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-campaign" name="Campaign Studio" />
          </article>
        </div>
        <p className="aipp-note">الصور النهائية تختلف عن النسخ المُعاد تحجيمها. الباقات والمقاسات والمدد تُحدد بعد مراجعة صورك وفحص اتجاه العمل.</p>
      </section>

      <section className="aipp-section aipp-faq-section" aria-labelledby="aipp-faq">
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

      <section className="aipp-final" aria-labelledby="aipp-final-title">
        <div className="aipp-final-inner">
          <h2 id="aipp-final-title">جاهز لصورة تليق بمنتجك؟</h2>
          <p className="aipp-note">أرسل صور منتجك واحصل على توصية بالباقة المناسبة. تُؤكَّد الأسعار قبل البدء.</p>
          <PackageWhatsAppCta placement="closing_band" offerKey="ai-photo-signature" name="Signature Studio" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
