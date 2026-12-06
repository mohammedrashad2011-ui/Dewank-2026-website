import { PromotionalPrice, PromotionalDeadline } from "../../../../(ar)/offers/promotional-price";
import { PackageWhatsAppCta } from "../../../../(ar)/offers/ai-product-photography/package-cta";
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

const faqs = [
  ["Does the product in the images stay accurate?", "Yes. We aim to keep the shape, label and colours of your product as they appear in your photos. The approach is tested on a real product before launch. We do not add details that are not in your photos; if we need another angle, we ask for it."],
  ["Do I need to ship my product?", "No. The whole process runs remotely from your smartphone photos and product details."],
  ["Are the examples real client work?", "No. The current examples are concept projects for fictional brands. Fidelity testing on real products is completed before launch."],
  ["How long does delivery take?", "Estimated two to seven business days, depending on the package, once materials are received and the direction is approved."],
];

export default function AiProductPhotographyEnPreview() {
  return (
    <main className="inner-page offers-page aipp-page" dir="ltr" lang="en">
      <Header />
      <div className="aipp-preview-banner" role="note">
        Internal preview — prices are provisional and not published
      </div>

      <section className="aipp-hero" aria-labelledby="aipp-title-en">
        <div className="aipp-hero-copy">
          <p className="aipp-eyebrow">Remote product photography</p>
          <h1 id="aipp-title-en">Your product. Reimagined.</h1>
          <p className="aipp-lede">
            Send your smartphone photos and we turn your product into a commercial scene with the light, depth and atmosphere your brand deserves, without shipping or a studio.
          </p>
          <a className="aipp-cta" href="#aipp-packages-en">Choose a package</a>
        </div>
        <figure className="aipp-stage" aria-label="Illustrative scene">
          <div className="aipp-frame aipp-frame-back" data-placeholder="Virtual studio backdrop — image in production" />
          <div className="aipp-frame aipp-frame-mid" data-placeholder="Midground environment — image in production" />
          <div className="aipp-frame aipp-frame-front" data-placeholder="Hero product — image in production" />
        </figure>
      </section>

      <section className="aipp-section aipp-story" aria-labelledby="aipp-story-title-en">
        <h2 id="aipp-story-title-en">From the light of a phone to the light of your brand</h2>
        <p>Your phone photo tells people what the product is. The scene tells them why it matters.</p>
        <p>We start with what you already have: simple smartphone shots. Then we bring the light in slowly, add depth and place the product in an environment your customers can picture.</p>
      </section>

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
        <p className="aipp-note">The example is a concept coffee pouch for a fictional brand. The &ldquo;before&rdquo; frame is a simulated illustration, not a real phone photo, and the &ldquo;after&rdquo; is an illustrative scene. The pair will be replaced with approved real images after the fidelity test on a real product.</p>
        <div className="aipp-compare">
          <div className="aipp-frame" data-placeholder="Coffee pouch — before (simulated illustration) — in production" />
          <div className="aipp-frame aipp-frame-after" data-placeholder="Coffee pouch — commercial result — in production" />
        </div>
      </section>

      <section id="aipp-packages-en" className="aipp-section" aria-labelledby="aipp-packages-title-en">
        <h2 id="aipp-packages-title-en">Packages</h2>
        <div className="aipp-note">Preview prices only. <PromotionalDeadline offerKey="ai-photo-essential" locale="en" /></div>
        <div className="aipp-packages">
          <article className="aipp-package">
            <h3>Essential Studio</h3>
            <p>One product, 5 finished images, one creative direction, one revision round.</p>
            <PromotionalPrice offerKey="ai-photo-essential" locale="en" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-essential" name="Essential Studio" locale="en" />
          </article>
          <article className="aipp-package aipp-package-featured">
            <h3>Signature Studio</h3>
            <p>Up to two products, 12 finished images, three directions, two revision rounds.</p>
            <PromotionalPrice offerKey="ai-photo-signature" locale="en" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-signature" name="Signature Studio" locale="en" />
          </article>
          <article className="aipp-package">
            <h3>Campaign Studio</h3>
            <p>Up to four products, 25 finished images, five directions, two revision rounds.</p>
            <PromotionalPrice offerKey="ai-photo-campaign" locale="en" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-campaign" name="Campaign Studio" locale="en" />
          </article>
        </div>
        <p className="aipp-note">Finished images are distinct from resized variants. Scope, sizes and timing are confirmed after the fidelity test.</p>
      </section>

      <section className="aipp-section" aria-labelledby="aipp-faq-en">
        <h2 id="aipp-faq-en">Questions</h2>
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
