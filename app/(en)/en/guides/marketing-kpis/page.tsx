import Link from "next/link";
import { enMetadata } from "../../_en/metadata";
import { GuideArticle } from "../_en/guide-article";

const title = "Marketing KPIs: the key measures businesses should track";
const description = "A practical guide to marketing KPIs: reach, CTR, conversion rate, cost per lead, CAC, ROAS and revenue, and how operational and business measures differ.";

export const metadata = enMetadata(title, description, "/en/guides/marketing-kpis");

const metrics = [
  ["Reach and impressions", "Useful for seeing how far a message travels, but on its own they do not prove demand or any business effect."],
  ["Click-through rate (CTR)", "Measures how well an advert or link turns exposure into a visit. It often reveals the strength of the message or how well it suits the audience."],
  ["Conversion rate", "The share of visitors who complete the action you want. It links the quality of the visit to the clarity of the page, the offer and the call to action."],
  ["Cost per lead (CPL)", "The cost of a potential customer. Read it together with lead quality, because a low number can hide weak opportunities."],
  ["Customer acquisition cost (CAC)", "The cost of winning an actual customer. It matters more than cost per lead once sales and follow-up data are available."],
  ["Return on ad spend (ROAS)", "The revenue attributed to advertising spend. Useful for campaigns, but it does not always include the full cost of marketing and operations."],
  ["Lead-to-sale rate", "The share of opportunities that become sales. It shows the effect of qualification, response speed and follow-up alongside the quality of the marketing."],
  ["Revenue and pipeline", "The measure closest to the business goal: the value of the sales or opportunities that marketing produced in a defined period."],
];

export default function MarketingKpisGuide() {
  return (
    <GuideArticle
      slug="marketing-kpis"
      datePublished="2026-10-12"
      title={title}
      description={description}
      crumb="Marketing KPIs"
      intro="A KPI dashboard is not a wall of numbers. A good indicator answers one question: are we moving towards a business goal, and if not, where is the customer leaking out?"
      readTime="8 minutes"
      focus="Measurement and decisions"
      answer={<p>Start from the final result and work backwards: <strong>revenue or pipeline → customers → qualified opportunities → conversions → visits → impressions.</strong> The closer an indicator is to sales, the more it should guide your decisions.</p>}
      toc={[
        ["short-answer", "The short answer"],
        ["metrics", "The KPIs you need"],
        ["stages", "Measures by stage of the journey"],
        ["formulas", "The core formulas"],
        ["limits", "What each measure cannot tell you"],
        ["whole-journey", "Do not read the advert on its own"],
        ["decisions", "Turning measures into decisions"],
        ["faq", "Frequently asked questions"],
      ]}
      faqs={[
        ["How many KPIs should a business track?", "Choose one primary measure for each goal, and a small set of diagnostic measures to explain changes in it. A long list of numbers rarely changes a decision."],
        ["Which KPI matters most?", "The one closest to the business result you need, such as qualified opportunities or revenue. Reach and engagement are useful signals but rarely the goal."],
        ["Should I use ROAS or CAC?", "Use ROAS to judge campaigns and CAC to judge the business. Where the sales data is reliable, CAC gives a fuller picture of what a customer costs."],
        ["Why does marketing not bring customers despite regular posting?", "Usually because posting measures activity, and decisions need something more. Check whether the message says who the offer is for and why now, whether the page leads to one clear action, whether enquiries are answered within hours, and whether the measures are tied to sales. Fix the weakest link first."],
        ["Is ROAS enough to judge marketing?", "No. ROAS measures the return on advertising alone. Use it with CAC, profitability and attribution quality to see whether the business is actually growing."],
      ]}
      ctaHeading="Too many numbers?"
      ctaText="We decide which measures are worth tracking, and which to ignore, so that your reports become a tool for growth rather than an archive."
      ctaHref="/en/contact"
      ctaLabel="Discuss your measurement"
    >
      <h2 id="metrics">The KPIs businesses need</h2>
      {metrics.map(([heading, body]) => <section key={heading}><h3>{heading}</h3><p>{body}</p></section>)}
      <h2 id="stages">Measures by stage of the journey</h2>
      <div className="article-table"><table><thead><tr><th>Stage</th><th>Suitable measures</th></tr></thead><tbody>
        <tr><td>Awareness</td><td>Reach, impressions, video views</td></tr>
        <tr><td>Interest</td><td>CTR, engagement, landing page views</td></tr>
        <tr><td>Conversion</td><td>Conversion rate, CPL, qualified leads</td></tr>
        <tr><td>Sales</td><td>Lead-to-sale rate, CAC, revenue, ROAS</td></tr>
        <tr><td>Retention</td><td>Repeat purchase, retention, and lifetime value where the data exists</td></tr>
      </tbody></table></div>
      <h2 id="formulas">The core formulas</h2>
      <div className="article-table"><table><thead><tr><th>Measure</th><th>Formula</th><th>What it tells you</th></tr></thead><tbody>
        <tr><td>CTR</td><td>Clicks ÷ impressions × 100</td><td>How well the message moves people to a visit</td></tr>
        <tr><td>Conversion rate</td><td>Conversions ÷ visits × 100</td><td>How well the page and the next step work</td></tr>
        <tr><td>CPL</td><td>Spend ÷ leads</td><td>The cost of an enquiry, not of a customer</td></tr>
        <tr><td>Lead-to-sale rate</td><td>New customers ÷ leads × 100</td><td>The quality of opportunities and follow-up</td></tr>
        <tr><td>CAC</td><td>Total acquisition cost ÷ new customers</td><td>The real cost of a customer, including attributable team and tool costs</td></tr>
        <tr><td>ROAS</td><td>Attributed revenue ÷ ad spend</td><td>The return on advertising alone</td></tr>
      </tbody></table></div>
      <h3>A worked example</h3>
      <p>Assume 10,000 currency units of ad spend, 40 leads, 10 new customers, 16,000 units of total acquisition cost and 30,000 units of attributed revenue. The figures are illustrative.</p>
      <ul>
        <li>CPL = 10,000 ÷ 40 = 250</li>
        <li>Lead-to-sale rate = 10 ÷ 40 = 25%</li>
        <li>CAC = 16,000 ÷ 10 = 1,600</li>
        <li>ROAS = 30,000 ÷ 10,000 = 3.0</li>
      </ul>
      <p>ROAS looks healthy at 3.0. CAC, however, is 6.4 times the cost per lead (1,600 against 250). It is the figure that decides profitability once team and tool costs are included.</p>
      <h2 id="limits">What each measure cannot tell you</h2>
      <ul>
        <li><strong>CTR:</strong> curious clicks can lift it without buyers. Read it alongside visit quality and qualified enquiries.</li>
        <li><strong>CPL:</strong> a cheap enquiry is not always a customer. Do not judge a channel on this number alone.</li>
        <li><strong>ROAS:</strong> depends on attribution, leaves out production, management and tool costs, and can lag in long sales cycles.</li>
        <li><strong>CAC:</strong> needs reliable sales data, a defined time window and a clear rule for sharing team costs.</li>
        <li><strong>Attribution:</strong> ad platforms each claim overlapping results, and GA4 and your CRM often disagree. Choose one source per decision and explain the gap.</li>
      </ul>
      <h2 id="whole-journey">Do not read the advert on its own</h2>
      <p>If CTR is good but sales are weak, the problem may lie in the page, the offer or the follow-up. Review <Link className="article-link" href="/en/paid-advertising">paid advertising</Link>, <Link className="article-link" href="/en/seo-geo-aeo">SEO and AEO</Link>, and <Link className="article-link" href="/en/whatsapp-crm-automation">WhatsApp automation and CRM</Link> as connected parts of the same measurement path.</p>
      <h2 id="decisions">Turning measures into decisions</h2>
      <p>Choose one primary indicator for each goal and a small group of diagnostic indicators behind it. If your business needs a broader system, start with the <Link className="article-link" href="/en/digital-marketing">digital marketing strategy</Link> or look at <Link className="article-link" href="/en/services">Dewank&apos;s services</Link>.</p>
    </GuideArticle>
  );
}
