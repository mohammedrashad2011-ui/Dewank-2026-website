import Link from "next/link";
import { enMetadata } from "../_en/metadata";
import { Footer } from "../_en/parity/footer";
import { Header } from "../_en/parity/header";
import { RelatedGuides } from "../_en/parity/related-guides";
import { OfferPrice } from "../_en/lib/localized-price";
import { whatsappHref } from "../_en/lib/site";
import { SiteLinkForm } from "../../../components/site-link-form";
import { WebsiteCompare } from "../../../components/website-compare/website-compare";
// The Arabic website-design page's layout and styles, reused unchanged. English-only direction and type overrides follow.
import "../../../(ar)/offers/offer-studio.css";
import "../../../(ar)/website-design/website-design.css";
import "../_en/parity/service-pages.en.css";
import "../_en/styles/hide-arabic-widgets.css";

export const metadata = enMetadata(
  "Website Design and Development Services",
  "Website design and development for businesses worldwide: landing pages, company websites and custom projects, with UX, SEO, conversion work and tracking.",
  "/en/website-design",
);

const paths = [
  {
    id: "landing-page",
    title: "Landing page",
    fits: "You advertise one service or offer and want visitors to take one action.",
    scope: "One page with one conversion goal.",
    time: "Usually 7 to 10 working days after the information is approved.",
    domain: "Included only in the full package, for one year.",
    href: "/en/offers/landing-page-package",
    cta: "View the landing page package",
  },
  {
    id: "company-website",
    title: "Company website",
    fits: "You need a professional presence and clear service pages that link search and advertising to contact.",
    scope: "Up to 5 core pages.",
    time: "Usually 7 to 12 working days after the content is received.",
    domain: "Outside the basic package unless agreed separately.",
    href: "/en/offers/small-business-website",
    cta: "See your site with your business name",
  },
  {
    id: "custom-project",
    title: "Custom project",
    fits: "You need more pages, a store, booking, a CRM, automation or integrations.",
    scope: "Pages and functions are defined in a written scope before pricing.",
    time: "Depends on the scope.",
    domain: "Stated in the scope.",
    href: whatsappHref("Hello Dewank, I need a custom website with additional features. My business is: "),
    cta: "Discuss a custom website on WhatsApp",
  },
];

const includes = [
  ["Strategy and UX", "The role of the site, its audience and pages, with a site map and wireframes before design."],
  ["UI design", "Responsive interfaces consistent with your identity and the level of your service."],
  ["Content and messages", "Headings and copy built with the design, depending on the scope, because both affect the decision."],
  ["Fast, responsive development", "Pages, components and forms that work well on mobile and desktop."],
  ["Technical SEO, GEO and AEO", "Titles, descriptions, schema and a sitemap that search engines and answer systems understand."],
  ["CRO and conversion", "A message, proof, a button and a form that reduce hesitation and raise enquiries."],
  ["Tracking and connections", "GA4, Meta Pixel, forms, WhatsApp or a CRM, as the project requires."],
  ["Testing and handover", "Speed, links and forms checked before launch, with a short guide if needed."],
];

const process = [
  ["Discover", "We understand the business, the audience, the offer, the competition and the role of the website in the sale."],
  ["Plan", "We define the pages, structure, journeys and content needed for each stage."],
  ["Design", "We build the visual direction and interfaces, with clear reviews before development."],
  ["Develop", "We turn the design into a fast, responsive site and connect the forms and systems."],
  ["Test and launch", "We review performance, search set-up, tracking and mobile experience, then launch."],
];

const fitFor = [
  "Your current site is outdated and does not reflect your service or brand.",
  "You rely on social media and need a digital home that you own.",
  "You pay for advertising, but the page it leads to does not produce enquiries.",
  "You are launching a new brand and need a professional website first.",
  "You need the site connected to WhatsApp, a CRM or a booking system.",
];

const faqs = [
  { question: "Do I need a landing page or a full website?", answer: "A landing page suits one advert, service or offer with one action. A company website suits businesses that need to explain several services and build trust and search visibility across several pages. If your needs are larger, such as a store, booking or integrations, you need a custom project with the scope defined before pricing." },
  { question: "How long does it take to design and build a website?", answer: "For our packaged offers, delivery usually takes 7–10 working days for a landing page and 7–12 working days for a small company website, after the information, content and direction are approved. Larger or multi-system projects depend on the number of pages, integrations and content readiness, and are planned in stages." },
  { question: "Does the price include the domain and hosting?", answer: "Not in the basic packages. The landing page package does not include them, while the full package includes them for one year. A small company website does not include them unless agreed separately. Custom projects state this in the scope." },
  { question: "Who owns the domain after delivery?", answer: "In the landing page package, the domain is registered in the client's name with the client's email, and we hand over access details and renewal instructions. In other projects, ownership and accounts are set out clearly in the agreement before work starts." },
  { question: "Does the service include writing the website content?", answer: "It can include writing the messages, headings and full content, depending on the scope. We prefer to build content and design together, because page structure and message both affect conversion." },
  { question: "Will the website work on mobile?", answer: "Yes. We design and test pages for phones, tablets and desktops, and give priority to readability, speed and a clear route to the main action." },
  { question: "Does the site include SEO?", answer: "It includes the technical foundations of each page: titles, descriptions, canonical links, schema and a sitemap. Competing for broad search terms needs a content strategy, links and continuous improvement." },
  { question: "Can you improve my current website instead of rebuilding it?", answer: "Yes, after reviewing the structure, performance and technology. Sometimes gradual improvement is best; sometimes rebuilding is cheaper and safer in the long run." },
  { question: "Can you connect the website to WhatsApp or a CRM?", answer: "Yes. Forms, WhatsApp, booking, CRM and analytics tools can be connected according to the customer journey and the systems you already use." },
];

export default function WebsiteDesignPage() {
  const contactLink = whatsappHref("Hello Dewank, I would like to discuss designing or developing a website. My business is: ");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": "https://dewank.com/en/website-design#service",
        name: "Website design and development services",
        alternateName: "Website design, landing pages and conversion-focused web development",
        description: "Design and development of company websites, landing pages and custom digital experiences for businesses worldwide, with responsive interfaces, UX, technical SEO, conversion work and tracking.",
        serviceType: ["Website design", "Web development", "UX design", "UI design", "Landing page design", "Conversion rate optimisation", "Technical SEO"],
        provider: { "@id": "https://dewank.com/#organization" },
        areaServed: "Worldwide",
        url: "https://dewank.com/en/website-design",
        inLanguage: "en",
      },
      { "@type": "FAQPage", "@id": "https://dewank.com/en/website-design#faq", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://dewank.com/en" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://dewank.com/en/services" },
          { "@type": "ListItem", position: 3, name: "Website design", item: "https://dewank.com/en/website-design" },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="web-design-page en-service" lang="en" dir="ltr">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section className="st-hero wdx-hero" aria-labelledby="wdx-title">
        <div className="st-head">
          <div>
            <h1 id="wdx-title">Website design and development<br /><em>A site that helps customers take a step</em></h1>
            <p className="st-price-line">We design and develop company websites and landing pages with clear content, responsive UX, SEO foundations and a direct path to enquire, book or buy.</p>
          </div>
          <SiteLinkForm locale="en" href={contactLink} />
        </div>
        <WebsiteCompare locale="en" />
      </section>

      <section className="shell wdx-paths" id="choose-path" aria-labelledby="wdx-paths-title">
        <div className="st-facing">
          <h2 id="wdx-paths-title">Which website do you need?</h2>
          <p>Compare the scope, timeline and inclusions, and start with the smallest scope that serves the goal.</p>
        </div>
        <div className="wdx-path-grid">
          {paths.map((path) => (
            <article key={path.id} id={path.id}>
              <h3>{path.title}</h3>
              <div className="wdx-price">{path.id === "landing-page" ? <><small>From</small><OfferPrice offerKey="landing-page-package" /></> : path.id === "company-website" ? <><small>From</small><OfferPrice offerKey="small-business-website" /></> : <strong>Priced by scope</strong>}</div>
              <dl>
                <div><dt>It suits you if</dt><dd>{path.fits}</dd></div>
                <div><dt>Scope</dt><dd>{path.scope}</dd></div>
                <div><dt>Timeline</dt><dd>{path.time}</dd></div>
                <div><dt>Domain and hosting</dt><dd>{path.domain}</dd></div>
              </dl>
              {path.href.startsWith("https://wa.me/") ? <a href={path.href} target="_blank" rel="noopener noreferrer">{path.cta} <span aria-hidden="true">→</span></a> : <Link href={path.href}>{path.cta} <span aria-hidden="true">→</span></Link>}
            </article>
          ))}
        </div>
      </section>

      <section className="shell wdx-includes" id="foundations" aria-labelledby="wdx-includes-title">
        <div className="st-facing">
          <h2 id="wdx-includes-title">What goes into your website</h2>
          <p>SEO, speed, conversion and tracking are part of the build from the first day, not add-ons after launch.</p>
        </div>
        <dl>{includes.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        <p className="wdx-more"><Link href="/en/offers/online-store">Online stores</Link><Link href="/en/seo-geo-aeo">SEO, GEO and AEO</Link><Link href="/en/paid-advertising">Paid advertising</Link><Link href="/en/work">Dewank work</Link><Link href="/en/contact">Contact</Link></p>
      </section>

      <section className="wdx-fit" aria-labelledby="wdx-fit-title">
        <div className="shell">
          <h2 id="wdx-fit-title">When you need a new website</h2>
          <ul>{fitFor.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="st-process wdx-process" id="process" aria-labelledby="wdx-process-title">
        <div className="st-facing">
          <h2 id="wdx-process-title">From the business goal to a working site</h2>
          <p>We start with the role of the site, the message and the path, then build the design and technology around them.</p>
        </div>
        <ol>{process.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <RelatedGuides guides={[{ href: "/en/guides/small-business-website-cost", title: "How much does a small business website cost?" }, { href: "/en/guides/why-website-does-not-generate-leads", title: "Why your website does not generate leads" }]} />

      <section className="shell wdx-faq" aria-labelledby="wdx-faq-title">
        <h2 id="wdx-faq-title">Frequently asked questions before we start</h2>
        <div>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
      </section>

      <section className="shell wdx-final">
        <h2>Send your current website, or describe the project</h2>
        <div>
          <p>We will say whether a landing page, a company website, an update to your current site or a custom project suits you, before you commit to a larger cost than needed.</p>
          <a className="button primary" href={contactLink} target="_blank" rel="noopener noreferrer">Discuss your website on WhatsApp <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
