import Link from "next/link";
import { enMetadata } from "../../_en/metadata";
import { GuideArticle } from "../_en/guide-article";

const title = "How to set up a Google Ads campaign, step by step";
const description = "Set up a Google Ads Search campaign in ten steps: conversion tracking, keywords, match types, locations, ads, budget and what to check in the first two weeks.";
const helpCreate = "https://support.google.com/google-ads/answer/9510373";
const helpMatch = "https://support.google.com/google-ads/answer/7478529";
const helpNegative = "https://support.google.com/google-ads/answer/2453972";
const helpLocation = "https://support.google.com/google-ads/answer/1722038";
const helpAds = "https://support.google.com/google-ads/answer/7684791";
const helpBudget = "https://support.google.com/google-ads/answer/1704443";

export const metadata = enMetadata(title, description, "/en/guides/google-ads-campaign-setup");

const faqs: [string, string][] = [
  ["How much should a small business spend on Google Ads at first?", "Work backwards from clicks. Look up the estimated cost per click for your keywords in Keyword Planner, decide how many clicks you need to judge the test, and multiply. If the total is more than you can afford to lose while learning, narrow the location or the keyword list first."],
  ["Can Google spend more than my daily budget?", "Yes, on a single day. Google says a campaign might spend up to twice its average daily budget on a given day, and no more than 30.4 times that budget over the month. Set the daily figure by dividing your monthly limit by 30.4."],
  ["Which keyword match type should I start with?", "For a small budget, phrase and exact match are easier to control. Broad match is the default and reaches related searches, and Google advises using it with Smart Bidding, which needs reliable conversion tracking. Whichever you choose, read the search terms report every few days."],
  ["Do I need a landing page for Google Ads?", "You need a page that answers the search. It should repeat the promise of the ad, show proof, and offer one clear action that works on a phone. A homepage that lists every service usually makes the visitor search again."],
  ["How long before I can judge a new campaign?", "Judge it by data. Wait until it has enough clicks and conversions to compare, and check that tracking works before drawing conclusions. In the first days, look for errors and irrelevant searches rather than return."],
];

const steps: [string, string][] = [
  ["1. Choose one service and one action", "Pick the service with the clearest demand and margin. Decide what counts as success: a form, a call or a WhatsApp message."],
  ["2. Prepare the page", "Open it on a phone. The headline should match the search, and the contact button should be visible without hunting for it."],
  ["3. Set up conversion tracking", "Record the action you chose, then test it yourself. Google requires at least one conversion goal to create a Search campaign, and bidding for conversions depends on it."],
];

export default function GoogleAdsCampaignSetupGuide() {
  return (
    <GuideArticle
      slug="google-ads-campaign-setup"
      title={title}
      description={description}
      crumb="Google Ads setup"
      intro="A first campaign goes wrong in the settings more often than in the ad. This is the order we would follow for one Search campaign, with the defaults worth checking before you pay for a click."
      readTime="9 minutes"
      focus="Google Search ads"
      updated="21 December 2026"
      published="2026-12-21"
      modified="2026-12-21"
      answer={<p><strong>To set up a Google Ads campaign, choose one service, set up conversion tracking, create a Search campaign, limit it to the places you serve, add a short list of buyer keywords and negative keywords, write one strong responsive ad per ad group, and set a daily budget.</strong> Check the search terms within the first few days. Do the tracking before you launch, because clicks you did not measure cannot teach you anything.</p>}
      toc={[
        ["short-answer", "The short answer"],
        ["before", "Before you open Google Ads"],
        ["campaign", "Create the campaign"],
        ["keywords", "Choose keywords and match types"],
        ["ads", "Write the ad"],
        ["budget", "Set the budget"],
        ["prelaunch", "Pre-launch checklist"],
        ["two-weeks", "The first two weeks"],
        ["faq", "Frequently asked questions"],
      ]}
      faqs={faqs}
      ctaHeading="Prefer to have it set up for you?"
      ctaText="The Google Ads launch package covers one Search campaign: keywords, ads, initial negative keywords, basic conversion tracking and a pre-launch check."
      ctaHref="/en/offers/google-ads-launch"
      ctaLabel="See the Google Ads package"
    >
      <h2 id="before">Before you open Google Ads</h2>
      {steps.map(([heading, body]) => <section key={heading}><h3>{heading}</h3><p>{body}</p></section>)}
      <h2 id="campaign">Create the campaign</h2>
      <p>Menus change, so keep Google&apos;s page on <a className="article-link" href={helpCreate} target="_blank" rel="noopener noreferrer">creating a Search campaign</a> open beside you. The decisions stay the same.</p>
      <h3>4. Pick the goal and the campaign type</h3>
      <p>Choose Leads, Sales or Website traffic, then Search. For a service business, Leads is usually the honest choice.</p>
      <h3>5. Check the defaults</h3>
      <div className="article-table"><table><thead><tr><th>Setting</th><th>What it does</th><th>A careful start</th></tr></thead><tbody>
        <tr><td><strong>Search partners</strong></td><td>Shows ads on search engines beyond Google</td><td>Off until Google results are proven</td></tr>
        <tr><td><strong>Display Network</strong></td><td>Extends the campaign to other websites</td><td>Off for a first Search campaign</td></tr>
        <tr><td><strong>Location option</strong></td><td>&quot;Presence or interest&quot; includes people interested in your area. &quot;Presence&quot; covers people in it, or regularly in it</td><td>&quot;Presence&quot; if you serve only local customers</td></tr>
        <tr><td><strong>Languages</strong></td><td>Matches the language of your ads and keywords</td><td>One language per campaign</td></tr>
        <tr><td><strong>Ad schedule</strong></td><td>Limits the hours</td><td>The hours when someone can reply</td></tr>
      </tbody></table></div>
      <p>Google recommends the wider location option in general, and explains both in its <a className="article-link" href={helpLocation} target="_blank" rel="noopener noreferrer">location options guide</a>. A clinic with one branch has different needs from a hotel that wants travellers.</p>
      <h2 id="keywords">Choose keywords and match types</h2>
      <h3>6. Start with buyer searches</h3>
      <p>Write down what someone types when they are ready to hire: the service, the service with a city, and the service with &quot;price&quot;, &quot;company&quot; or &quot;near me&quot;. Leave &quot;what is&quot; and &quot;how to&quot; searches for your articles. Ten to twenty keywords in one or two ad groups are enough to learn from.</p>
      <div className="article-table"><table><thead><tr><th>Match type</th><th>How you write it</th><th>When your ad may show</th></tr></thead><tbody>
        <tr><td><strong>Broad</strong></td><td>office cleaning</td><td>Searches related to the keyword</td></tr>
        <tr><td><strong>Phrase</strong></td><td>&quot;office cleaning&quot;</td><td>Searches that include its meaning</td></tr>
        <tr><td><strong>Exact</strong></td><td>[office cleaning]</td><td>Searches with the same meaning or intent</td></tr>
      </tbody></table></div>
      <p>Broad match is the default if you add no punctuation. Google&apos;s <a className="article-link" href={helpMatch} target="_blank" rel="noopener noreferrer">match type guide</a> says it is critical to pair it with Smart Bidding.</p>
      <h3>7. Add negative keywords on day one</h3>
      <p>Block the searches you can already predict: jobs, salary, free, course, template, second hand. Google notes that <a className="article-link" href={helpNegative} target="_blank" rel="noopener noreferrer">negative keywords do not cover close variants</a>, so add the singular, the plural and the synonyms yourself.</p>
      <h2 id="ads">Write the ad</h2>
      <h3>8. One responsive search ad for each ad group</h3>
      <p>Google accepts <a className="article-link" href={helpAds} target="_blank" rel="noopener noreferrer">between 3 and 15 headlines and up to 4 descriptions</a>, then combines them in different orders. Every line has to make sense alone. Cover these before you repeat yourself:</p>
      <ul>
        <li>The service, in the words people search for.</li>
        <li>The place you serve.</li>
        <li>A fact that is true and specific: delivery time, what is included, or years in business.</li>
        <li>The price or how pricing works, if you publish it.</li>
        <li>The next step: call, book or message.</li>
      </ul>
      <p>Add sitelinks, callouts and your phone number as assets. They give people more reasons to choose you and more ways to reach you.</p>
      <h2 id="budget">Set the budget</h2>
      <h3>9. Divide the month by 30.4</h3>
      <p>Google may spend <a className="article-link" href={helpBudget} target="_blank" rel="noopener noreferrer">up to twice the average daily budget on one day, and no more than 30.4 times that budget in a month</a>. Take the most you are willing to spend in a month, divide it by 30.4, and enter the result.</p>
      <p>Then check that the test can teach you something. Multiply the clicks you need by the estimated cost per click. If your monthly limit buys only a handful of clicks, reduce the area or the keywords instead of spreading the money thinner.</p>
      <h2 id="prelaunch">Pre-launch checklist</h2>
      <h3>10. Check, then switch it on</h3>
      <ul>
        <li>The final URL opens the right page on a phone.</li>
        <li>A test enquiry appears as a conversion.</li>
        <li>The location, language and schedule are the ones you chose.</li>
        <li>Search partners and Display are set on purpose.</li>
        <li>The negative keywords are in place.</li>
        <li>The daily budget is the figure you calculated.</li>
        <li>Someone is ready to answer the first enquiry.</li>
      </ul>
      <h2 id="two-weeks">The first two weeks</h2>
      <div className="article-table"><table><thead><tr><th>When</th><th>Look at</th><th>Do</th></tr></thead><tbody>
        <tr><td><strong>Day 1</strong></td><td>Ad status and tracking</td><td>Fix disapprovals and broken links</td></tr>
        <tr><td><strong>Days 3 to 5</strong></td><td>Search terms</td><td>Add negatives for irrelevant searches</td></tr>
        <tr><td><strong>End of week 1</strong></td><td>Spend by keyword</td><td>Pause what spends on the wrong intent</td></tr>
        <tr><td><strong>End of week 2</strong></td><td>Enquiry quality</td><td>Ask who replied, and how many were real customers</td></tr>
      </tbody></table></div>
      <p>Avoid changing everything at once. If clicks arrive and customers do not, use the checks in <Link className="article-link" href="/en/guides/google-ads-clicks-no-leads">why Google Ads brings clicks but not customers</Link>. Still choosing a channel? Compare <Link className="article-link" href="/en/guides/google-ads-vs-meta-ads">Google Ads and Meta Ads</Link>. For ongoing management, see <Link className="article-link" href="/en/paid-advertising">paid advertising</Link>.</p>
    </GuideArticle>
  );
}
