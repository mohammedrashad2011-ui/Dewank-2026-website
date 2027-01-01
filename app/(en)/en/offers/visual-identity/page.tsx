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
import { enMetadata } from "../../_en/metadata";
import { Footer } from "../../_en/parity/footer";
import { Header } from "../../_en/parity/header";
import { OfferPrice } from "../../_en/lib/localized-price";
import { EnOfferSticky } from "../offer-sticky-en";
import { whatsappHref } from "../../_en/lib/site";
import { IdentityGallery } from "../../../../(ar)/offers/visual-identity/identity-gallery";
import { IdentityOrderSync, IdentityStudio } from "../../../../(ar)/offers/visual-identity/identity-studio";
import { IdentityProject, IdentitySectors, identityExtraFaqs } from "../../../../(ar)/offers/visual-identity/identity-extras";
// The Arabic visual identity offer's layout and styles, reused unchanged. English-only direction and type overrides follow.
import "../../../../(ar)/offers/offers-page.css";
import "../../../../(ar)/offers/offer-trust.css";
import "../../../../(ar)/offers/offer-studio.css";
import "../../../../(ar)/offers/visual-identity/identity-extras.css";
import "../../../../(ar)/offers/visual-identity/identity-studio.css";
import "../../_en/parity/service-pages.en.css";
import "../../_en/styles/hide-arabic-widgets.css";

export const metadata: Metadata = enMetadata(
  "Brand Identity Design Services and Logo Package",
  "Brand identity design services for small businesses: logo, colours, typefaces, visual direction and three applications, delivered in 7–10 working days.",
  "/en/offers/visual-identity",
);

const deliverables = [
  ["A primary logo", "A main logo that is clear and usable on digital channels and essential print."],
  ["A simplified logo", "A shortened version or supporting mark for profile pictures, icons and small spaces."],
  ["A colour palette", "A set of primary and supporting colours with their codes, so they are used consistently."],
  ["Suggested typefaces", "Typefaces for headings and text in English and Arabic, chosen to suit the brand's personality."],
  ["A visual direction", "A clear direction for images, elements, graphic devices and how the brand appears, so content does not start from zero each time."],
  ["Three practical applications", "The identity applied to three agreed examples, such as a business card, a social media template, a cover or an email signature."],
  ["A short guidelines file", "A concise page or file showing the basic use of the logo, colours and typefaces."],
  ["Two revision rounds", "Two grouped rounds of revision after the initial direction is presented, to refine the identity before final delivery."],
];

const processSteps = [
  ["We understand the business", "The activity, the audience, the competitors, the brand personality and what the customer should feel when they see it."],
  ["We set the direction", "We propose a visual direction that links the logo, colours and typefaces, rather than designing each element separately."],
  ["We apply and deliver", "We develop the approved elements, apply them to three practical examples, then deliver the files and the short guide."],
];

const fitFor = [
  "A new project with an approved name that needs a professional look before launch.",
  "A small business using a weak or inconsistent logo that wants a clearer foundation.",
  "A founder who wants the website, social media and offers to look unified before expanding.",
];

const exclusions = [
  "A full brand strategy or a messaging system.",
  "Naming research or choosing the name.",
  "A detailed identity manual or motion graphics.",
  "Product packaging or website design.",
  "Social media or content management.",
  "An open number of applications and revisions beyond the agreed scope.",
];

const faqs = [
  ["How much do logo and brand identity design services cost?", "The package starts at the price shown above: in your local currency in the Gulf, and in US dollars in other countries. It includes the primary logo, the colour palette, typefaces, the visual direction, three practical applications and a short guidelines file."],
  ["Is this package only a logo?", "No. It includes the primary logo with a simplified version, a colour palette, suggested typefaces, a visual direction, three practical applications and a short guidelines file. It is not a complete brand identity, so it does not include brand strategy or naming."],
  ["What is the difference between this and a full visual identity?", "The essential package suits a business that needs a professional visual foundation quickly. A full identity usually includes broader research, brand strategy, a messaging system, more applications and a detailed usage guide."],
  ["What is the difference between brand identity and visual identity?", "Brand identity is broader: the name, the message, the tone of voice and the customer experience. Visual identity is the part customers see: the logo, colours, typefaces and imagery. This package covers the visual foundation of your brand identity."],
  ["Do you design logos for online stores, restaurants and contracting companies?", "Yes. The package suits online stores, restaurants and cafes, clinics, contracting companies and service businesses. We start by understanding the business, the audience and the competitors before drawing the logo, so the look fits the sector."],
  ["Do you work with businesses outside Saudi Arabia?", "Yes. We work remotely with startups and small businesses worldwide, in English and Arabic. The brief, the reviews and the delivery all happen online."],
  ["Does it include choosing the brand name?", "No. The name should be approved before design starts. If you have not chosen a name yet, you can start with the brand naming package first."],
  ["Does it include content writing or social media management?", "No. The package builds the basic visual system. Content creation and account management are separate services."],
  ["How long does it take?", "Delivery usually takes 7–10 working days after we receive the project information and approve the initial direction."],
  ["What files will I receive?", "You receive the primary logo files for digital use and print, the colour codes, the suggested typefaces, the agreed applications and the short guidelines file."],
  ["What do brand identity design services include?", "Our essential package includes a primary logo and a simplified version, a colour palette, suggested typefaces, a visual direction, three practical applications and a short guidelines file, with two revision rounds."],
];

const allFaqs = [...faqs, ...identityExtraFaqs.en];

export default function MiniVisualIdentityOffer() {
  const contactLink = whatsappHref("Hello Dewank, I would like to start a brand identity with your essential visual identity package. My business is: ");
  const url = "https://dewank.com/en/offers/visual-identity";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Essential visual identity package",
        alternateName: "Logo and brand identity design services",
        description: "An essential visual identity package: a primary logo and a simplified version, a colour palette, suggested typefaces, a visual direction, three practical applications and a short guidelines file.",
        serviceType: ["Logo Design Services", "Brand Identity Design", "Visual Identity Design"],
        provider: { "@id": "https://dewank.com/#organization" },
        areaServed: "Worldwide",
        offers: { "@type": "Offer", price: String(resolveCurrentOfferPrice("mini-visual-identity", null).amount), priceCurrency: "SAR", availability: "https://schema.org/InStock", url: "https://dewank.com/en/offers/visual-identity" },
        url,
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: allFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://dewank.com/en" },
          { "@type": "ListItem", position: 2, name: "Offers", item: "https://dewank.com/en/offers" },
          { "@type": "ListItem", position: 3, name: "Essential visual identity", item: url },
        ],
      },
    ],
  };

  return (
    <main data-sales={sharedFrameEnabled ? "visual-identity" : undefined} id="main-content" className="inner-page offers-page mini-identity-page st-page en-service" lang="en" dir="ltr">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={false} guide={offerGuide("visual-identity", false)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section className="st-hero" aria-labelledby="idn-title">
        <div className="st-head">
          <div>
            <h1 id="idn-title">Logo and brand identity design<br/><em>An essential identity package for your business</em></h1>
            <p className="st-price-line">Starts at <OfferPrice offerKey="mini-visual-identity" className="vi-price-value" />, usually delivered in <span className="vi-days">7–10 working</span> days, with two revision rounds in the price.</p>
          </div>
          <div className="st-lead">
            <p>Type your business name and see it on a shopfront, a bag and a card. Then we draw the logo and build the colours, typefaces and applications around it.</p>
            <a id="order-cta" className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start your brand identity <span>→</span></a>
          </div>
        </div>
        <IdentityStudio locale="en" orderHref={contactLink} />
      </section>

      <section className="shell offer-deliverables st-includes" aria-labelledby="st-includes-title">
        <div>
          <h2 id="st-includes-title">What do our brand identity design services include?</h2>
          <dl>{deliverables.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <aside className="offer-price-panel dp-pilot-panel mini-identity-price-panel" aria-label="Package price">
          <small>Essential package from</small>
          <PromotionalPrice offerKey="mini-visual-identity" locale="en" decisionLayout />
          <ul className="dp-pilot-benefits"><li>Primary logo</li><li>3 applications</li><li>Two revision rounds</li></ul>
          <p className="vi-assure">Two revision rounds are included in the price, after the initial direction is presented.</p>
          <a id="order-panel" className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start your brand identity <span>→</span></a>
          <PromotionalDeadline offerKey="mini-visual-identity" locale="en" />
          <div className="dp-pilot-secondary"><details className="dp-pilot-exclusions"><summary>Everything not included</summary><ul>{exclusions.map((item) => <li key={item}>{item}</li>)}</ul></details></div>
        </aside>
      </section>

      <IdentityGallery locale="en" />

      <IdentityProject locale="en" />

      <section className="st-process" aria-labelledby="st-process-title">
        <div className="st-facing">
          <h2 id="st-process-title">How we design your logo and identity</h2>
          <p>For startups and small businesses anywhere, in English and Arabic. Usually 7–10 working days after we receive the project information and approve the initial direction.</p>
        </div>
        <ol>{processSteps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="st-fit" aria-labelledby="st-fit-title">
        <div>
          <h2 id="st-fit-title">The package suits you if you are</h2>
          <blockquote><p>&ldquo;&hellip;proactive and very attentive to my needs, and designed a logo that reflects my company&apos;s values perfectly.&rdquo;</p><cite>Sophia Flores, United States</cite></blockquote>
        </div>
        <ul>{fitFor.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <IdentitySectors locale="en" />

      <section className="shell offer-faq" id="faq">
        <div className="offer-faq-head"><h2>Frequently asked questions about logo and identity design</h2></div>
        <div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section id="order-final" className="shell offer-final-cta mini-identity-final">
        <h2>Make your project look like a brand,<br/><em>not a set of separate designs</em></h2>
        <p>Send us your business type, name and target market, and we will set the direction before designing the logo.</p>
        <CrmOfferActions enabled={crmVisible} locale="en" offer="visual-identity"><a className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start your brand identity <span>→</span></a></CrmOfferActions>
        <div className="mini-identity-links"><Link href="/en/branding">Full brand strategy and identity</Link><Link href="/en/offers/brand-naming">Haven&apos;t chosen a name yet?</Link><Link href="/en/offers/name-identity">Name + identity together</Link><Link href="/en/work">Dewank work</Link><Link href="/en/offers">Back to offers</Link></div>
      </section>

      <EnOfferSticky watchIds={["order-cta", "idn-studio", "order-panel", "order-final", "order-footer"]} href={contactLink} label="Start your identity" priceLabel="Essential package from" offerKey="mini-visual-identity" />
      <IdentityOrderSync locale="en" />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
