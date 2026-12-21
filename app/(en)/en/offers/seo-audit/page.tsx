import { offerGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import SalesTools from "@/app/components/sculpted/sales-tools";
import { PromotionalPrice, PromotionalDeadline } from "@/app/(ar)/offers/promotional-price";
import { resolveCurrentOfferPrice } from "@/app/(ar)/offers/offer-pricing";
import "@/app/components/crm-contact-preview.css";
import { crmVisible } from "@/app/lib/crm/capture-mode";
import { CrmOfferActions } from "@/app/components/crm-offer-actions";
import Link from "next/link";
import { OfferGuide, OfferMicro, OfferSample } from "../../../../(ar)/offers/offer-extras";
import { offerExtras } from "../../../../(ar)/offers/offer-extras-data";
import { OfferClientProof } from "../../../../(ar)/offers/offer-client-proof";
import { enMetadata } from "../../_en/metadata";
import { Footer } from "../../_en/parity/footer";
import { Header } from "../../_en/parity/header";
import { OfferPrice } from "../../_en/lib/localized-price";
import { whatsappHref } from "../../_en/lib/site";
import { EnOfferSticky } from "../offer-sticky-en";
import { SeoAuditIntelligence } from "../../../../components/seo-audit-intelligence";
// The Arabic SEO audit offer's layout and styles, reused unchanged. English-only direction and type overrides follow.
import "../../../../(ar)/offers/offers-page.css";
import "../../../../(ar)/offers/offer-trust.css";
import "../../../../(ar)/offers/seo-audit/seo-audit-offer.css";
import "../../_en/parity/service-pages.en.css";
import "../../_en/styles/hide-arabic-widgets.css";

export const metadata = enMetadata(
  "SEO Audit Services: Website and AEO Audit in 48 Hours",
  "A full SEO and AEO audit covering technical, content, speed, keywords and conversion, with a PDF report and a 30-day plan.",
  "/en/offers/seo-audit",
);

const auditAreas = [
  ["Technical SEO", "Indexing, crawling, robots.txt, sitemaps, canonical tags, 404 errors and redirects."],
  ["On-page SEO", "Titles, descriptions, H1 and H2 headings, content, images, internal links and page structure."],
  ["Speed and mobile experience", "Core Web Vitals, mobile performance and the issues that slow loading or weaken the experience."],
  ["Keywords and visibility opportunities", "Search opportunities tied to your business, content gaps, and the pages that can be strengthened first."],
  ["Conversion SEO", "How clear the offer is, the call to action, the contact route, and how well the page turns a visit into an enquiry."],
];

const deliverables = [
  ["A clear SEO score", "An overall rating that shows the state of the site quickly, without drowning you in technical numbers."],
  ["The 10 most important issues", "Ranked as critical, important or improvements, with the effect of each on visibility or conversion."],
  ["Screenshots and examples", "Screenshots from your own site, so you can see where each problem is rather than receiving general advice."],
  ["Keyword opportunities", "Five to ten initial search opportunities tied to your services and target market."],
  ["Quick wins", "Changes that can be made quickly for early gains before the larger projects."],
  ["A 30-day plan", "A practical order: what to fix first, what can wait, and what needs specialist implementation."],
];

const processSteps = [
  ["01", "Send your website", "Send the website address, your business type, the target market, and the most important service you want to appear for."],
  ["02", "We audit and analyse", "We review the site technically, its content, performance, search opportunities and conversion, then rank the priorities."],
  ["03", "You receive the report", "A clear PDF with the score, the issues, the opportunities and a 30-day improvement plan."],
];

const faqItems = [
  ["Does the offer include implementing the SEO fixes?", "No. The offer covers the audit, analysis, report and priority plan. Any development work, content improvement or ongoing SEO is priced separately, once we know what the site actually needs."],
  ["Do I need to give you access to my website?", "In most cases, no. The audit starts from public pages and the data that is available. If we need Search Console or Analytics access for a more precise diagnosis, we will ask you clearly before using it."],
  ["How long does the audit take?", "The report is usually delivered within 48 hours after we receive the website address and the basic information, unless the site is large or needs extra access."],
  ["Is the audit suitable for a new website?", "Yes, if the site is published and can be crawled. For very new sites we focus more on the technical foundation, the page structure, and the topics the content should be built around."],
  ["Can the audit cover a specific country or language?", "Yes. We link the review to the market, language and services you name when you order, and explain the search opportunities for that country or market."],
  ["Does it cover AEO and visibility in AI answer engines?", "Yes. We review how easily your content can be understood: its structure, headings, questions and answers, and structured data. We add recommendations that help search engines and answer engines understand your pages more clearly."],
  ["What does an SEO audit service include?", "Our audit covers technical SEO, content, speed, keywords and conversion, plus how easily answer engines can understand your pages. You get a PDF report and a 30-day plan, usually within 48 hours."],
];

const allFaqs = [...faqItems, ...offerExtras.en.seo.faqs];

export default function SeoAuditOfferPage() {
  const contactLink = whatsappHref("Hello Dewank, I would like to start the SEO and AEO audit package. My website is: ");
  const url = "https://dewank.com/en/offers/seo-audit";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "SEO and AEO website audit",
        alternateName: "Website SEO Audit",
        description: "A full SEO and AEO audit covering technical, content, speed, keywords and conversion, with a PDF report and a 30-day improvement plan.",
        serviceType: ["SEO Audit", "Technical SEO Audit", "On-page SEO Audit", "AEO Audit", "Website Performance Audit"],
        provider: { "@id": "https://dewank.com/#organization" },
        areaServed: "Worldwide",
        offers: { "@type": "Offer", price: String(resolveCurrentOfferPrice("seo-audit", null).amount), priceCurrency: "SAR", availability: "https://schema.org/InStock", url: "https://dewank.com/en/offers/seo-audit" },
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
          { "@type": "ListItem", position: 3, name: "SEO and AEO audit", item: url },
        ],
      },
    ],
  };

  return (
    <main data-sales={sharedFrameEnabled ? "seo-audit" : undefined} id="main-content" className="inner-page offers-page oe-page seo-audit-page en-service" lang="en" dir="ltr">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={false} guide={offerGuide("seo-audit", false)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section className="shell offer-detail-hero seo-audit-hero">
        <div>
          <div className="offer-availability"><span className="offer-spots-available"><i aria-hidden="true" /><strong>48</strong> hours to deliver</span></div>
          <h1>SEO audit service for your website<br/><em>A report and a 30-day plan in 48 hours</em></h1>
          <p>A full SEO audit shows what is holding back your visibility, what needs fixing first, and where the growth opportunities are, before you spend more on marketing.</p>
          <div className="oe-hero-actions">
            <p className="oe-price">Full one-time audit from <OfferPrice offerKey="seo-audit" className="oe-price-value" /></p>
            <a id="order-hero" className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Audit my website <span>→</span></a>
            <OfferMicro offer="seo" locale="en" />
          </div>
          <div className="seo-audit-answer" aria-label="Short answer">
            <b>The short answer</b>
            <span>You receive a diagnosis of the technical, content, speed, keyword, conversion and AEO issues, then a PDF report and a 30-day improvement plan in priority order.</span>
          </div>
        </div>
        <aside className="offer-price-panel dp-pilot-panel seo-audit-price-panel">
          <small>Full audit · one-time</small>
          <PromotionalPrice offerKey="seo-audit" locale="en" decisionLayout />
          <ul className="dp-pilot-benefits"><li>PDF report</li><li>30-day plan</li><li>No subscription</li></ul>
          
          <a id="order-cta" className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Audit my website <span>→</span></a>
          <PromotionalDeadline offerKey="seo-audit" locale="en" />
          <div className="dp-pilot-secondary"><details className="dp-pilot-exclusions"><summary>Scope and exclusions</summary><p>The price covers the audit, the report and the recommendations. Implementing the fixes and ongoing SEO management are not included.</p></details></div>
        </aside>
      </section>

      <section className="shell seo-audit-proof" aria-labelledby="audit-preview-title">
        <div className="seo-audit-proof-copy">
          <span className="section-label">What the result looks like</span>
          <h2 id="audit-preview-title">A report the business owner can understand<br/>Not an endless list of errors</h2>
          <p>We rank what we find by impact, and show what needs urgent attention and what can wait, so the review becomes decisions you can act on. The scene below illustrates our process and shows no real site results.</p>
        </div>
        <SeoAuditIntelligence locale="en" />
      </section>

      <OfferSample offer="seo" locale="en" />

      <section className="shell offer-deliverables seo-audit-areas">
        <div><span className="section-label">What we audit</span><h2>Five areas<br/>One clear picture</h2><p>The audit does not stop at keywords. We review what helps Google reach and understand your site, and what helps a visitor take the next step.</p></div>
        <div className="deliverable-list">{auditAreas.map(([title, text]) => <article className="deliverable-item" key={title}><b>{title}</b><p>{text}</p></article>)}</div>
      </section>

      <section className="shell seo-audit-delivery">
        <div className="seo-audit-delivery-head"><span className="section-label">What you receive</span><h2>From diagnosis to an implementation plan</h2></div>
        <div className="seo-audit-delivery-grid">{deliverables.map(([title, text], index) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="shell seo-audit-process">
        <div className="seo-audit-process-head"><span className="section-label">How it works</span><h2>Three steps only</h2></div>
        <div className="seo-audit-process-grid">{processSteps.map(([n, title, text]) => <article key={n}><b>{n}</b><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="shell offer-confidence seo-audit-confidence">
        <div className="offer-confidence-head"><span className="section-label">A clear scope</span><h2>The audit identifies the problem<br/>Implementation is a separate decision</h2></div>
        <div className="offer-confidence-grid"><article><b>01</b><span>We do not sell implementation before we know what the site actually needs.</span></article><article><b>02</b><span>The report shows what you can fix yourself and what needs a specialist.</span></article><article><b>03</b><span>The recommendations can be carried out with Dewank or with any team you choose.</span></article></div>
        <details className="offer-policy"><summary>What the offer does not include</summary><p>It does not include code changes, writing complete pages, building external links, ongoing monthly SEO, or a guaranteed ranking position on Google. These are separate services, and they are scoped only after the audit results are known.</p></details>
      </section>

      <OfferClientProof review="data" locale="en" />

      <OfferGuide offer="seo" locale="en" />

      <section className="shell offer-faq" id="faq">
        <div className="offer-faq-head"><span className="section-label">Frequently asked questions</span><h2>Before you send your website</h2></div>
        <div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section id="order-final" className="shell offer-final-cta seo-audit-final">
        <span className="offer-kicker">SEO + AEO · PDF report · within 48 hours</span>
        <h2>Find where you are losing visibility before you pay more to bring visitors in</h2>
        <p>Send us your website address, your business type and your target market. We will start the audit from the big picture and move to the details that affect results.</p>
        <CrmOfferActions enabled={crmVisible} locale="en" offer="seo-audit"><a className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Audit my website <span>→</span></a></CrmOfferActions>
        <div className="seo-audit-links"><Link href="/en/guides/seo-vs-aeo">Want to understand the difference between SEO and AEO?</Link><Link href="/en/seo-geo-aeo">Need ongoing implementation after the audit?</Link><Link href="/en/offers">← Back to all offers</Link></div>
      </section>
      <EnOfferSticky watchIds={["order-hero", "order-cta", "order-final", "order-footer"]} href={contactLink} label="Audit my website" priceLabel="Full audit from" offerKey="seo-audit" />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
