import Link from "next/link";
import { enMetadata } from "../../_en/metadata";
import { OfferPrice } from "../../_en/lib/localized-price";
import { GuideArticle } from "../_en/guide-article";

const title = "How much does a small business website cost?";
const description = "What a small business website costs and why quotes differ: who builds it, pages, copy and features, running costs, and a checklist for comparing quotes.";
const businessCom = "https://www.business.com/articles/how-much-does-building-a-website-cost/";
const webfx = "https://www.webfx.com/web-design/pricing/website-costs/";

export const metadata = enMetadata(title, description, "/en/guides/small-business-website-cost");

const faqs: [string, string][] = [
  ["What is the average cost of a website for a small business?", "Published averages disagree because they mix different things: a site you build yourself, a five-page company site and an online shop. Decide the pages and features first, then compare quotes for that same scope. Our own five-page package has a fixed starting price, shown in this guide in your local currency."],
  ["Why do quotes for the same website differ so much?", "They are rarely for the same website. One quote may include copywriting, tracking, basic SEO and testing on phones, while another covers design only. Ask each provider to list what is included, what is excluded and what you will pay every year."],
  ["What does a website cost to run each year?", "Expect a domain and hosting as a minimum. You may also pay for business email, licences for a theme or plugins, maintenance, and the hours it takes to update content. Ask for these as a yearly total before you sign."],
  ["Is a website builder cheaper than hiring someone?", "The bill is usually lower and the work moves to you. You choose the layout, write the copy, connect the forms and fix the mobile view. That suits a simple site and an owner with time. It costs more than it saves if the site stays half finished."],
  ["Do I need a full website or a landing page?", "A landing page is enough when you promote one service with one action, for example from an advert. Choose a small website when customers compare several services, look you up by name, or want to check who you are before they get in touch."],
];

export default function SmallBusinessWebsiteCostGuide() {
  return (
    <GuideArticle
      slug="small-business-website-cost"
      title={title}
      description={description}
      crumb="Website cost"
      intro="Two quotes for the same business can be far apart and both be fair. This guide shows what you are paying for, what to leave out, and how to compare offers line by line."
      readTime="8 minutes"
      focus="Budget and scope"
      updated="21 December 2026"
      published="2026-12-21"
      modified="2026-12-21"
      answer={<p><strong>The cost of a small business website depends mainly on three things: who builds it, how many different page layouts it needs, and how much copy and functionality is included.</strong> Building it yourself costs least in money and most in time. A company site of about five pages usually costs less than a shop or a booking system. Add the yearly running costs before you compare quotes.</p>}
      toc={[
        ["short-answer", "The short answer"],
        ["options", "Four ways to get a website"],
        ["our-prices", "What our packages cost"],
        ["drivers", "What raises or lowers the price"],
        ["running-costs", "Costs after launch"],
        ["compare", "How to compare quotes"],
        ["save", "Where to save, and where not to"],
        ["brief", "A brief that gets you a real quote"],
        ["faq", "Frequently asked questions"],
      ]}
      faqs={faqs}
      ctaHeading="Want a known price and scope?"
      ctaText="Our small business website package covers up to five pages with WhatsApp, a contact form, analytics, basic SEO and a review before launch."
      ctaHref="/en/offers/small-business-website"
      ctaLabel="See the website package"
    >
      <h2 id="options">Four ways to get a website</h2>
      <div className="article-table"><table><thead><tr><th>Route</th><th>What you pay for</th><th>What you do yourself</th><th>Suits</th></tr></thead><tbody>
        <tr><td><strong>Website builder</strong></td><td>A subscription</td><td>Almost everything</td><td>A simple site and an owner with time</td></tr>
        <tr><td><strong>Freelancer</strong></td><td>A project fee</td><td>Often the copy, and the coordination</td><td>A clear brief and one main skill</td></tr>
        <tr><td><strong>Fixed-scope package</strong></td><td>A set price for listed items</td><td>Supplying information and approvals</td><td>A company site with standard needs</td></tr>
        <tr><td><strong>Custom agency project</strong></td><td>Discovery, design, development and testing</td><td>Decisions and feedback</td><td>Shops, portals, integrations or several languages</td></tr>
      </tbody></table></div>
      <p>Published estimates for the US market, in US dollars, as we read them on 21 December 2026:</p>
      <ul>
        <li><a className="article-link" href={businessCom} target="_blank" rel="noopener noreferrer">Business.com</a> says small businesses can expect to spend between $500 and $3,000.</li>
        <li><a className="article-link" href={webfx} target="_blank" rel="noopener noreferrer">WebFX</a>, an agency, puts a basic small business site at up to $500 with a website builder, and $500 to $5,000 or more from a freelancer or agency.</li>
      </ul>
      <p>Read these as a rough guide. They are not our prices, they cover different scopes, and an agency that sells websites has an interest in the number.</p>
      <h2 id="our-prices">What our packages cost</h2>
      <p>These are our current starting prices, shown in your local currency where we support it.</p>
      <div className="guide-price-grid">
        <article>
          <small>ONE SERVICE, ONE ACTION</small>
          <h3>Landing page</h3>
          <OfferPrice offerKey="landing-page-package" />
          <p>One page with copy, design, WhatsApp, a lead form, tracking and basic SEO. Domain and hosting are not in the base package.</p>
          <Link className="button" href="/en/offers/landing-page-package">See the landing page package</Link>
        </article>
        <article>
          <small>A COMPANY SITE</small>
          <h3>Small business website</h3>
          <OfferPrice offerKey="small-business-website" />
          <p>Up to five pages, mobile-friendly, with WhatsApp, a contact form, analytics and basic SEO. Domain, hosting and paid services are separate.</p>
          <Link className="button" href="/en/offers/small-business-website">See the website package</Link>
        </article>
      </div>
      <h2 id="drivers">What raises or lowers the price</h2>
      <div className="article-table"><table><thead><tr><th>Factor</th><th>Costs less</th><th>Costs more</th></tr></thead><tbody>
        <tr><td><strong>Pages</strong></td><td>Several pages that share one layout</td><td>Many pages, each designed differently</td></tr>
        <tr><td><strong>Copy</strong></td><td>You supply clear, final text</td><td>Research, interviews and writing from scratch</td></tr>
        <tr><td><strong>Images</strong></td><td>Good photos you already own</td><td>A shoot, illustration or video</td></tr>
        <tr><td><strong>Languages</strong></td><td>One</td><td>Two or more, above all with right-to-left text</td></tr>
        <tr><td><strong>Functions</strong></td><td>WhatsApp and a contact form</td><td>Payments, bookings, accounts or stock</td></tr>
        <tr><td><strong>Integrations</strong></td><td>Basic analytics</td><td>A CRM, an ERP or custom data</td></tr>
        <tr><td><strong>Decisions</strong></td><td>One person approves</td><td>Several people with separate rounds of changes</td></tr>
      </tbody></table></div>
      <p>Page layouts matter more than page count. Ten service pages that share a layout can take less design work than four pages that share nothing. If you sell products and have only phone photos, <Link className="article-link" href="/en/offers/ai-product-photography">AI product photography</Link> is one way to avoid a studio shoot.</p>
      <h2 id="running-costs">Costs after launch</h2>
      <p>Put these beside the build price and ask for a yearly total:</p>
      <ul>
        <li>Domain renewal, registered in your name and under your own email address.</li>
        <li>Hosting, and what happens if you want to move.</li>
        <li>Business email for each person who needs it.</li>
        <li>Licences for themes, plugins or a builder subscription.</li>
        <li>Maintenance: updates, backups and someone to call when a form stops working.</li>
        <li>Content and SEO work, if you expect the site to win searches over time.</li>
      </ul>
      <h2 id="compare">How to compare quotes</h2>
      <p>Send every provider the same brief, then fill in one row per question. Missing answers usually turn into extra invoices.</p>
      <div className="article-table"><table><thead><tr><th>Ask</th><th>A good answer</th></tr></thead><tbody>
        <tr><td><strong>Who writes the copy?</strong></td><td>It says which pages, and how much text for each</td></tr>
        <tr><td><strong>How many rounds of changes?</strong></td><td>A number, and the cost of going over it</td></tr>
        <tr><td><strong>Who owns the domain, the code and the accounts?</strong></td><td>You do, in writing</td></tr>
        <tr><td><strong>What is tested before launch?</strong></td><td>Forms, links, tracking, and real phones</td></tr>
        <tr><td><strong>What will we measure?</strong></td><td>Enquiries and WhatsApp clicks as well as visits</td></tr>
        <tr><td><strong>What is not included?</strong></td><td>A written list</td></tr>
        <tr><td><strong>What happens in the first weeks?</strong></td><td>A support period with dates</td></tr>
      </tbody></table></div>
      <h2 id="save">Where to save, and where not to</h2>
      <p><strong>Reasonable to cut:</strong> animation, extra pages nobody has asked for, a blog you will not update, and features you might need next year.</p>
      <p><strong>Risky to cut:</strong> the copy on your main service page, the mobile version, testing the contact form, and tracking. A cheap site that loses enquiries quietly is the expensive option. The usual leaks are listed in <Link className="article-link" href="/en/guides/why-website-does-not-generate-leads">why your website does not generate leads</Link>.</p>
      <h2 id="brief">A brief that gets you a real quote</h2>
      <p>Seven lines are enough:</p>
      <ol>
        <li>What the business does, and for whom.</li>
        <li>The one action you want visitors to take.</li>
        <li>The pages you need, by name.</li>
        <li>The languages.</li>
        <li>What you already have: logo, photos, text, domain.</li>
        <li>The tools the site must connect to.</li>
        <li>Your launch date and who approves the work.</li>
      </ol>
      <p>If your site already exists and you are deciding whether to rebuild it, start with <Link className="article-link" href="/en/guides/seo-audit-checklist">an SEO audit</Link>. Some sites need repairs, and a rebuild can wait. For larger projects, see our <Link className="article-link" href="/en/website-design">website design and development service</Link>.</p>
    </GuideArticle>
  );
}
