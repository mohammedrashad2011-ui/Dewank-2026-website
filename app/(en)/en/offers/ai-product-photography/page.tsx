import { offerGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import SalesTools from "@/app/components/sculpted/sales-tools";
import { PromotionalPrice, PromotionalDeadline } from "../../../../(ar)/offers/promotional-price";
import { PackageWhatsAppCta } from "../../../../(ar)/offers/ai-product-photography/package-cta";
import { DirectionsExplorer } from "../../../../(ar)/offers/ai-product-photography/directions-explorer";
import { FromPrice } from "../../../../(ar)/offers/ai-product-photography/from-price";
import { HeroVideo } from "../../../../(ar)/offers/ai-product-photography/hero-video";
import { PackageHelper } from "../../../../(ar)/offers/ai-product-photography/package-helper";
import { PhotoSticky } from "../../../../(ar)/offers/ai-product-photography/photo-sticky";
import { ProductStudio } from "../../../../(ar)/offers/ai-product-photography/product-studio";
import { ShotGuide } from "../../../../(ar)/offers/ai-product-photography/shot-guide";
import { StudioCompare } from "../../../../(ar)/offers/ai-product-photography/studio-compare";
import { photoSchema } from "../../../../(ar)/offers/ai-product-photography/photo-schema";
import { organizationId, siteUrl } from "@/app/lib/seo";
import { CinematicSequence } from "../../../../(ar)/offers/ai-product-photography/cinematic/CinematicSequence";
import { enMetadata } from "../../_en/metadata";
import { Footer } from "../../_en/parity/footer";
import { Header } from "../../_en/parity/header";
import "../../../../(ar)/offers/offers-page.css";
import "../../../../(ar)/offers/ai-product-photography/ai-product-photography.css";
import "../../_en/parity/service-pages.en.css";
import "../../_en/styles/hide-arabic-widgets.css";

// Public offer page. Indexing follows enMetadata (indexable on the approved English launch, never on a preview build).
export const metadata = {
  ...enMetadata(
  "AI Product Photography for Ecommerce",
  "AI product photography from your phone photos: art-directed commercial scenes that work to preserve your product's shape, label and colours. No studio.",
  "/en/offers/ai-product-photography",
  ),
};

const heroVideoSources = [
  { src: "/offers/ai-product-photography/dewank-hero-motion-coffee-1280.webm", type: "video/webm" },
  { src: "/offers/ai-product-photography/dewank-hero-motion-coffee-1280.mp4", type: "video/mp4" },
];

const steps = [
  ["Send your product photos", "Four to six smartphone angles, plus your logo and product details."],
  ["We set the art direction", "The light, setting, depth and mood that suit your brand."],
  ["We build and check", "Shape, label, logo and colour are reviewed against your original photos before delivery."],
  ["You receive the images", "In formats ready for your store and social channels, with an extra angle when needed."],
];

const packageBest = [
  "Best for: a single hero product",
  "Best for: launches and seasonal campaigns",
  "Best for: a full catalogue",
];

const faqs = [
  ["Does the product in the images stay accurate?", "We work to preserve your product's identity: its shape, packaging, label, logo and colours as they appear in your photos. We do not add product details that are not in your photos; any discrepancy found in review is corrected before delivery. Accuracy depends on the quality of the photos you send, and every delivery goes through a production review before approval. If we need another angle, we ask you for it."],
  ["How much does product photography cost at Dewank?", "The price depends on the number of products, images and directions. Essential Studio covers one product and 5 images, Signature Studio up to two products and 12 images, and Campaign Studio up to four products and 25 images. The packages section shows each price in your currency, and it is confirmed before we start."],
  ["What is AI product photography for ecommerce?", "It turns smartphone photos of your product into art-directed commercial scenes created digitally with AI-assisted workflows. No shipping or studio visit is needed, and each delivery goes through a production review before approval."],
  ["How is this different from a product photography studio?", "With a studio you ship or bring the product, and it is photographed on a real set with real lighting. Here the product stays with you: you send phone photos, and we build a digital scene around it with AI-assisted workflows, then review it. If you need people using the product, or a documentary photo with no added scene, a studio is the better choice."],
  ["Are smartphone photos really enough?", "Yes, if they are clear. We need four to six shots in good light that show the shape and the label from more than one angle. If a photo is not enough, we tell you which angle to take again."],
  ["Which products does it suit?", "Perfume, skincare, coffee, dates and gift boxes, jewellery and abayas, and any product with a fixed shape or pack. Clear and shiny items such as glass and gold need more angles. If you want people in the image, tell us before you choose a package."],
  ["Can I use the images on Shopify, Salla or Zid?", "Images are delivered in formats ready for your store and social channels. Tell us your platform and the sizes it asks for before we start, and we confirm what your package includes."],
  ["Do I need to ship my product?", "No. The whole process runs remotely from your smartphone photos and product details."],
  ["What are the images on this page?", "Showcase images produced by the Dewank creative studio with digital, AI-assisted workflows, showing different art-direction styles: light, composition and mood. The phone photos in the comparison are simulated. They are not the results of a specific client. Your own images start with a fidelity check on your product, covering shape, label, logo and colour."],
  ["What do I receive, and when?", "Finished images of your product in commercial scenes created digitally from your smartphone photos, with the number of images, formats and revision rounds stated in each package. Delivery is estimated at two to seven business days once materials are received and the direction is approved."],
];

const schema = photoSchema({
  locale: "en",
  url: `${siteUrl}/en/offers/ai-product-photography`,
  name: "AI product photography from phone photos",
  description: "Commercial product images built digitally from smartphone photos, with a production review before delivery. No shipping and no studio visit.",
  provider: organizationId,
  areaServed: "Worldwide",
  faqs,
  crumbs: [["Home", `${siteUrl}/en`], ["Offers", `${siteUrl}/en/offers`], ["AI product photography", `${siteUrl}/en/offers/ai-product-photography`]],
});

export default function AiProductPhotographyEnPreview() {
  return (
    <main data-sales={sharedFrameEnabled ? "ai-product-photography" : undefined} id="main-content" className="inner-page offers-page aipp-page" dir="ltr" lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <Header />
      {sharedFrameEnabled && <SalesTools ar={false} guide={offerGuide("ai-product-photography", false)} />}

      <link rel="preload" as="image" type="image/webp" fetchPriority="high" media="(max-width: 899px)" imageSrcSet="/offers/ai-product-photography/dewank-hero-portrait-640.webp 640w, /offers/ai-product-photography/dewank-hero-portrait-941.webp 941w" imageSizes="100vw" />
      <link rel="preload" as="image" type="image/webp" fetchPriority="high" media="(min-width: 900px)" imageSrcSet="/offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1280.webp 1280w, /offers/ai-product-photography/dewank-demo-coffee-cinematic-hero-1672.webp 1672w" imageSizes="100vw" />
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
          <h1 id="aipp-title-en">AI product photography from your phone photos</h1>
          <p className="aipp-lede">
            Send photos of your product and we build a commercial scene around it, with light and depth that suit your brand. No shipping, no studio.
          </p>
          <a className="aipp-cta" href="#aipp-packages-en">Choose a package</a>
          <p className="aipp-hero-price">Packages from <FromPrice locale="en" /></p>
        </div>
      </section>

      <section className="aipp-section aipp-answer" aria-label="The service in short">
        <p>
          Remote product photography from Dewank turns your phone photos into commercial images for your store and social channels. You send four to six photos, and we build a digital scene around your product with AI-assisted workflows that work to preserve its shape, label and colours.
        </p>
        <ul>
          <li>Production review before every delivery</li>
          <li>Three packages, from one product to four</li>
          <li>Delivery estimated at two to seven business days</li>
        </ul>
      </section>

      <CinematicSequence
        headline="From a phone photo to a scene that is yours"
        headlineId="aipp-cinematic-title-en"
        captions={["The noise around your product", "We burn away what doesn’t belong", "What remains is the product"]}
        cta={{ label: "Choose your package", href: "#aipp-packages-en" }}
      />

      <ProductStudio locale="en" />

      <DirectionsExplorer locale="en" packagesHref="#aipp-packages-en" />

      <section className="aipp-section aipp-how" aria-labelledby="aipp-how-en">
        <div className="aipp-how-intro">
          <h2 id="aipp-how-en">Your phone photo shows what the product is. The scene shows why it matters.</h2>
        </div>
        <ol className="aipp-steps">
          {steps.map(([title, body]) => (
            <li key={title}><strong>{title}</strong><span>{body}</span></li>
          ))}
        </ol>
      </section>

      <ShotGuide locale="en" />

      <section id="aipp-packages-en" className="aipp-section aipp-pack-section" aria-labelledby="aipp-packages-title-en">
        <h2 id="aipp-packages-title-en">Product photography packages and prices</h2>
        <p className="aipp-pack-intro">Packages start from <FromPrice locale="en" />. The price depends on the number of products, images and directions.</p>
        {sharedFrameEnabled && <PackageHelper locale="en" />}
        <div className="aipp-note"><PromotionalDeadline offerKey="ai-photo-essential" locale="en" /></div>
        <div className="aipp-packages">
          <article className="aipp-package">
            <h3>Essential Studio</h3>
            <p className="aipp-package-best">{packageBest[0]}</p>
            <p className="aipp-package-scope">One product, 5 finished images, one creative direction, one revision round.</p>
            <PromotionalPrice offerKey="ai-photo-essential" locale="en" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-essential" name="Essential Studio" locale="en" />
          </article>
          <article className="aipp-package aipp-package-featured">
            <h3>Signature Studio <span className="aipp-package-tag">Recommended</span></h3>
            <p className="aipp-package-best">{packageBest[1]}</p>
            <p className="aipp-package-scope">Up to two products, 12 finished images, three directions, two revision rounds.</p>
            <PromotionalPrice offerKey="ai-photo-signature" locale="en" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-signature" name="Signature Studio" locale="en" />
          </article>
          <article className="aipp-package">
            <h3>Campaign Studio</h3>
            <p className="aipp-package-best">{packageBest[2]}</p>
            <p className="aipp-package-scope">Up to four products, 25 finished images, five directions, two revision rounds.</p>
            <PromotionalPrice offerKey="ai-photo-campaign" locale="en" decisionLayout />
            <PackageWhatsAppCta offerKey="ai-photo-campaign" name="Campaign Studio" locale="en" />
          </article>
        </div>
        <p className="aipp-note">Finished images are distinct from resized variants. Scope, sizes and timing are confirmed after we review your photos and the creative direction.</p>
      </section>

      <StudioCompare locale="en" />

      <section className="aipp-section aipp-faq-section" aria-labelledby="aipp-faq-en">
        <h2 id="aipp-faq-en">Product photography questions</h2>
        <div className="aipp-faq">
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="aipp-final" aria-labelledby="aipp-final-en">
        <div className="aipp-final-inner">
          <h2 id="aipp-final-en">Your product deserves to be seen differently</h2>
          <p className="aipp-note">Send your product photos and get a recommendation for the right package. Prices are confirmed before we start.</p>
          <PackageWhatsAppCta placement="closing_band" offerKey="ai-photo-signature" name="Signature Studio" locale="en" />
        </div>
      </section>

      <PhotoSticky locale="en" packagesHref="#aipp-packages-en" />
      <Footer />
    </main>
  );
}
