import { offerGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import SalesTools from "@/app/components/sculpted/sales-tools";
import { PromotionalPrice, PromotionalDeadline } from "@/app/(ar)/offers/promotional-price";
import { resolveCurrentOfferPrice } from "@/app/(ar)/offers/offer-pricing";
import "@/app/components/crm-contact-preview.css";
import { crmVisible } from "@/app/lib/crm/capture-mode";
import { CrmOfferActions } from "@/app/components/crm-offer-actions";
import Link from "next/link";
import { AdJourney } from "../../../../(ar)/offers/landing-page-package/ad-journey";
import { OfferGuide } from "../../../../(ar)/offers/offer-extras";
import { offerExtras } from "../../../../(ar)/offers/offer-extras-data";
import { OfferClientProof } from "../../../../(ar)/offers/offer-client-proof";
import { enMetadata } from "../../_en/metadata";
import { Footer } from "../../_en/parity/footer";
import { Header } from "../../_en/parity/header";
import { OfferPrice } from "../../_en/lib/localized-price";
import { EnOfferSticky } from "../offer-sticky-en";
import { whatsappHref } from "../../_en/lib/site";
// The Arabic landing page offer's layout and styles, reused unchanged. English-only direction and type overrides follow.
import "../../../../(ar)/offers/offers-page.css";
import "../../../../(ar)/offers/offer-trust.css";
import "../../../../(ar)/offers/landing-offer.css";
import "../../../../(ar)/offers/offer-studio.css";
import "../../../../(ar)/offers/landing-page-package/ad-journey.css";
import "../../_en/parity/service-pages.en.css";
import "../../_en/styles/hide-arabic-widgets.css";

const orderWatchIds = ["order-hero", "ad-journey", "order-cta", "order-final", "order-footer"];

export const metadata = enMetadata(
  "Landing Page Design Services: Copy, Design and Tracking",
  "A landing page built to sell one service: custom copy and design, WhatsApp and forms, analytics and basic SEO. Delivered in 7 to 10 working days.",
  "/en/offers/landing-page-package",
);

const deliverables = [
  ["A custom landing page", "One page built around your service and your goal, not a generic repeated template."],
  ["Marketing copy", "The message, headings, benefits and call to action arranged to move the visitor forward."],
  ["Mobile-first design", "A fast, clear experience on phones and desktops."],
  ["WhatsApp and a lead form", "A direct contact button and a form for collecting enquiries."],
  ["Analytics and tracking", "GA4, Google Tag Manager, and tracking of WhatsApp clicks and form submissions."],
  ["Basic SEO", "Title, description and the basic structure search engines need to read the page."],
];

const domainFacts = [
  "We register the domain in the client's name and under the client's email address.",
  "We prepare the hosting, connect SSL and publish the page.",
  "We hand over access details and renewal instructions clearly.",
];

const faqItems = [
  ["Does the price include the domain and hosting?", "The base package does not include domain and hosting fees. You can choose the full package, which includes a domain and hosting for one year, with connection and setup."],
  ["Who owns the domain?", "The domain is registered in the client's name and under the client's email address, so ownership is clear from the start."],
  ["What if I already have a domain and hosting?", "We review the hosting first. If it is suitable, we publish the page and connect the domain and SSL as part of the base package, with no extra setup fee."],
  ["How long does it take?", "Delivery usually takes 7 to 10 working days after we receive the information and materials and the direction is approved."],
  ["Does the page include a shop or a payment gateway?", "No. This offer is for a single landing page with the goal of contact or booking. It does not include an online shop, a payment gateway or multiple languages."],
];

const allFaqs = [...faqItems, ...offerExtras.en.landing.faqs];

export default function LandingPageOffer() {
  const contactBase = whatsappHref("Hello Dewank, I would like to start the base landing page package. My service is: ");
  const contactFull = whatsappHref("Hello Dewank, I would like to start the full landing page package with domain and hosting. My service is: ");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://dewank.com/en/offers/landing-page-package#service",
        name: "Landing page design",
        description: "A custom landing page with marketing copy, design, WhatsApp and form routes, analytics and basic SEO. A full option includes a domain and hosting for one year.",
        serviceType: ["Landing page design", "Conversion copywriting", "Web analytics setup"],
        provider: { "@id": "https://dewank.com/#organization" },
        areaServed: "Worldwide",
        offers: [{ "@type": "Offer", price: String(resolveCurrentOfferPrice("landing-page-package", null).amount), priceCurrency: "SAR", availability: "https://schema.org/InStock", url: "https://dewank.com/en/offers/landing-page-package" }, { "@type": "Offer", price: String(resolveCurrentOfferPrice("landing-page-package-full", null).amount), priceCurrency: "SAR", availability: "https://schema.org/InStock", url: "https://dewank.com/en/offers/landing-page-package" }],
        url: "https://dewank.com/en/offers/landing-page-package",
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        mainEntity: allFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
      },
    ],
  };

  return (
    <main data-sales={sharedFrameEnabled ? "landing-page-package" : undefined} id="main-content" className="inner-page offers-page oe-page st-page lp-page en-service" lang="en" dir="ltr">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={false} guide={offerGuide("landing-page-package", false)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://dewank.com/en" }, { "@type": "ListItem", position: 2, name: "Offers", item: "https://dewank.com/en/offers" }, { "@type": "ListItem", position: 3, name: "Landing page design", item: "https://dewank.com/en/offers/landing-page-package" }] }) }} />

      <section className="st-hero" aria-labelledby="lp-title">
        <div className="st-head">
          <div>
            <h1 id="lp-title">Landing page design services<br/><em>One page that turns ad clicks into enquiries</em></h1>
            <p className="st-price-line">Base package from <OfferPrice offerKey="landing-page-package" className="sw-price-value" />, delivered in 7 to 10 working days.</p>
          </div>
          <div className="st-lead">
            <p>Type the offer you advertise and walk your customer&apos;s path, from the ad to the enquiry on your phone. We write the copy, design the page and connect WhatsApp, the form and analytics.</p>
            <CrmOfferActions enabled={crmVisible} locale="en" offer="landing-page-package"><a id="order-hero" className="button primary offer-consultation-cta" href={contactBase} target="_blank" rel="noopener noreferrer">Start your page <span>→</span></a></CrmOfferActions>
          </div>
        </div>
        <AdJourney locale="en" orderHref={contactBase} />
      </section>

      <section className="lp-plans" aria-labelledby="lp-plans-title">
        <div className="st-facing">
          <h2 id="lp-plans-title">The page only, or a full launch</h2>
          <p>If you have a domain and hosting, the base package is enough. If you are starting from scratch, the full package sets everything up for one year.</p>
        </div>
        <div className="lp-plans-grid offer-fit-grid landing-package-grid">
          <aside id="order-panel" className="offer-price-panel dp-pilot-panel" aria-label="Base package">
            <small>If you already have a domain and hosting</small>
            <h3>Landing page package</h3>
            <PromotionalPrice offerKey="landing-page-package" locale="en" decisionLayout />
            <ul className="dp-pilot-benefits"><li>Design and copy for one page</li><li>WhatsApp and lead form connections</li><li>GA4, GTM and conversion tracking</li><li>Basic SEO, SSL and publishing</li><li>Two rounds of revisions</li></ul>
            <a id="order-cta" className="button primary offer-consultation-cta" href={contactBase} target="_blank" rel="noopener noreferrer">Start your page <span>→</span></a>
            <PromotionalDeadline offerKey="landing-page-package" locale="en" />
          </aside>
          <article className="offer-fit-card limits landing-package-card dp-decision-card featured" aria-label="Full package">
            <small>If you are starting from scratch</small>
            <h3>Full package</h3>
            <PromotionalPrice offerKey="landing-page-package-full" locale="en" decisionLayout />
            <ul><li>Everything in the base package</li><li>A domain for one year, registered in your name</li><li>Hosting for one year</li><li>Domain connection, SSL and setup</li><li>One professional email address where available</li></ul>
            <a className="button primary offer-consultation-cta" href={contactFull} target="_blank" rel="noopener noreferrer">Start the full package <span>→</span></a>
            <PromotionalDeadline offerKey="landing-page-package-full" locale="en" />
          </article>
        </div>
      </section>

      <section className="shell offer-deliverables st-includes" aria-labelledby="lp-includes-title">
        <div>
          <h2 id="lp-includes-title">What you receive</h2>
          <dl>{deliverables.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <div className="lp-domain">
          <h3>The domain is in your name, and the decision is yours</h3>
          <ul>{domainFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
          <p>Work starts with 50% of the package price.</p>
          <details><summary>What the offer does not include</summary><p>It does not include an online shop, a payment gateway, multiple languages, a custom booking system, additional pages, advertising management, or domain and hosting renewal fees after the first year.</p></details>
        </div>
      </section>

      <OfferClientProof review="bithan" locale="en" />

      <OfferGuide offer="landing" locale="en" />

      <section className="shell offer-faq"><div className="offer-faq-head"><h2>Frequently asked questions before you start</h2></div><div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>

      <section id="order-final" className="shell offer-final-cta">
        <h2>Make your service clear before you ask a customer to buy it</h2>
        <p>Choose the package that suits you, and we will ask about your business and the goal of the page before production begins.</p>
        <CrmOfferActions enabled={crmVisible} locale="en" offer="landing-page-package"><a className="button primary offer-consultation-cta" href={contactBase} target="_blank" rel="noopener noreferrer">Start your page <span>→</span></a></CrmOfferActions>
        <div className="lp-links"><Link href="/en/offers/small-business-website">Need a website with several pages?</Link><Link href="/en/website-design">Compare website design services</Link><Link href="/en/work">Dewank work</Link><Link href="/en/offers">All offers</Link></div>
      </section>
      <EnOfferSticky watchIds={orderWatchIds} href={contactBase} label="Start your page" priceLabel="Base package from" offerKey="landing-page-package" />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
