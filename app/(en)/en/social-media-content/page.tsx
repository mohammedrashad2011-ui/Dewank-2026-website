import Decision from "@/app/components/sculpted/decision";
import { serviceGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import "@/app/components/sculpted/social.css";
import "./hero-size.en.css";
import Link from "next/link";
import { enMetadata } from "../_en/metadata";
import { Footer } from "../_en/parity/footer";
import { Header } from "../_en/parity/header";
import { RelatedGuides } from "../_en/parity/related-guides";
import { OfferPrice } from "../_en/lib/localized-price";
import { whatsappHref } from "../_en/lib/site";
import { SocialArt, SocialPaths, SocialProblems, SocialSamples, SocialSectors, socialExtraFaqs } from "../../../(ar)/services/social-media-content/social-extras";
// The Arabic social media page's layout and styles, reused unchanged. English-only direction and type overrides follow.
import "../../../(ar)/services/social-media-content/social-media-content.css";
import "../../../(ar)/services/social-media-content/content-spacing-fix.css";
import "../../../(ar)/services/social-media-content/content-guides.css";
import "../../../(ar)/services/social-media-content/social-extras.css";
import "../_en/parity/service-pages.en.css";
import "../_en/styles/hide-arabic-widgets.css";

export const metadata = enMetadata(
  "Social Media Management Services and Content",
  "Social media management services for businesses worldwide: strategy, design, captions, publishing and reporting. Start with a 30-day package or monthly plan.",
  "/en/social-media-content",
);

const deliverables = [
  ["Content strategy", "We define the message, the audience, the content themes, the tone and the business goal before any design begins."],
  ["Ideas and planning", "We turn your goals into an organised content calendar that combines awareness, trust and demand, instead of random posting."],
  ["Design and captions", "Designs consistent with your identity, and clear copy that leads the follower to a simple next step."],
  ["Publishing and development", "Organised publishing, reviews of results, and direction changes based on engagement, enquiries and outcomes."],
];

const scopeItems = [
  ["Platforms and scope", "All monthly plans cover Instagram and Facebook. Additional platforms are quoted separately."],
  ["Volume of content and publishing", "Choose 8, 16 or 20 content pieces per month, depending on your plan. We adapt the content for both accounts and publish it after your approval."],
  ["Writing, design and video", "We state who writes, who designs and who publishes, how many review rounds are included, and when a video needs material from you."],
  ["What is priced separately", "The top plan includes management of one campaign. Ad spend is separate, and you provide photos and footage; we do not offer on-site shoots."],
];

const guideLinks = [
  { href: "/en/social-media-content#pricing", title: "How is social media management priced?", text: "The difference between ongoing management and a defined content package, and what each one covers." },
  { href: "/en/website-design", title: "Followers but few enquiries?", text: "When the problem is the offer, the trust, the calls to action or the website after the click, more posts will not solve it." },
  { href: "/en/digital-marketing", title: "How content fits a marketing budget", text: "Separating content management, campaigns, advertising spend and production before you set a budget." },
];

const faqItems = [
  ["How much does social media management cost?", "See the starting price on each plan above. Plans include 8, 16 or 20 monthly pieces across Instagram and Facebook. The campaign plan’s 20 pieces include 4 Stories to support the campaign. Pricing depends on what we handle: publishing, publishing and replies, or a paid campaign as well. If your team publishes and replies, choose one-time 30-day content delivery."],
  ["Is the service just designing posts?", "No. Design is part of a system that starts with strategy and ideas, and includes captions, a publishing plan and continuous improvement."],
  ["Can I start with a one-month package?", "Yes. There is a ready 30-day content package for those who want a fast start, with a defined scope and deliverables, and without a long monthly management contract."],
  ["What is the difference between account management and the 30-day package?", "With the 30-day content package, you get ready-to-publish content and handle posting and replies. With a monthly plan, we publish on both accounts. The two higher plans also handle replies within their stated limits."],
  ["Does the service include advertising management?", "The Enquiry Campaign plan includes management of one Meta campaign. You can also request campaign management separately. You pay Meta directly for ad spend, outside your plan fee."],
  ["How many posts do I need each month?", "Choose 8, 16 or 20 content pieces per month. Each plan shows the mix of posts, Stories and Reels. The total is shared across both accounts."],
  ["Will social media management bring sales?", "It can support sales but cannot guarantee them. Results depend on the clarity of the offer, trust, response speed and how easy it is to order. That is why we measure enquiries and qualified leads, not likes alone."],
  ["My account exists but needs tidying up. Do I need full management?", "Not necessarily. If the account needs a bio, a call to action, highlights and a clear visual direction, the 14-day account upgrade may suit you better than monthly management."],
];

const allFaqs = [...faqItems, ...socialExtraFaqs.en];

export default function SocialMediaContentPage() {
  const contactLink = whatsappHref("Hello Dewank, I would like to start social media management for my business. My business and account link: ");
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://dewank.com/en/social-media-content#service",
    name: "Social media management and content creation",
    provider: { "@id": "https://dewank.com/#organization" },
    areaServed: "Worldwide",
    url: "https://dewank.com/en/social-media-content",
    description: "Social media management and content creation for businesses worldwide: strategy, ideas, design, captions, publishing plans and development reporting.",
    inLanguage: "en",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://dewank.com/en" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://dewank.com/en/services" },
      { "@type": "ListItem", position: 3, name: "Social media management", item: "https://dewank.com/en/social-media-content" },
    ],
  };

  return (
    <main data-social={sharedFrameEnabled ? "" : undefined} id="main-content" className="inner-page content-service-page en-service" lang="en" dir="ltr">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />

      <section className="content-hero shell">
        <div className="content-hero-copy">
          <span className="section-label">Social media management and content</span>
          <h1>Social media management that builds<br /><em>presence and demand</em></h1>
          <p>We turn your accounts from scattered posts into a content system with a clear message, ideas, design, captions and a publishing plan that serves a business goal, not only a filled calendar.</p>
          <div className="content-actions">
            {sharedFrameEnabled && <a className="social-jump" data-social-jump="" href="#monthly-management">Compare monthly plans <span aria-hidden="true">↓</span></a>}
            <a className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start managing your account <span>→</span></a>
            <Link className="button secondary" href="/en/offers/30-day-content-package"><span>30-day package · <OfferPrice offerKey="30-day-content-package" className="sm-price-value" /></span></Link>
          </div>
          <p className="sm-microcopy">No commitment. Send your business and account link, and you receive a written scope and price before you pay.</p>
        </div>
        {sharedFrameEnabled ? <SocialArt locale="en" /> : <div className="content-orbit" aria-hidden="true"><i /><i /><i /><i /></div>}
      </section>
      {sharedFrameEnabled && <Decision ar={false} data={serviceGuide("social-media-content", false)} />}

      <SocialSamples locale="en" />

      <SocialPaths locale="en" />

      <section className="content-steps shell">
        <div className="content-section-head"><span className="section-label">What the service includes</span><h2>From strategy to publishing<br /><em>Every step has a purpose</em></h2></div>
        <div className="content-step-grid">{deliverables.map(([title, text], index) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        <SocialProblems locale="en" />
      </section>

      <section className="content-steps content-scope shell" aria-labelledby="content-scope-title">
        <div className="content-section-head"><span className="section-label">Before you commit</span><h2 id="content-scope-title">A clear written scope<br /><em>Before you pay for anything</em></h2></div>
        <div className="content-step-grid">{scopeItems.map(([title, text], index) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="content-system shell">
        <div><span className="section-label">How we work</span><h2>Content is part of the customer journey,<br /><em>not a separate island</em></h2></div>
        <div className="content-system-card"><p>We connect what you publish to what you want the audience to do after watching: follow, save, enquire, visit the website or request a service. That is why the plan starts from the business goal, not the number of posts.</p><Link href="/en/digital-marketing">See digital marketing strategy <span>→</span></Link></div>
      </section>

      <section className="content-guides shell" aria-labelledby="content-guides-title">
        <div className="content-guides-head">
          <div><span className="section-label">Before you decide</span><h2 id="content-guides-title">Start with the question you face<br /><em>Then choose the right scope of content</em></h2></div>
          <p>If your search starts with price, with weak enquiries, or with the whole marketing budget, these pages take you to the right place rather than mixing intentions in one offer.</p>
        </div>
        <div className="content-guides-grid">
          {guideLinks.map((guide, index) => (
            <Link className="content-guide-card" href={guide.href} key={guide.href}>
              <div className="content-guide-top"><span>Related page 0{index + 1}</span><span className="content-guide-arrow" aria-hidden="true">↗</span></div>
              <h3>{guide.title}</h3>
              <p>{guide.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <SocialSectors locale="en" />

      <section className="content-faq shell">
        <span className="section-label">Frequently asked questions</span><h2>Before you choose a package</h2>
        <div>{allFaqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="content-final shell"><h2>Make content work<br /><em>inside a clear plan</em></h2><div className="content-final-actions"><a className="button primary offer-consultation-cta" href={contactLink} target="_blank" rel="noopener noreferrer">Start managing your account <span>→</span></a><Link href="/en/contact">Or write to us from the contact page</Link></div></section>
      <RelatedGuides guides={[{ href: "/en/guides/social-media-not-generating-leads", title: "Your account looks good but does not bring customers" }]} />
      <Footer />
    </main>
  );
}
