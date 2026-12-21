import Link from "next/link";
import { enMetadata } from "../../_en/metadata";
import { GuideArticle } from "../_en/guide-article";

const title = "SEO audit checklist: what to check, and in what order";
const description = "An SEO audit checklist for small business sites: indexing, content, speed, links and AI answers, with free tools, a priority order and tips on hiring.";
const googleHire = "https://developers.google.com/search/docs/fundamentals/do-i-need-seo";
const googleStarter = "https://developers.google.com/search/docs/fundamentals/seo-starter-guide";
const vitals = "https://web.dev/articles/vitals";

export const metadata = enMetadata(title, description, "/en/guides/seo-audit-checklist");

const faqs: [string, string][] = [
  ["What does an SEO audit include?", "A useful audit covers whether Google can find and index your pages, whether each page answers a search people make, how fast and usable the site is on phones, how pages link to each other, and whether visitors turn into enquiries. It should end with a ranked list of fixes and the work each one involves."],
  ["Can I do an SEO audit myself?", "Yes, for a small site. Google says that if you run a small local business you can probably do much of the SEO work yourself. Search Console and a spreadsheet are enough for the first pass. Bring in help for migrations, large sites, or a drop in traffic you cannot explain."],
  ["How often should I audit my website?", "A short check every quarter suits most small sites, with a fuller one before and after a redesign, a change of domain or a new language. Check at once if clicks fall suddenly in Search Console."],
  ["Does an SEO audit improve rankings?", "The audit itself changes nothing. The fixes may help, and nobody can guarantee a position. Google advises finding someone else if an SEO promises you first place."],
  ["What access should I give an SEO auditor?", "Read access to Search Console is enough at this stage. Google advises against giving write access during an audit. Add the auditor as a restricted user, never share your password, and remove the access when the work ends."],
];

export default function SeoAuditChecklistGuide() {
  return (
    <GuideArticle
      slug="seo-audit-checklist"
      title={title}
      description={description}
      crumb="SEO audit checklist"
      intro="Audit tools can return hundreds of warnings, and most of them will never cost you a customer. Work through these checks in order and stop to fix anything that keeps your pages out of Google."
      readTime="9 minutes"
      focus="SEO and AEO"
      updated="21 December 2026"
      published="2026-12-21"
      modified="2026-12-21"
      answer={<p><strong>Audit your site in this order: can Google index the page, does the page match a real search, is it easy to use on a phone, do other pages link to it, and does it produce enquiries.</strong> Fix problems at the top of the list first. A faster page or a better title does nothing for a page that Google has not indexed.</p>}
      toc={[
        ["short-answer", "The short answer"],
        ["tools", "What you need"],
        ["indexing", "1. Indexing"],
        ["content", "2. Search intent and content"],
        ["experience", "3. Speed and mobile"],
        ["links", "4. Internal links"],
        ["answers", "5. AI answers"],
        ["enquiries", "6. Enquiries"],
        ["priorities", "Turn findings into a plan"],
        ["hiring", "If you hire someone"],
        ["faq", "Frequently asked questions"],
      ]}
      faqs={faqs}
      ctaHeading="Want the audit done for you?"
      ctaText="Our SEO and AEO audit covers technical issues, content, speed, keywords and conversion, with a PDF report and a 30-day plan, usually within 48 hours."
      ctaHref="/en/offers/seo-audit"
      ctaLabel="See the SEO audit"
    >
      <h2 id="tools">What you need</h2>
      <p>Google Search Console, PageSpeed Insights, a phone and a spreadsheet. The first two are free. List your most important pages in the spreadsheet, ten at most, and audit those before anything else.</p>
      <h2 id="indexing">1. Indexing: can Google show the page at all?</h2>
      <ul>
        <li>Inspect each important URL in Search Console. It should say the URL is on Google.</li>
        <li>If it does not, look for a &quot;noindex&quot; tag, a block in robots.txt, or a canonical tag that points to a different page.</li>
        <li>Open the sitemap. It should list the pages you want found, and none that redirect or return an error.</li>
        <li>Check that old addresses redirect to the closest matching page, and that http and www versions lead to one address.</li>
        <li>If the site has several languages, confirm that each version links to its real equivalent.</li>
      </ul>
      <h2 id="content">2. Search intent and content: does the page answer a search?</h2>
      <p>In Search Console, open the performance report, filter by page and read the queries. Then compare them with what the page says.</p>
      <div className="article-table"><table><thead><tr><th>What you see</th><th>Likely meaning</th><th>First step</th></tr></thead><tbody>
        <tr><td><strong>Impressions, few clicks, high position</strong></td><td>The title does not match the search, or the results page already answers it</td><td>Rewrite the title and description around the query</td></tr>
        <tr><td><strong>Impressions at position 11 to 30</strong></td><td>Relevant, though weaker than the pages above it</td><td>Answer the query more fully and add internal links</td></tr>
        <tr><td><strong>Queries for a different service</strong></td><td>The page is unclear, or a page is missing</td><td>Create or improve the right page</td></tr>
        <tr><td><strong>Two pages for one query</strong></td><td>They may be competing</td><td>Give each a separate purpose, or merge them</td></tr>
        <tr><td><strong>No impressions</strong></td><td>Not indexed, very new, or no demand</td><td>Go back to step 1, then check search volume</td></tr>
      </tbody></table></div>
      <p>For each page, also confirm one clear main heading, a title that names the service, and facts a buyer needs: what is included, for whom, how long it takes and how pricing works.</p>
      <h2 id="experience">3. Speed and mobile: can people use it?</h2>
      <p>Google&apos;s Core Web Vitals set three targets, measured at the <a className="article-link" href={vitals} target="_blank" rel="noopener noreferrer">75th percentile of real visits</a>:</p>
      <div className="article-table"><table><thead><tr><th>Measure</th><th>What the visitor feels</th><th>Good</th></tr></thead><tbody>
        <tr><td><strong>LCP</strong></td><td>How soon the main content appears</td><td>2.5 seconds or less</td></tr>
        <tr><td><strong>INP</strong></td><td>How quickly the page reacts to a tap</td><td>200 milliseconds or less</td></tr>
        <tr><td><strong>CLS</strong></td><td>How much the page jumps while loading</td><td>0.1 or less</td></tr>
      </tbody></table></div>
      <p>Then do what a tool cannot. Open the page on mobile data, read it without zooming, and send yourself an enquiry.</p>
      <h2 id="links">4. Internal links: is the page easy to reach?</h2>
      <ul>
        <li>Every important page should have links from other relevant pages as well as the menu.</li>
        <li>Link text should say where it goes. &quot;Website design packages&quot; helps, and &quot;click here&quot; does not.</li>
        <li>Fix links that return an error or pass through several redirects.</li>
        <li>Articles should link to the service they relate to, and services to the articles that answer common doubts.</li>
      </ul>
      <h2 id="answers">5. AI answers: can your page be quoted?</h2>
      <p>Ask ChatGPT, Gemini or Perplexity the questions your customers ask, and note who gets mentioned. Then check your own page. Does it answer the question in the first few lines, in words that make sense out of context? Are your business name, services and contact details the same everywhere? Our guide to <Link className="article-link" href="/en/guides/seo-vs-aeo">SEO and AEO</Link> explains how the two work together.</p>
      <h2 id="enquiries">6. Enquiries: does the traffic do anything?</h2>
      <p>Compare visits with form submissions, calls and WhatsApp clicks for each page. A page with modest traffic and steady enquiries deserves your time before a popular article that brings none. If visits are healthy and enquiries are not, work through <Link className="article-link" href="/en/guides/why-website-does-not-generate-leads">why your website does not generate leads</Link>, or see our <Link className="article-link" href="/en/conversion-rate-optimization">conversion rate optimisation service</Link>.</p>
      <h2 id="priorities">Turn findings into a plan</h2>
      <p>Give each finding one of four labels, then do the work in that order.</p>
      <div className="article-table"><table><thead><tr><th>Label</th><th>Example</th><th>When</th></tr></thead><tbody>
        <tr><td><strong>Blocking</strong></td><td>A service page set to noindex, or a broken contact form</td><td>Today</td></tr>
        <tr><td><strong>Close to paying off</strong></td><td>A service page at position 14 for a buyer search</td><td>This month</td></tr>
        <tr><td><strong>Foundation</strong></td><td>Missing pages, thin content, slow templates</td><td>Next quarter</td></tr>
        <tr><td><strong>Cosmetic</strong></td><td>A description slightly over a tool&apos;s limit</td><td>When you are editing the page anyway</td></tr>
      </tbody></table></div>
      <p>Write down the date of every change and the numbers before it. Without that, you will not know which fix worked. You can speed up the reading with <Link className="article-link" href="/en/guides/analyze-search-console-ga4-with-ai">AI analysis of Search Console and GA4</Link>.</p>
      <h2 id="hiring">If you hire someone</h2>
      <p>Google&apos;s <a className="article-link" href={googleHire} target="_blank" rel="noopener noreferrer">advice on hiring an SEO</a> is worth reading before you sign. An audit should give you realistic estimates of the improvement and of the work involved. Ask for these:</p>
      <ul>
        <li>Findings from your own site, with the page and the evidence for each.</li>
        <li>A ranked list rather than an export of every warning from a tool.</li>
        <li>Google documentation behind the important recommendations.</li>
        <li>Read-only access to your Search Console, and nothing more, at this stage.</li>
        <li>No promise of first place.</li>
      </ul>
      <p>To learn the basics first, start with Google&apos;s <a className="article-link" href={googleStarter} target="_blank" rel="noopener noreferrer">SEO starter guide</a>. For ongoing work after an audit, see our <Link className="article-link" href="/en/seo-geo-aeo">SEO and AEO service</Link>.</p>
    </GuideArticle>
  );
}
