import { offerGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import SalesTools from "@/app/components/sculpted/sales-tools";
import { PromotionalPrice, PromotionalDeadline } from "@/app/(ar)/offers/promotional-price";
import { resolveCurrentOfferPrice } from "@/app/(ar)/offers/offer-pricing";
import "@/app/components/crm-contact-preview.css";
import { crmVisible } from "@/app/lib/crm/capture-mode";
import { CrmOfferActions } from "@/app/components/crm-offer-actions";
import Link from "next/link";
import { enMetadata } from "../../_en/metadata";
import { Footer } from "../../_en/parity/footer";
import { Header } from "../../_en/parity/header";
import { OfferPrice } from "../../_en/lib/localized-price";
import { whatsappHref } from "../../_en/lib/site";
import { EnOfferSticky } from "../offer-sticky-en";
import { ContentGallery } from "../../../../(ar)/offers/30-day-content-package/content-gallery";
import { ContentSectors, contentExtraFaqs } from "../../../../(ar)/offers/30-day-content-package/content-extras";
import { monthCopyEn } from "../../../../(ar)/offers/30-day-content-package/month-copy-en";
import { MonthOrderSync, MonthStudio } from "../../../../(ar)/offers/30-day-content-package/month-studio";
// The Arabic offer's layout and styles, reused unchanged. English-only direction and type overrides follow.
import "../../../../(ar)/offers/offers-page.css";
import "../../../../(ar)/offers/offer-trust.css";
import "../../../../(ar)/offers/offer-studio.css";
import "../../../../(ar)/offers/30-day-content-package/content-extras.css";
import "../../../../(ar)/offers/30-day-content-package/month-studio.css";
import "../../_en/parity/service-pages.en.css";
import "../../_en/styles/hide-arabic-widgets.css";

export const metadata = enMetadata(
  "Social Media Post Design and Content Package",
  "A 30-day social media content package: 10 custom posts, 5 stories, one reel, captions, a publishing plan and a bio review. Not a monthly account contract.",
  "/en/offers/30-day-content-package",
);

const deliverables = [
  ["10 social media post designs", "Custom designs consistent with your business, not repeated ready-made templates."],
  ["5 story designs", "Stories built to drive interaction, present your service or move people to act."],
  ["One reel", "A short reel edited from the images or videos you send us."],
  ["Ideas and captions", "A clear idea and ready-to-publish copy for each piece of content."],
  ["30-day publishing plan", "A suggested publishing order, so you know what to post and when."],
  ["Bio and call-to-action review", "A review of your core message and how visitors are directed to the next step."],
];

const processSteps = [
  ["Send your business", "Your business type and goal, in one WhatsApp message."],
  ["We review your needs", "And tell you from the start if they are outside the package."],
  ["You approve the direction", "The style and the delivery dates, before we expand production."],
  ["You receive the content", "With two rounds of design revisions within the scope."],
];

const contentFits = [
  "You have a clear business or service and need a more professional presence.",
  "Your main need is ideas, design, captions and consistency.",
  "You want a month of content before committing to full monthly management.",
  "You can send us photos or videos for the reel when needed.",
];

const managementFits = [
  "You need continuous posting and scheduling on the account.",
  "You need help answering comments and messages. Replies are included only in the second and third plans.",
  "You need ongoing monthly reports and optimisation.",
  "You need several platforms or a larger team.",
];

const faqItems = [
  ["Is this full management of a social media account?", "No. This is a 30-day content production package: ideas, design, captions, a publishing plan and a bio review. It does not include daily posting, message handling or paid campaigns."],
  ["What is the difference between this package and monthly management?", "This package suits you if your main need is producing content with a clear scope and price. Monthly management can include continuous posting, follow-up and reporting as agreed, so its scope and price are different."],
  ["How can I check if this package suits my business?", "Get a free initial consultation on WhatsApp. We review your needs and explain whether the package fits or whether you need monthly management or a different scope."],
  ["How much does one month of content delivery cost?", "The price on this page is the full package price for your country: 10 posts, 5 stories, one reel, ideas, captions and a publishing plan. For the wider monthly management service, see the pricing section of our social media management page."],
  ["How long does delivery take?", "Usually 10 to 14 working days after we receive the information and materials we need and the direction is approved."],
  ["What if the direction does not suit me?", "We agree a clear direction before expanding production, and the package includes two rounds of design revisions within the agreed scope."],
];

const [definition, ...extraFaqs] = contentExtraFaqs.en;
const allFaqs = [definition, ...faqItems, ...extraFaqs];

export default function ContentOfferPage() {
  const contactLink = whatsappHref("Hello Dewank, I would like to start the 30-day content package for my business. My business is: ");
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://dewank.com/en/offers/30-day-content-package#service",
    name: "30-day social media content package",
    description: "A content package for 30 days with 10 custom posts, 5 story designs and one reel, plus ideas, captions, a publishing plan and a bio and call-to-action review. It is not a full monthly account management contract.",
    serviceType: ["Social media content creation", "Social media design"],
    provider: { "@id": "https://dewank.com/#organization" },
    areaServed: "Worldwide",
    url: "https://dewank.com/en/offers/30-day-content-package",
    inLanguage: "en",
    offers: { "@type": "Offer", price: String(resolveCurrentOfferPrice("30-day-content-package", "US").amount), priceCurrency: "USD", availability: "https://schema.org/InStock", url: "https://dewank.com/en/offers/30-day-content-package" },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };

  return (
    <main data-sales={sharedFrameEnabled ? "30-day-content-package" : undefined} id="main-content" className="inner-page offers-page content-offer-page st-page en-service" lang="en" dir="ltr">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={false} guide={offerGuide("30-day-content-package", false)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://dewank.com/en" }, { "@type": "ListItem", position: 2, name: "Offers", item: "https://dewank.com/en/offers" }, { "@type": "ListItem", position: 3, name: "30-day content package", item: "https://dewank.com/en/offers/30-day-content-package" }] }) }} />

      <section className="st-hero" aria-labelledby="mst-title">
        <div className="st-head">
          <div>
            <h1 id="mst-title">A month of social media content<br/><em>delivered in one batch</em></h1>
            <p className="st-price-line">The complete package is <span className="cp-price"><OfferPrice offerKey="30-day-content-package" className="cp-price-value" /></span>: 10 posts, 5 stories, one reel and a 30-day plan.</p>
          </div>
          <div className="st-lead">
            <p>Type your business name and see what your month looks like. We prepare the ideas, designs, captions and publishing plan. Your team publishes and replies.</p>
            <a id="order-cta" className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start your content month <span>→</span></a>
          </div>
        </div>
        <MonthStudio copy={monthCopyEn} locale="en" orderHref={contactLink} />
      </section>

      <section className="shell offer-deliverables st-includes" aria-labelledby="st-includes-title">
        <div>
          <h2 id="st-includes-title">What does the social media content package include?</h2>
          <dl>{deliverables.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <aside className="offer-price-panel dp-pilot-panel cp-panel" aria-label="Package price">
          <small>Full package price</small>
          <PromotionalPrice offerKey="30-day-content-package" locale="en" decisionLayout />
          <ul className="dp-pilot-benefits" aria-label="Trust and reassurance"><li>No monthly contract</li><li>Direction approved first</li><li>Two revision rounds</li></ul>
          <p className="cp-assure">You approve the direction before production, and two rounds of design revisions are included in the price. Account management and ads are not included.</p>
          <a id="order-panel" className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start your content month <span>→</span></a>
          <PromotionalDeadline offerKey="30-day-content-package" locale="en" />
          <p className="cp-monthly"><Link href="/en/social-media-content#monthly-management">Want us to handle publishing and follow-up? Compare monthly plans</Link></p>
        </aside>
      </section>

      <ContentGallery locale="en" />

      <section className="cp-choose" aria-labelledby="cp-choose-title">
        <h2 id="cp-choose-title">Do you need content only, or full management?</h2>
        <div>
          <article><h3>This package suits you if</h3><ul>{contentFits.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article><h3>Choose monthly management if</h3><ul>{managementFits.map((item) => <li key={item}>{item}</li>)}</ul><Link href="/en/social-media-content#monthly-management">See monthly management →</Link></article>
        </div>
      </section>

      <section className="st-process" aria-labelledby="st-process-title">
        <div className="st-facing">
          <h2 id="st-process-title">How we prepare your month</h2>
          <p>Usually 10–14 working days, after we receive the information and materials we need and the direction is approved.</p>
        </div>
        <ol>{processSteps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <ContentSectors locale="en" />

      <section className="shell offer-faq" id="faq" aria-labelledby="offer-faq-title">
        <div className="offer-faq-head"><h2 id="offer-faq-title">Questions about the content package and its price</h2></div>
        <div className="offer-faq-list">{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        <p className="cp-links"><Link href="/en/social-media-content#monthly-management">Compare the package with monthly social media management</Link><Link href="/en/offers/ai-product-photography">Need commercial photos of your products? See remote product photography</Link></p>
      </section>

      <section id="order-final" className="shell offer-final-cta">
        <span className="offer-kicker">One-time delivery · <OfferPrice offerKey="30-day-content-package" className="offer-kicker-price" /></span>
        <h2>Start next month with content ready</h2>
        <p>Send us your business type. We will check whether the 30-day package is the right fit, or whether you need a wider monthly service, then explain the next step.</p>
        <CrmOfferActions enabled={crmVisible} locale="en" offer="30-day-content-package"><a className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start your content month <span>→</span></a></CrmOfferActions>
      </section>

      <EnOfferSticky watchIds={["order-cta", "month-studio", "order-panel", "order-final", "order-footer"]} href={contactLink} label="Start your month" priceLabel="Complete package" offerKey="30-day-content-package" />
      <MonthOrderSync copy={monthCopyEn} locale="en" />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
