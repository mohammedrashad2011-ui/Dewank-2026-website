import { offerGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import SalesTools from "@/app/components/sculpted/sales-tools";
import { PromotionalPrice, PromotionalDeadline } from "@/app/(ar)/offers/promotional-price";
import { resolveCurrentOfferPrice } from "@/app/(ar)/offers/offer-pricing";
import "@/app/components/crm-contact-preview.css";
import { crmVisible } from "@/app/lib/crm/capture-mode";
import { CrmOfferActions } from "@/app/components/crm-offer-actions";
import Link from "next/link";
import { OfferClientProof } from "../../../../(ar)/offers/offer-client-proof";
import { enMetadata } from "../../_en/metadata";
import { Footer } from "../../_en/parity/footer";
import { Header } from "../../_en/parity/header";
import { OfferPrice } from "../../_en/lib/localized-price";
import { EnOfferSticky } from "../offer-sticky-en";
import { whatsappHref } from "../../_en/lib/site";
import { WebsiteSectors, websiteExtraFaqs } from "../../../../(ar)/offers/small-business-website/website-extras";
import { OrderMessageSync, SitePreview } from "../../../../(ar)/offers/small-business-website/site-preview";
// The Arabic small business website offer's layout and styles, reused unchanged. English-only direction and type overrides follow.
import "../../../../(ar)/offers/offers-page.css";
import "../../../../(ar)/offers/offer-trust.css";
import "../../../../(ar)/offers/small-business-website/small-business-website.css";
import "../../../../(ar)/offers/small-business-website/website-extras.css";
import "../../../../(ar)/offers/offer-studio.css";
import "../../../../(ar)/offers/small-business-website/site-preview.css";
import "../../_en/parity/service-pages.en.css";
import "../../_en/styles/hide-arabic-widgets.css";

const orderWatchIds = ["order-cta", "sws-studio", "order-panel-cta", "order-final", "order-footer"];

export const metadata = enMetadata(
  "Website Design for Small Business: 5 Pages",
  "Web design for small businesses: up to five pages with WhatsApp, a contact form, analytics, basic SEO and a pre-launch review.",
  "/en/offers/small-business-website",
);

const deliverables = [
  ["Up to five pages", "Home, services, about and contact, plus one extra page you choose for your business."],
  ["Responsive design", "A clear layout on mobile, tablet and desktop, with an easy way to get in touch."],
  ["Website development", "Fast, usable pages, with the core links and components checked."],
  ["WhatsApp and a contact form", "A clear route for enquiries from any page."],
  ["Basic analytics", "Google Analytics connected, measuring the core interactions with the site."],
  ["Basic SEO", "Titles, descriptions, canonical links, structured data and a sitemap."],
  ["A pre-launch review", "Mobile, desktop, links and forms tested before the site is published."],
  ["Seven days of support after launch", "Any errors from the build are fixed after the site goes live."],
];

const processSteps = [
  ["We define the pages", "We understand the business, the services and the goal, then define the five pages or fewer and what each one needs."],
  ["We arrange the content", "We set the order, headings and information required before the design details begin."],
  ["We design and build", "We build the interface, make it responsive, and connect the contact route and the basic analytics."],
  ["We review and launch", "We test the site, close the agreed feedback, and prepare the final version."],
];

const fitFor = [
  "A company or service office that needs a professional presence rather than relying on social media alone.",
  "A new project that needs a simple, quick website before campaigns or business outreach.",
  "A business with clear services that does not need an online shop or a complex software system.",
  "A client who wants a known cost and scope from the start, rather than an open-ended project.",
];

const exclusions = [
  "An online shop, a payment gateway or stock management.",
  "Booking systems, memberships or custom dashboards and bespoke programming.",
  "CRM, API or complex automation integrations.",
  "A large volume of written content, or specialist photography and video production.",
  "Domain, hosting and other paid external services, unless agreed in a separate offer.",
  "Monthly SEO or continuous content management after launch.",
];

const faqItems = [
  ["How many pages does the package include?", "Up to five core pages. If the project needs more pages or special page types, the additional work is priced before production begins."],
  ["Does the price include the domain and hosting?", "The base price covers the design, development and preparation of the site. The domain, hosting and any paid external services are not part of the base package unless they are agreed separately."],
  ["Do you write the website content?", "We help arrange and word the headings and core messages within the pages included. Long, specialist content or large volumes of articles need an additional scope."],
  ["Is the site suitable for mobile?", "Yes. The package includes responsive design and development, with a review on the main screen sizes before launch."],
  ["Does it include SEO?", "It includes the technical foundation for the pages included, such as titles, descriptions, structured data and a sitemap. Ongoing competition for keywords needs a separate SEO service."],
  ["Can a shop be added later?", "The scope for expansion can be assessed later, but an online shop is not part of this package and may need its own structure or development project."],
  ["How long does it take?", "Usually 7 to 12 working days after we receive the content and information and approve the direction. The timeline changes if feedback or materials are delayed."],
  ["What is included in website design for a small business?", "Our small business web design package covers up to five pages, a mobile-friendly design and build, WhatsApp and a contact form, Google Analytics, basic SEO and a pre-launch review, with seven days of technical support after launch."],
  ["How much does a small business website cost?", "It depends on the number of pages and the features you need. This package starts at the price shown above for up to five pages. The domain, hosting and paid external services are not part of the base package."],
];

const allFaqs = [...faqItems, ...websiteExtraFaqs.en];

export default function SmallBusinessWebsiteOfferPage() {
  const contactLink = whatsappHref("Hello Dewank, I would like to start a website with your small business website package. My business is: ");
  const url = "https://dewank.com/en/offers/small-business-website";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Small business website, ready to launch",
        description: "Design and development of a small company website of up to five pages, with WhatsApp and contact form, basic analytics and SEO, and a pre-launch review.",
        serviceType: ["Website Design", "Website Development", "Basic SEO"],
        provider: { "@id": "https://dewank.com/#organization" },
        areaServed: "Worldwide",
        offers: { "@type": "Offer", price: String(resolveCurrentOfferPrice("small-business-website", null).amount), priceCurrency: "SAR", availability: "https://schema.org/InStock", url: "https://dewank.com/en/offers/small-business-website" },
        url,
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        mainEntity: allFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://dewank.com/en" },
          { "@type": "ListItem", position: 2, name: "Offers", item: "https://dewank.com/en/offers" },
          { "@type": "ListItem", position: 3, name: "Small business website", item: url },
        ],
      },
    ],
  };

  return (
    <main data-sales={sharedFrameEnabled ? "small-business-website" : undefined} id="main-content" className="inner-page offers-page small-website-page st-page en-service" lang="en" dir="ltr">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={false} guide={offerGuide("small-business-website", false)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section className="st-hero" aria-labelledby="sws-title">
        <div className="st-head">
          <div>
            <h1 id="sws-title">Small business website design<br/><em>Up to five pages, ready to launch</em></h1>
            <p className="st-price-line">Starts at <OfferPrice offerKey="small-business-website" className="sw-price-value" />, usually ready in 7 to 12 working days. The domain and hosting are not in the price.</p>
          </div>
          <div className="st-lead">
            <p>Type your business name and watch your website take shape, then send it to us. The package covers a mobile-friendly design and build, WhatsApp and a contact form, analytics and basic SEO.</p>
            <CrmOfferActions enabled={crmVisible} locale="en" offer="small-business-website"><a id="order-cta" className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start your website <span>→</span></a></CrmOfferActions>
          </div>
        </div>
        <SitePreview locale="en" orderHref={contactLink} />
      </section>

      <section className="shell offer-deliverables st-includes" aria-labelledby="st-includes-title">
        <div>
          <h2 id="st-includes-title">What the price includes</h2>
          <dl>{deliverables.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <aside id="order-panel" className="offer-price-panel dp-pilot-panel small-website-price-panel" aria-label="Package price">
          <small>Complete package from</small>
          <PromotionalPrice offerKey="small-business-website" locale="en" decisionLayout />
          <ul className="dp-pilot-benefits"><li>Up to 5 pages</li><li>Mobile-friendly</li><li>WhatsApp and analytics</li></ul>
          <p className="sw-assure">A full review before launch and seven days of technical support after it are included. The domain and hosting are not.</p>
          <a id="order-panel-cta" className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start your website <span>→</span></a>
          <PromotionalDeadline offerKey="small-business-website" locale="en" />
          <div className="dp-pilot-secondary"><details className="dp-pilot-exclusions"><summary>Everything not included</summary><ul>{exclusions.map((item) => <li key={item}>{item}</li>)}</ul></details></div>
        </aside>
      </section>

      <section className="st-process" aria-labelledby="st-process-title">
        <div className="st-facing">
          <h2 id="st-process-title">From your first message to launch</h2>
          <p>Usually 7 to 12 working days, starting once we have the content and you approve the design direction.</p>
        </div>
        <ol>{processSteps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="st-fit" aria-labelledby="st-fit-title">
        <div>
          <h2 id="st-fit-title">The package suits you if you are</h2>
          <p className="sw-bigger">Selling products? <Link href="/en/offers/online-store">Compare the online store packages</Link>. Need a booking system, a CRM or more pages? <Link href="/en/website-design">See the website design and development service</Link></p>
        </div>
        <ul>{fitFor.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <OfferClientProof review="bithan" locale="en" />

      <WebsiteSectors locale="en" />

      <section className="shell offer-faq small-website-faq">
        <div className="offer-faq-head"><h2>Frequently asked questions before you book</h2></div>
        <div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section id="order-final" className="shell offer-final-cta small-website-final">
        <h2>Give your business<br/><em>a real digital address</em></h2>
        <p>Start with a clear, fast website, and expand it only when the business actually needs it.</p>
        <CrmOfferActions enabled={crmVisible} locale="en" offer="small-business-website"><a className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start your website <span>→</span></a></CrmOfferActions>
        <div className="small-website-links"><Link href="/en/work">Dewank work</Link><Link href="/en/offers/landing-page-package">Need a landing page only?</Link><Link href="/en/website-design">Need a larger website?</Link><Link href="/en/offers/ai-product-photography">Product photography for your website</Link></div>
      </section>

      <EnOfferSticky watchIds={orderWatchIds} href={contactLink} label="Start your website" priceLabel="Complete package from" offerKey="small-business-website" />
      <OrderMessageSync locale="en" />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
