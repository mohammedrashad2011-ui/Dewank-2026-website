import Link from "next/link";
import { enMetadata } from "../../_en/metadata";
import { GuideArticle } from "../_en/guide-article";

const title = "How to send automated WhatsApp messages";
const description = "Set up automated WhatsApp messages: free app replies or the Business Platform, opt-in, the 24-hour window, templates, what Meta charges, and sample messages.";
const appFeatures = "https://whatsappbusiness.com/products/business-app-features/";
const starterKit = "https://whatsappbusiness.com/resources/resource-library/automation-101-whatsapp-business-app/";
const metaPolicy = "https://whatsappbusiness.com/policy/";
const metaOptIn = "https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in";
const metaPricing = "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing";

export const metadata = enMetadata(title, description, "/en/guides/whatsapp-message-automation");

const faqs: [string, string][] = [
  ["Can I send automated WhatsApp messages for free?", "Yes, within limits. The WhatsApp Business app includes greeting messages, away messages and quick replies. On the WhatsApp Business Platform, Meta charges per delivered message by category and country, with 1,000 free service messages a month for each business phone number since 1 October 2026. Your software provider may charge its own fee."],
  ["Do customers have to agree before I message them?", "Yes. WhatsApp's business messaging policy says you may contact people only if they have given you their number and you have their opt-in permission. The opt-in must state clearly that they will receive messages from you and name your business, and it must comply with local law."],
  ["What is the 24-hour customer service window?", "When a customer messages a business on the Platform, a 24-hour window opens, and each new message from the customer resets it. Inside the window you can reply freely. Outside it you can send only templates that Meta has approved."],
  ["Can a chatbot answer every WhatsApp message?", "It can answer the predictable ones. WhatsApp's policy requires a prompt, clear and direct route to a person or another support channel when you automate replies, so plan the handover before you write the bot's first message."],
  ["Which automated message should I set up first?", "Start with the reply a customer gets when nobody is available. Say that the message arrived, when you will answer, and what to send in the meantime. It takes a few minutes in the app and covers the moment when most enquiries go cold."],
];

export default function WhatsappMessageAutomationGuide() {
  return (
    <GuideArticle
      slug="whatsapp-message-automation"
      title={title}
      description={description}
      crumb="Automated WhatsApp messages"
      intro="There are two ways to automate WhatsApp, and they follow different rules. Pick the right one first, then write messages that customers expect and can answer."
      readTime="8 minutes"
      focus="WhatsApp automation"
      updated="21 December 2026"
      published="2026-12-21"
      modified="2026-12-21"
      answer={<p><strong>To send automated WhatsApp messages, use the WhatsApp Business app for simple greetings and away replies, or the WhatsApp Business Platform for flows, reminders and CRM updates.</strong> Get the customer&apos;s opt-in before you message first. On the Platform, use an approved template whenever 24 hours have passed since the customer&apos;s last message, and always offer a route to a person.</p>}
      toc={[
        ["short-answer", "The short answer"],
        ["two-ways", "Two ways to automate WhatsApp"],
        ["app-setup", "Set up replies in the app"],
        ["platform-rules", "The rules on the Platform"],
        ["cost", "What Meta charges"],
        ["examples", "Sample messages to adapt"],
        ["first-week", "A one-week setup plan"],
        ["mistakes", "Mistakes that get you blocked"],
        ["faq", "Frequently asked questions"],
      ]}
      faqs={faqs}
      ctaHeading="Want the replies set up for you?"
      ctaText="The WhatsApp automation starter covers a basic reply path, lead qualification, handover to your team, basic follow-up and testing before launch."
      ctaHref="/en/offers/whatsapp-automation-starter"
      ctaLabel="See the WhatsApp starter"
    >
      <h2 id="two-ways">Two ways to automate WhatsApp</h2>
      <div className="article-table"><table><thead><tr><th>What you need</th><th>WhatsApp Business app</th><th>WhatsApp Business Platform</th></tr></thead><tbody>
        <tr><td><strong>Welcome and out-of-hours replies</strong></td><td>Built in</td><td>Yes, inside a flow</td></tr>
        <tr><td><strong>Questions that qualify a lead</strong></td><td>By hand, with quick replies</td><td>Automatic, with rules</td></tr>
        <tr><td><strong>Appointment or order reminders</strong></td><td>By hand</td><td>Automatic, with approved templates</td></tr>
        <tr><td><strong>Saving the customer in a CRM</strong></td><td>By hand</td><td>Automatic, through an integration</td></tr>
        <tr><td><strong>Best suited to</strong></td><td>One person or a small team</td><td>Several staff, or enquiries every day</td></tr>
      </tbody></table></div>
      <p>If customers mostly ask the same five questions and one person answers them, stay in the app. Move to the Platform when messages are missed, two people reply to the same customer, or nobody can say what happened to last week&apos;s enquiries.</p>
      <h2 id="app-setup">Set up replies in the app</h2>
      <p>WhatsApp lists these tools among the <a className="article-link" href={appFeatures} target="_blank" rel="noopener noreferrer">features of the Business app</a>, and its <a className="article-link" href={starterKit} target="_blank" rel="noopener noreferrer">automation starter kit</a> walks through each one.</p>
      <ol>
        <li><strong>Complete the business profile.</strong> Opening hours, address and website answer some questions before anyone asks.</li>
        <li><strong>Write a greeting message.</strong> New customers receive it when they start a conversation. Ask for one thing, such as the service they need.</li>
        <li><strong>Write an away message.</strong> Schedule it for the hours you are closed and give a reply time you can keep.</li>
        <li><strong>Save quick replies.</strong> Store the answers you type every day, then send them by typing &quot;/&quot; in the chat.</li>
        <li><strong>Label the conversations.</strong> &quot;New&quot;, &quot;Quoted&quot; and &quot;Waiting for customer&quot; are enough to start.</li>
      </ol>
      <h2 id="platform-rules">The rules on the Platform</h2>
      <h3>Get permission first</h3>
      <p>The <a className="article-link" href={metaPolicy} target="_blank" rel="noopener noreferrer">WhatsApp Business messaging policy</a> requires both the customer&apos;s number and their opt-in. Meta&apos;s <a className="article-link" href={metaOptIn} target="_blank" rel="noopener noreferrer">opt-in guidance</a> accepts a website form, SMS, a phone menu, or paper signed in person, as long as it names your business and says that messages will follow. Tell people how to stop, and honour it.</p>
      <h3>Know which window you are in</h3>
      <p>A customer&apos;s message opens a 24-hour customer service window, and every new message resets it. While it is open you can answer in your own words. Once it closes, only an approved message template can be sent.</p>
      <h3>Keep a route to a person</h3>
      <p>You may automate replies inside the window, but the policy asks for prompt, clear and direct escalation, such as a transfer to a person in the chat. &quot;Reply AGENT to talk to our team&quot; does the job if someone is there to answer.</p>
      <h2 id="cost">What Meta charges</h2>
      <p>Meta charges per delivered message. The rate depends on the message category and the country code of the customer&apos;s number. This table follows <a className="article-link" href={metaPricing} target="_blank" rel="noopener noreferrer">Meta&apos;s pricing page</a> as we read it on 21 December 2026.</p>
      <div className="article-table"><table><thead><tr><th>Category</th><th>Example</th><th>Charged?</th></tr></thead><tbody>
        <tr><td><strong>Marketing template</strong></td><td>A seasonal offer</td><td>Yes</td></tr>
        <tr><td><strong>Utility template</strong></td><td>An appointment reminder</td><td>Yes</td></tr>
        <tr><td><strong>Authentication template</strong></td><td>A login code</td><td>Yes</td></tr>
        <tr><td><strong>Service message</strong></td><td>Your answer to a customer&apos;s question</td><td>After the first 1,000 a month for each business number</td></tr>
      </tbody></table></div>
      <div className="article-answer"><p><strong>What changed:</strong> service messages were free until 30 September 2026. Since 1 October 2026 each business phone number gets 1,000 a month free, and unused messages do not roll over. Without a payment method on the account, service messages stop being delivered once the free ones run out. Many older guides still say every reply is free.</p></div>
      <p>There is one more exception. When someone messages you from an ad that opens WhatsApp on their phone and you answer within 24 hours, Meta opens a free entry point window that may last up to 7 days. Templates and service messages inside it are not charged.</p>
      <h2 id="examples">Sample messages to adapt</h2>
      <p>These are examples to rewrite in your own voice. Anything sent outside the window needs Meta&apos;s approval as a template first.</p>
      <div className="article-table"><table><thead><tr><th>Moment</th><th>Message</th></tr></thead><tbody>
        <tr><td><strong>First contact</strong></td><td>Hello, and thanks for messaging [business]. Which service do you need: 1) [service], 2) [service], 3) something else?</td></tr>
        <tr><td><strong>Out of hours</strong></td><td>We have your message. Our team is back at [time] and will answer then. If you send your question and your city now, we can reply faster.</td></tr>
        <tr><td><strong>Appointment reminder</strong></td><td>Hello [name], your appointment at [business] is on [date] at [time]. Reply 1 to confirm or 2 to change it.</td></tr>
        <tr><td><strong>Quote follow-up</strong></td><td>Hello [name], did you have any questions about the quote we sent on [date]? Reply STOP if you would rather not hear about it again.</td></tr>
        <tr><td><strong>Handover</strong></td><td>I am passing you to [colleague], who can see what you have written. They will reply by [time].</td></tr>
      </tbody></table></div>
      <h2 id="first-week">A one-week setup plan</h2>
      <ol>
        <li><strong>Day 1:</strong> read your last 50 conversations and list the questions that repeat.</li>
        <li><strong>Day 2:</strong> write the greeting, the away message and five quick replies.</li>
        <li><strong>Day 3:</strong> add the opt-in wording to your forms and booking page.</li>
        <li><strong>Day 4:</strong> decide who takes over from the automation, and when.</li>
        <li><strong>Day 5:</strong> test from a phone that is not saved in your contacts, including a complaint and a message in another language.</li>
        <li><strong>Days 6 and 7:</strong> read every automated conversation and rewrite the messages people ignored.</li>
      </ol>
      <h2 id="mistakes">Mistakes that get you blocked</h2>
      <ul>
        <li>Messaging a bought or scraped list. Nobody on it gave you permission.</li>
        <li>Sending offers to people who agreed only to order updates.</li>
        <li>Continuing the sequence after the customer has replied.</li>
        <li>Hiding the way out, whether that is &quot;stop&quot; or &quot;speak to a person&quot;.</li>
        <li>Promising a reply in minutes when the team answers the next day.</li>
      </ul>
      <p>When replies are working and you want each enquiry stored and followed up, read <Link className="article-link" href="/en/guides/whatsapp-crm-automation">how to connect WhatsApp to a CRM</Link>. If the messages come from adverts, see the <Link className="article-link" href="/en/guides/ad-to-whatsapp-booking-journey">journey from advert to booking</Link>.</p>
    </GuideArticle>
  );
}
