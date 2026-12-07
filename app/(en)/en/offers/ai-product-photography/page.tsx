import { PromotionalPrice, PromotionalDeadline } from "../../../../(ar)/offers/promotional-price";
import { PackageWhatsAppCta } from "../../../../(ar)/offers/ai-product-photography/package-cta";
import { DevelopStage } from "../../../../(ar)/offers/ai-product-photography/develop-stage";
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

const steps = [
  ["Send your product photos", "Four to six smartphone shots from different angles, plus your logo and product details."],
  ["We set the art direction", "Lighting, environment, depth and mood chosen for your brand."],
  ["We generate and check", "Shape, label, logo and colour are verified before anything is delivered."],
  ["You receive finished images", "Formats for your store and social channels. Extra angles are requested when needed."],
];

const portraitScenes = [
  { src: "dewank-demo-coffee-editorial-portrait", alt: "Concept coffee pouch on handmade sand paper with three beans on a diagonal", caption: "Quiet editorial" },
  { src: "dewank-demo-coffee-lifestyle-portrait", alt: "Concept coffee pouch on a stone counter with a pour-over dripper and morning light", caption: "Your morning" },
  { src: "dewank-demo-fragrance-seasonal-winter", alt: "Concept perfume bottle on weathered wood beside a lit lantern under a night desert sky", caption: "Winter night fragrance" },
  { src: "dewank-demo-skincare-lifestyle-portrait", alt: "Concept skincare serum with its box and a glass of water on stone in soft window light", caption: "Skincare lifestyle" },
];

const packageMeta = [
  { best: "Best for: a single hero product" },
  { best: "Best for: launches and seasonal campaigns" },
  { best: "Best for: a full catalogue" },
];

const faqs = [
  ["Does the product in the images stay accurate?", "Yes. We aim to keep the shape, label and colours of your product as they appear in your photos. The approach is tested on a real product before launch. We do not add details that are not in your photos; if we need another angle, we ask for it."],
  ["Do I need to ship my product?", "No. The whole process runs remotely from your smartphone photos and product details."],
  ["Are the examples real client work?", "What you get first: a fidelity check on your actual product, covering shape, label, logo and colour, before anything is delivered. The examples shown here are concept projects for fictional brands, not client work."],
  ["What do I receive and can I request changes?", "The package includes the finished images listed in its details, in formats suited to your store and social channels, and the number of revision rounds stated for that package."],
  ["How long does delivery take?", "Estimated two to seven business days, depending on the package, once materials are received and the direction is approved."],
];

export default function AiProductPhotographyEnPreview() {
  return (
    <main className="inner-page offers-page aipp-page" dir="ltr" lang="en">
      <Header />
      <div className="aipp-preview-banner" role="note">
        Internal preview — prices are provisional and not published
      </div>

      <section className="aipp-cine" aria-labelledby="aipp-title-en">
        <div className="aipp-cine-media" aria-hidden="true">
          <picture>
            <source type="image/webp" srcSet="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp 1280w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1672.webp 1672w" sizes="100vw" />
            <img className="aipp-cine-img" src="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp" width={1672} height={941} alt="" fetchPriority="high" />
          </picture>
          <video className="aipp-cine-video" autoPlay muted loop playsInline preload="none" poster="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp">
            <source src="/offers/ai-product-photography/dewank-hero-motion-coffee-1280.webm" type="video/webm" />
            <source src="/offers/ai-product-photography/dewank-hero-motion-coffee-1280.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="aipp-cine-copy">
          <p className="aipp-eyebrow">Remote product photography</p>
          <h1 id="aipp-title-en">Your product deserves to be seen differently.</h1>
          <p className="aipp-lede">
            Send your smartphone photos and we turn your product into a commercial scene with the light, depth and atmosphere your brand deserves, without shipping or a studio.
          </p>
          <a className="aipp-cta" href="#aipp-packages-en">Choose a package</a>
        </div>
        <span className="aipp-concept-tag aipp-cine-tag">Concept project / مشروع تجريبي</span>
      </section>

      <section className="aipp-section aipp-story" aria-labelledby="aipp-story-title-en">
        <h2 id="aipp-story-title-en">From the light of a phone to the light of your brand</h2>
        <p>Your phone photo tells people what the product is. The scene tells them why it matters.</p>
        <p>We start with what you already have: simple smartphone shots. Then we bring the light in slowly, add depth and place the product in an environment your customers can picture.</p>
      </section>

      <figure className="aipp-interlude">
        <picture>
          <source type="image/webp" srcSet="/offers/ai-product-photography/dewank-demo-coffee-concept-liquid-earth-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-concept-liquid-earth-1280.webp 1280w" sizes="100vw" />
          <img src="/offers/ai-product-photography/dewank-demo-coffee-concept-liquid-earth-1280.webp" width={1672} height={941} alt="Concept scene: a stream of liquid coffee arcs across cracked desert clay toward the pouch" loading="lazy" />
        </picture>
        <figcaption className="aipp-concept-tag">Concept project / مشروع تجريبي</figcaption>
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
        <h2 id="aipp-transform-en">From a phone photo to a commercial scene</h2>
        <p className="aipp-note">The example is a concept coffee pouch for a fictional brand. The input is a simulated phone photo; the output is an illustrative scene, not generated from that photo and not a client project. Fidelity testing on a real product is completed before launch.</p>
        <DevelopStage
          labels={{ input: "Input: simulated phone photo", output: "Concept output", disclosure: "The output is a concept scene for a fictional brand, not generated from this photo. The reveal is illustrative." }}
          inputAlt="Simulated phone photo of a concept coffee pouch on a desk in ordinary light"
          outputAlt="Concept scene: a coffee pouch with a single warm light shaft on black marble"
        />
        <div className="aipp-gallery">
          {portraitScenes.map((s) => (
            <figure key={s.src} className="aipp-gallery-card">
              <picture>
                <source type="image/webp" srcSet={`/offers/ai-product-photography/${s.src}-640.webp 640w, /offers/ai-product-photography/${s.src}-1122.webp 1122w`} sizes="(min-width: 900px) 30vw, 100vw" />
                <img src={`/offers/ai-product-photography/${s.src}-1122.webp`} width={1122} height={1402} alt={s.alt} loading="lazy" />
              </picture>
              <figcaption>{s.caption} · <span className="aipp-concept-tag">Concept project / مشروع تجريبي</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="aipp-packages-en" className="aipp-section" aria-labelledby="aipp-packages-title-en">
        <h2 id="aipp-packages-title-en">Packages</h2>
        <div className="aipp-note">Preview prices only. <PromotionalDeadline offerKey="ai-photo-essential" locale="en" /></div>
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
        <p className="aipp-note">Finished images are distinct from resized variants. Scope, sizes and timing are confirmed after the fidelity test.</p>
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
        <p className="aipp-note">Send your product photos and get a provisional recommendation for the right package. Prices stay provisional until the fidelity test is approved.</p>
        <PackageWhatsAppCta offerKey="ai-photo-signature" name="Signature Studio" locale="en" />
      </section>

      <Footer />
    </main>
  );
}
