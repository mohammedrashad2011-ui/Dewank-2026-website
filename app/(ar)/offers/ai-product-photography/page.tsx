import { offerGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import SalesTools from "@/app/components/sculpted/sales-tools";
import { PromotionalPrice, PromotionalDeadline } from "../promotional-price";
import { createMetadata, organizationId, servedMarkets, siteUrl } from "../../../lib/seo";
import type { Metadata } from "next";
import { Footer, Header } from "../../../components/site-shell";
import { PackageWhatsAppCta } from "./package-cta";
import { DirectionsExplorer } from "./directions-explorer";
import { FromPrice } from "./from-price";
import { HeroVideo } from "./hero-video";
import { PackageHelper } from "./package-helper";
import { PhotoSticky } from "./photo-sticky";
import { ProductStudio } from "./product-studio";
import { ShotGuide } from "./shot-guide";
import { StudioCompare } from "./studio-compare";
import { photoSchema } from "./photo-schema";
import { CinematicSequence } from "./cinematic/CinematicSequence";
import "../offers-page.css";
import "./ai-product-photography.css";

// Public offer page. Indexable, listed in the offers hub and in the sitemap (activation approved 2026-12-09).
// Fidelity wording: we work to preserve product identity, subject to source-image quality and production review.
export const metadata: Metadata = {
  ...createMetadata({
    title: "تصوير منتجات احترافي من صور جوالك | ديوانك",
    description: "أرسل صور منتجك من الجوال ونحوّلها إلى صور تجارية لمتجرك وإعلاناتك: عطور وعناية وقهوة وتمور ومجوهرات وعبايات. دون شحن ودون استوديو، بباقات واضحة.",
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

const packageBest = [
  "الأنسب: منتج واحد مميز",
  "الأنسب: الإطلاقات والحملات الموسمية",
  "الأنسب: الكتالوج الكامل",
];

const faqs = [
  ["هل المنتج نفسه يظهر في الصور؟", "نعمل على الحفاظ على هوية منتجك: شكله وملصقه وشعاره وألوانه كما تظهر في صورك، ولا نضيف تفاصيل منتج لم تظهر في صورك، وأي فرق نجده في المراجعة نصححه قبل التسليم. ودقة النتيجة تعتمد على جودة الصور التي ترسلها، ويخضع كل تسليم لمراجعة إنتاج قبل اعتماده. وإذا احتجنا زاوية إضافية طلبناها منك."],
  ["كم أسعار تصوير المنتجات لدى ديوانك؟", "السعر يتحدد بعدد المنتجات والصور والاتجاهات. باقة Essential Studio لمنتج واحد و5 صور، وSignature Studio لمنتج أو منتجين و12 صورة، وCampaign Studio حتى 4 منتجات و25 صورة. يظهر سعر كل باقة بعملة بلدك في قسم الباقات، ويُؤكَّد قبل البدء."],
  ["ما الفرق بين هذه الخدمة واستوديو تصوير المنتجات؟", "في الاستوديو تشحن المنتج أو تحضره، ويُصوَّر أمام ديكور وإضاءة حقيقية. هنا يبقى المنتج عندك وترسل صوره من جوالك، ونبني حوله مشهدًا رقميًا بمساعدة أدوات الذكاء الاصطناعي ثم نراجعه. إذا كنت تحتاج أشخاصًا يستخدمون المنتج أو صورة توثيقية من دون أي مشهد مضاف، فالاستوديو أنسب لك."],
  ["ما طرق تصوير المنتجات للمتاجر الإلكترونية؟", "ثلاث طرق شائعة: أن تصوّر بنفسك بالجوال قرب ضوء نافذة، أو تحجز استوديو ومصور منتجات، أو تبدأ من صور جوالك ويُبنى المشهد رقميًا كما في هذه الخدمة. كثير من المتاجر يجمع بينها: صورة واضحة للمنتج في صفحته، وصورة بمشهد للواجهة والإعلان."],
  ["هل صور الجوال تكفي فعلًا؟", "نعم إذا كانت واضحة. نحتاج من 4 إلى 6 لقطات في ضوء جيد يظهر فيها الشكل والملصق من أكثر من زاوية. وإذا كانت صورة لا تكفي نخبرك بأي زاوية تعيد تصويرها."],
  ["ما أنواع المنتجات المناسبة؟", "العطور ومنتجات العناية والقهوة والتمور وعلب الهدايا والمجوهرات والعبايات، وكل منتج له شكل أو عبوة ثابتة. القطع الشفافة واللامعة مثل الزجاج والذهب تحتاج زوايا أكثر. وإذا أردت ظهور أشخاص في الصورة فاذكر ذلك قبل اختيار الباقة."],
  ["هل تصلح الصور لمتجر سلة أو زد؟", "الصور تُسلَّم بصيغ جاهزة للمتجر والسوشال. اكتب لنا اسم منصتك والمقاسات التي تطلبها قبل البدء، ونؤكد لك ما تشمله باقتك."],
  ["هل أحتاج شحن المنتج؟", "لا. كل شيء يتم عن بُعد بصور الهاتف ومعلومات المنتج."],
  ["ما الصور المعروضة في هذه الصفحة؟", "صور استعراضية من إنتاج استوديو ديوانك الإبداعي، أُنجزت بأساليب رقمية بدعم من أدوات الذكاء الاصطناعي، تعرض أساليب إخراج مختلفة: الإضاءة والتكوين والأجواء. وصور الجوال المعروضة في المقارنة محاكاة. وهي ليست نتائج عميل بعينه. أما صور منتجك فتبدأ بفحص دقة على منتجك نفسه، من الشكل والملصق والشعار والألوان."],
  ["ماذا أستلم، ومتى؟", "صور نهائية لمنتجك في مشاهد تجارية تُنشأ رقميًا انطلاقًا من صور هاتفك، بعدد الصور والصيغ وجولات المراجعة المذكورة في كل باقة. التسليم تقديرًا بين 2 و7 أيام عمل بعد استلام المواد واعتماد الاتجاه."],
];

const schema = photoSchema({
  locale: "ar",
  url: `${siteUrl}/offers/ai-product-photography`,
  name: "تصوير منتجات عن بُعد من صور الجوال",
  description: "صور تجارية للمنتجات تُبنى رقميًا انطلاقًا من صور الجوال، مع مراجعة إنتاج قبل التسليم، من دون شحن المنتج أو زيارة استوديو.",
  provider: organizationId,
  areaServed: servedMarkets,
  faqs,
  crumbs: [["الرئيسية", siteUrl], ["العروض", `${siteUrl}/offers`], ["تصوير المنتجات", `${siteUrl}/offers/ai-product-photography`]],
});

export default function AiProductPhotographyPreview() {
  return (
    <main data-sales={sharedFrameEnabled ? "ai-product-photography" : undefined} className="inner-page offers-page aipp-page" dir="rtl" lang="ar">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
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
          <h1 id="aipp-title">تصوير منتجات احترافي من صور جوالك</h1>
          <p className="aipp-lede">
            أرسل صور منتجك، ونبني حوله مشهدًا تجاريًا بإضاءة وعمق يليقان بعلامتك. دون شحن ودون استوديو.
          </p>
          <a className="aipp-cta" href="#aipp-packages">اختر باقتك</a>
          <p className="aipp-hero-price">الباقات تبدأ من <FromPrice locale="ar" /></p>
        </div>
      </section>

      <section className="aipp-section aipp-answer" aria-label="الخدمة باختصار">
        <p>
          تصوير المنتجات عن بُعد من ديوانك يحوّل صور جوالك إلى صور تجارية لمتجرك وحساباتك. ترسل من 4 إلى 6 صور، ونبني حول منتجك مشهدًا رقميًا بمساعدة أدوات الذكاء الاصطناعي، يحرص على شكله وملصقه وألوانه.
        </p>
        <ul>
          <li>مراجعة إنتاج قبل كل تسليم</li>
          <li>ثلاث باقات، من منتج واحد حتى أربعة</li>
          <li>التسليم تقديرًا بين 2 و7 أيام عمل</li>
        </ul>
      </section>

      <CinematicSequence
        headline="من ضوء الهاتف إلى مشهد يخصّ علامتك"
        headlineId="aipp-cinematic-title"
        captions={["الضجيج الذي يحيط بمنتجك", "نُزيل ما لا يخصّ المنتج", "ما يبقى هو المنتج"]}
        cta={{ label: "اختر باقتك", href: "#aipp-packages" }}
      />

      <ProductStudio locale="ar" />

      <DirectionsExplorer locale="ar" packagesHref="#aipp-packages" />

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

      <ShotGuide locale="ar" />

      <section id="aipp-packages" className="aipp-section aipp-pack-section" aria-labelledby="aipp-packages-title">
        <h2 id="aipp-packages-title">باقات وأسعار تصوير المنتجات</h2>
        <p className="aipp-pack-intro">تبدأ الباقات من <FromPrice locale="ar" />، ويتغير السعر حسب عدد المنتجات والصور والاتجاهات.</p>
        {sharedFrameEnabled && <PackageHelper locale="ar" />}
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

      <StudioCompare locale="ar" />

      <section className="aipp-section aipp-faq-section" aria-labelledby="aipp-faq">
        <h2 id="aipp-faq">أسئلة شائعة عن تصوير المنتجات</h2>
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
          <h2 id="aipp-final-title">منتجك يستحق أن يُرى بشكل مختلف</h2>
          <p className="aipp-note">أرسل صور منتجك واحصل على توصية بالباقة المناسبة. تُؤكَّد الأسعار قبل البدء.</p>
          <PackageWhatsAppCta placement="closing_band" offerKey="ai-photo-signature" name="Signature Studio" />
        </div>
      </section>

      <PhotoSticky locale="ar" packagesHref="#aipp-packages" />
      <Footer />
    </main>
  );
}
