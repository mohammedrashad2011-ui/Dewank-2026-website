import { PromotionalPrice, PromotionalDeadline } from "../../../../(ar)/offers/promotional-price";
import { PackageWhatsAppCta } from "../../../../(ar)/offers/ai-product-photography/package-cta";
import { DevelopStage } from "../../../../(ar)/offers/ai-product-photography/develop-stage";
import { HeroVideo } from "../../../../(ar)/offers/ai-product-photography/hero-video";
import { CinematicSequence } from "../../../../(ar)/offers/ai-product-photography/cinematic/CinematicSequence";
import { enMetadata } from "../../_en/metadata";
import { Footer } from "../../_en/parity/footer";
import { Header } from "../../_en/parity/header";
import "../../../../(ar)/offers/offers-page.css";
import "../../../../(ar)/offers/ai-product-photography/ai-product-photography.css";
import "../../_en/parity/service-pages.en.css";
import "../../_en/styles/hide-arabic-widgets.css";

// PREVIEW ONLY. Indexing follows enMetadata (noindex until the English launch is approved). Prices are provisional.
export const metadata = {
  ...enMetadata(
  "AI Product Photography | Dewank Virtual Studio",
  "Commercial product photography without shipping or a studio visit. Send smartphone photos; we build an art-directed scene that keeps your product, packaging and label accurate.",
  "/en/offers/ai-product-photography",
  ),
  robots: { index: false, follow: false },
};

const heroVideoSources = [
  { src: "/offers/ai-product-photography/dewank-hero-motion-coffee-1280.webm", type: "video/webm" },
  { src: "/offers/ai-product-photography/dewank-hero-motion-coffee-1280.mp4", type: "video/mp4" },
];

const steps = [
  ["Send your product photos", "Four to six smartphone shots from different angles, plus your logo and product details."],
  ["We set the art direction", "Lighting, environment, depth and mood chosen for your brand."],
  ["We create and check", "Shape, label, logo and colour are verified before anything is delivered."],
  ["You receive finished images", "Formats for your store and social channels. Extra angles are requested when needed."],
];

const portraitScenes = [
  { src: "dewank-demo-coffee-editorial-portrait", alt: "Coffee pouch on handmade sand paper with three beans on a diagonal", caption: "Quiet editorial" },
  { src: "dewank-demo-coffee-lifestyle-portrait", alt: "Coffee pouch on a stone counter beside a pour-over dripper in morning light", caption: "Your morning" },
  { src: "dewank-demo-fragrance-seasonal-winter", alt: "Perfume bottle on weathered wood beside a lit lantern under a night desert sky", caption: "Winter night fragrance" },
  { src: "dewank-demo-skincare-lifestyle-portrait", alt: "Skincare serum with its box and a glass of water on stone in soft window light", caption: "Skincare, softly lit" },
];

const packageMeta = [
  { best: "Best for: a single hero product" },
  { best: "Best for: launches and seasonal campaigns" },
  { best: "Best for: a full catalogue" },
];

const faqs = [
  ["Does the product in the images stay accurate?", "Yes. We keep the shape, label and colours of your product as they appear in your photos. We do not add details that are not in your photos; if we need another angle, we ask for it. Every delivery is preceded by a fidelity check against your actual product."],
  ["Do I need to ship my product?", "No. The whole process runs remotely from your smartphone photos and product details."],
  ["What style do these images represent?", "Studio-directed examples of different commercial styles: light, composition and mood. What you receive for your product starts with a fidelity check on your own product, covering shape, label, logo and colour, before anything is delivered."],
  ["What do I receive and can I request changes?", "The package includes the finished images listed in its details, in formats suited to your store and social channels, and the number of revision rounds stated for that package."],
  ["How long does delivery take?", "Estimated two to seven business days, depending on the package, once materials are received and the direction is approved."],
];

export default function AiProductPhotographyEnPreview() {
  return (
    <main className="inner-page offers-page aipp-page" dir="ltr" lang="en">
      <Header />

      <link rel="preload" as="image" type="image/webp" fetchPriority="high" imageSrcSet="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp 1280w" imageSizes="100vw" />
      <section className="aipp-cine" aria-labelledby="aipp-title-en">
        <div className="aipp-cine-media" aria-hidden="true">
          <picture>
            <source media="(max-width: 899px)" type="image/webp" srcSet="/offers/ai-product-photography/dewank-hero-portrait-640.webp 640w, /offers/ai-product-photography/dewank-hero-portrait-941.webp 941w" sizes="100vw" />
            <source type="image/webp" srcSet="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp 1280w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1672.webp 1672w" sizes="100vw" />
            <img className="aipp-cine-img" src="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp" width={1672} height={941} alt="" fetchPriority="high" />
          </picture>
          <HeroVideo poster="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp" sources={heroVideoSources} />
        </div>
        <div className="aipp-cine-copy">
          <p className="aipp-eyebrow">Remote commercial studio</p>
          <h1 id="aipp-title-en">Your product deserves to be seen differently.</h1>
          <p className="aipp-lede">
            Send your smartphone photos and we turn your product into a commercial scene with the light, depth and atmosphere your brand deserves, without shipping or a studio.
          </p>
          <a className="aipp-cta" href="#aipp-packages-en">Choose a package</a>
        </div>
      </section>

      <p className="aipp-sr-only">
        AI product photography from the Dewank Virtual Studio: you send four to six smartphone photos, and we build a commercial scene that keeps your product&rsquo;s shape, label and colours accurate, with a fidelity check before delivery. Three packages are offered, Essential Studio, Signature Studio and Campaign Studio, with delivery estimated at two to seven business days.
      </p>

      <CinematicSequence
        eyebrow="From everyday shot to scene"
        headline="From a phone photo to a scene that is yours"
        headlineId="aipp-cinematic-title-en"
        captions={["The noise around your product", "We burn away what doesn’t belong", "What remains is the product"]}
        cta={{ label: "Choose your package", href: "#aipp-packages-en" }}
      />

      <section className="aipp-section aipp-story"aria-labelledby="aipp-story-title-en">
        <h2 id="aipp-story-title-en">From the light of a phone to the light of your brand</h2>
        <p>Your phone photo tells people what the product is. The scene tells them why it matters.</p>
        <p>What you just saw is the idea: the noise around the product falls away, and what is left is the product in a light built for it.</p>
        <p>We start with your smartphone photos, then build the light, depth and setting around them. We match the shape and label to your actual product, with a fidelity check before delivery.</p>
      </section>

      <figure className="aipp-interlude">
        <picture>
          <source type="image/webp" srcSet="/offers/ai-product-photography/dewank-demo-coffee-concept-liquid-earth-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-concept-liquid-earth-1280.webp 1280w" sizes="100vw" />
          <img src="/offers/ai-product-photography/dewank-demo-coffee-concept-liquid-earth-1280.webp" width={1672} height={941} alt="A stream of liquid coffee arcs across cracked desert clay toward the pouch" loading="lazy" />
        </picture>
        <figcaption className="aipp-concept-tag">Concept visual (illustrative)</figcaption>
      </figure>

      <section className="aipp-section" aria-labelledby="aipp-how-en">
        <h2 id="aipp-how-en">How it works</h2>
        <ol className="aipp-steps">
          {steps.map(([title, body]) => (
            <li key={title}><strong>{title}</strong><span>{body}</span></li>
          ))}
        </ol>
      </section>

      <section className="aipp-section aipp-before-after" aria-labelledby="aipp-transform-en">
        <DevelopStage
          eyebrow="From product to picture"
          headline="Same product. A different visual world."
          headlineId="aipp-transform-en"
          labels={{ input: "Original Presentation", output: "Creative Direction", disclosure: "Two visual treatments of the same product." }}
          inputAlt="A coffee pouch photographed on a desk in everyday light"
          outputAlt="A coffee pouch with a single warm light shaft on black marble"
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

      <section id="aipp-packages-en" className="aipp-section" aria-labelledby="aipp-packages-title-en">
        <h2 id="aipp-packages-title-en">Packages</h2>
        <div className="aipp-note"><PromotionalDeadline offerKey="ai-photo-essential" locale="en" /></div>
        <div className="aipp-packages">
          <article className="aipp-package">
            <h3>Essential Studio</h3>
            <p className="aipp-package-best">{packageMeta[0].best}</p>
            <p>One product, 5 finished images, one creative direction, one revision round.</p>
            <PromotionalPrice offerKey="ai-photo-essential" locale="en" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-essential" name="Essential Studio" locale="en" />
          </article>
          <article className="aipp-package aipp-package-featured">
            <span className="aipp-package-tag">Recommended</span>
            <h3>Signature Studio</h3>
            <p className="aipp-package-best">{packageMeta[1].best}</p>
            <p>Up to two products, 12 finished images, three directions, two revision rounds.</p>
            <PromotionalPrice offerKey="ai-photo-signature" locale="en" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-signature" name="Signature Studio" locale="en" />
          </article>
          <article className="aipp-package">
            <h3>Campaign Studio</h3>
            <p className="aipp-package-best">{packageMeta[2].best}</p>
            <p>Up to four products, 25 finished images, five directions, two revision rounds.</p>
            <PromotionalPrice offerKey="ai-photo-campaign" locale="en" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-campaign" name="Campaign Studio" locale="en" />
          </article>
        </div>
        <p className="aipp-note">Finished images are distinct from resized variants. Scope, sizes and timing are confirmed after your product&rsquo;s fidelity check.</p>
      </section>

      <section className="aipp-section" aria-labelledby="aipp-faq-en">
        <h2 id="aipp-faq-en">Questions</h2>
        <div className="aipp-faq">
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="aipp-section aipp-final" aria-labelledby="aipp-final-en">
        <h2 id="aipp-final-en">Ready for images that fit your product?</h2>
        <p className="aipp-note">Send your product photos and get a provisional recommendation for the right package. Prices are confirmed before we start.</p>
        <PackageWhatsAppCta offerKey="ai-photo-signature" name="Signature Studio" locale="en" />
      </section>

      <Footer />
    </main>
  );
}
