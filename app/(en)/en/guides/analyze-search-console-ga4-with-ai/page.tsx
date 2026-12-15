import Link from "next/link";
import { enMetadata } from "../../_en/metadata";
import { GuideArticle } from "../_en/guide-article";

const title = "Analyse Search Console and GA4 with AI: a practical guide";
const description = "Connect Search Console and GA4 to AI with read-only access, ask the right questions and turn the numbers into growth decisions, with limits and privacy.";

export const metadata = enMetadata(title, description, "/en/guides/analyze-search-console-ga4-with-ai");

const faqs: [string, string][] = [
  ["Can AI analyse Search Console and GA4 directly?", "Yes, through connectors that read your account data and pass it to the tool, so you ask in plain language and get answers based on your own numbers. In our setup access is read-only: the tool does not change your account, ads or tags."],
  ["Where does my data go when I ask the tool a question?", "The figures the tool reads from Search Console and GA4 are sent to the Claude service for analysis. We work with read-only access, do not copy your data into our systems, and you can revoke access at any time from your Google account. Review Anthropic's privacy policy before you start, and do not put your customers' personal data into questions."],
  ["Are the numbers from AI accurate?", "It can misread a figure or overstate a conclusion, especially with small samples. Always ask it to show the original numbers and the period, and compare them with the Search Console or GA4 report before a costly decision."],
  ["Do I need programming skills?", "No. After the connection you type questions the way you write a message. At handover we teach you the basic questions and how to check the answer."],
  ["What is the difference between Search Console and GA4?", "Search Console shows how your site appeared in Google results before the visit: queries, impressions, clicks and position. GA4 shows what visitors did after arriving: where they came from, which pages they viewed and which key events they recorded."],
  ["When will I see the effect of the changes?", "There is no guaranteed date. Google needs time to recrawl and Search Console data arrives days late. Watch the same pages for two to four weeks and compare them with the previous equal period; do not judge from a few days."],
  ["How much does the setup cost?", "The price is shown in your currency on the offer page and is a single payment for setup and handover. The Claude subscription is paid directly to Anthropic and is not part of the price."],
];

const tools = [
  ["How did my site appear in Google?", "Search Console", "Impressions, clicks, click-through rate and average position by query and page"],
  ["Where do visitors come from and what do they do?", "GA4", "Sessions by channel and landing page, and engagement"],
  ["Do visits turn into enquiries?", "GA4", "Key events: WhatsApp clicks, form submissions and bookings"],
  ["Which page deserves work first?", "Both together", "A page with many impressions and few clicks, or visits with no key events"],
];

const decisions = [
  ["Many impressions, low click-through", "The title and description do not match what people search for", "Rewrite the title and description using the query's own wording"],
  ["Position between 8 and 20", "The page is close to page one", "Strengthen subheadings, the direct answer and internal links"],
  ["Many clicks, no enquiries", "A problem with the message, trust or tracking", "Review the page and confirm WhatsApp and form events are recorded"],
  ["A channel brings visits but no key events", "The wrong audience or incomplete tracking", "Check the landing page before spending more"],
];

const questions = [
  "Which queries had many impressions in the last 28 days but a click-through rate under 1%?",
  "Which pages rank between 8 and 20 and have more than 30 impressions?",
  "Which channels did GA4 sessions come from, and which recorded key events?",
  "Which landing pages get many visits but no WhatsApp clicks or form submissions?",
  "Compare the last 28 days with the previous 28: what changed in impressions and clicks?",
];

export default function AnalyzeSearchConsoleGa4Guide() {
  return (
    <GuideArticle
      slug="analyze-search-console-ga4-with-ai"
      title={title}
      description={description}
      crumb="Analysing data with AI"
      intro="You have plenty of numbers in Search Console and GA4, but the decision is unclear: which page to improve first, and which channel deserves spend? This guide shows how AI shortens the path from numbers to a decision, and where its limits are."
      readTime="9 minutes"
      focus="Analytics and AI"
      updated="16 December 2026"
      published="2026-12-16"
      modified="2026-12-16"
      answer={<p><strong>You can connect Search Console and GA4 to an AI tool such as Claude Code with read-only access</strong> and ask about your site in plain language. The tool returns a list of the pages and queries worth improving first. The numbers are a reading, not a guarantee: verify them and measure the effect after at least two weeks.</p>}
      toc={[
        ["short-answer", "The short answer"],
        ["two-tools", "What each report answers"],
        ["why-ai", "Why AI helps here"],
        ["how-to-connect", "How the connection works"],
        ["questions", "Five questions to start with"],
        ["real-example", "A real example"],
        ["decisions", "From numbers to a growth decision"],
        ["limits", "Limits not to ignore"],
        ["privacy", "Privacy and security"],
        ["diy-or-setup", "Do it yourself or order the setup?"],
        ["faq", "Frequently asked questions"],
      ]}
      faqs={faqs}
      ctaHeading="Want to ask your data and get a decision?"
      ctaText="We connect Search Console and GA4 with read-only access and prepare three reports, a handover session and seven days of support."
      ctaHref="/en/offers/claude-code-marketing"
      ctaLabel="Compare plans"
    >
      <h2 id="two-tools">What each report answers</h2>
      <p>Confusing the two tools wastes the decision. Search Console describes what happens before the visit, and GA4 what happens after it. Neither is enough alone.</p>
      <div className="article-table"><table><thead><tr><th>Question</th><th>Tool</th><th>Measures</th></tr></thead><tbody>{tools.map(([q, tool, metrics]) => <tr key={q}><td><strong>{q}</strong></td><td>{tool}</td><td>{metrics}</td></tr>)}</tbody></table></div>
      <p>To choose which measures to track, see the guide on <Link className="article-link" href="/en/guides/marketing-kpis">marketing KPIs</Link>. For the official details of the performance report, see <a className="article-link" href="https://support.google.com/webmasters/answer/7576553" target="_blank" rel="noopener noreferrer">Search Console Help</a>.</p>
      <h2 id="why-ai">Why AI helps here</h2>
      <p>The problem is not missing data. The reports show long tables, and a business owner has no time to compare periods, sort queries and link a page to a channel. AI reads the tables, groups them and orders them by your question. Instead of two hours between reports, you ask a clear question and get a first list within minutes.</p>
      <h2 id="how-to-connect">How the connection works</h2>
      <ol>
        <li><strong>Read access:</strong> you grant the work account read access to Search Console and GA4. No passwords are shared.</li>
        <li><strong>A data connector:</strong> an intermediary tool (known as MCP) lets Claude Code read reports from your account.</li>
        <li><strong>Ready questions:</strong> we prepare three core reports on search, landing pages and recorded enquiries.</li>
        <li><strong>A handover session:</strong> you try the questions yourself and learn how to check the answer.</li>
      </ol>
      <p>See plans and the price in your currency on the <Link className="article-link" href="/en/offers/claude-code-marketing">Claude Code setup for GA4 and Search Console</Link> page.</p>
      <h2 id="questions">Five questions to start with</h2>
      <ol>{questions.map((q) => <li key={q}>{q}</li>)}</ol>
      <p>Each time, ask for the original figures and the period next to the conclusion, so you can check them yourself.</p>
      <h2 id="real-example">A real example from a business website</h2>
      <p>These results come from Search Console and GA4 for a real site we work on, for 14 November to 12 December 2026. The numbers are small, so read them as a direction, not a final fact.</p>
      <div className="article-table"><table><thead><tr><th>What the data showed</th><th>Measure</th><th>Decision</th></tr></thead><tbody>
        <tr><td><strong>One guide article</strong></td><td>915 impressions and 8 clicks (0.9% click-through) at position 7.8</td><td>Rewrite the title and description to match real queries such as an unreserved business name</td></tr>
        <tr><td><strong>An automation service page</strong></td><td>The most-clicked page (13 clicks) at position 16.5</td><td>Strengthen a subheading and the description around the exact query wording</td></tr>
        <tr><td><strong>Visits from AI assistants</strong></td><td>24 sessions in 28 days with no key events, half on one offer page</td><td>Protect and support that page rather than change it</td></tr>
      </tbody></table></div>
      <p>We applied the title and description changes and will compare the same pages after two weeks. We do not credit any improvement to them before measuring, especially as the site changed its design after this period, so the two effects will overlap.</p>
      <h2 id="decisions">From numbers to a growth decision</h2>
      <div className="article-table"><table><thead><tr><th>What you see</th><th>Closest explanation</th><th>First step</th></tr></thead><tbody>{decisions.map(([seen, cause, step]) => <tr key={seen}><td><strong>{seen}</strong></td><td>{cause}</td><td>{step}</td></tr>)}</tbody></table></div>
      <p>Start with one or two changes and record the date, so you know which one had an effect. To build visibility you can measure in Google and in answer systems, read <Link className="article-link" href="/en/guides/seo-vs-aeo">SEO vs AEO</Link>.</p>
      <h2 id="limits">Limits not to ignore</h2>
      <ul>
        <li><strong>Correlation is not cause:</strong> clicks falling after a change does not mean the change caused it.</li>
        <li><strong>Small samples:</strong> two extra clicks can swing a rate. Do not decide from 10 or 20 impressions.</li>
        <li><strong>Data delay:</strong> Search Console records numbers days late and withholds some rare queries to protect privacy.</li>
        <li><strong>Incomplete tracking:</strong> no events does not mean no enquiries. The tracking itself may be incomplete.</li>
        <li><strong>Tool errors:</strong> AI can misread a figure. Verify before any costly decision.</li>
      </ul>
      <p>If WhatsApp and form events are not recorded at all, start by fixing tracking, then read <Link className="article-link" href="/en/guides/why-website-does-not-generate-leads">why your website does not generate leads</Link>.</p>
      <h2 id="privacy">Privacy and security</h2>
      <p>The connection has read access to your account and you can revoke it at any time. The figures that are read are sent to the Claude service for analysis, and we do not store them in our systems. Do not enter customer names or personal data in questions, and review <a className="article-link" href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener noreferrer">Anthropic&apos;s privacy policy</a> before you start.</p>
      <h2 id="diy-or-setup">Do it yourself or order the setup?</h2>
      <p>If you have time and technical skill, you can connect the connectors yourself. If you want a faster result, correctly limited permissions and a handover session that teaches you the questions and the checking, the setup saves the trial and error. If you want to know your site&apos;s problems before any connection, start with an <Link className="article-link" href="/en/offers/seo-audit">SEO and AEO audit</Link>.</p>
      <p><small>Claude and Claude Code are trademarks of Anthropic. Google Analytics and Search Console are trademarks of Google. Dewank is an independent agency and is not affiliated with either.</small></p>
    </GuideArticle>
  );
}
