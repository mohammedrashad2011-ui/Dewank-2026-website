import Link from "next/link";
import SalesTools from "@/app/components/sculpted/sales-tools";
import { CrmOfferActions } from "@/app/components/crm-offer-actions";
import "@/app/components/crm-contact-preview.css";
import { crmVisible } from "@/app/lib/crm/capture-mode";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import { OfferClientProof } from "../../../../(ar)/offers/offer-client-proof";
import { resolveCurrentOfferPrice } from "../../../../(ar)/offers/offer-pricing";
import { planCopy, planOrder, planPrice } from "../../../../(ar)/offers/online-store/store-data";
import { storeGuide } from "../../../../(ar)/offers/online-store/store-guide";
import { StoreOrderLink, StorePrice, StoreSticky } from "../../../../(ar)/offers/online-store/store-order";
import { StoreCompareTable, StorePlans } from "../../../../(ar)/offers/online-store/store-plans";
import { StoreStage } from "../../../../(ar)/offers/online-store/store-stage";
import { enMetadata } from "../../_en/metadata";
import { Footer } from "../../_en/parity/footer";
import { Header } from "../../_en/parity/header";
// The Arabic offer's layout and styles, reused unchanged. English-only direction and type overrides follow.
import "../../../../(ar)/offers/offers-page.css";
import "../../../../(ar)/offers/offer-trust.css";
import "../../../../(ar)/offers/offer-studio.css";
import "../../../../(ar)/offers/online-store/online-store.css";
import "../../_en/parity/service-pages.en.css";
import "../../_en/styles/hide-arabic-widgets.css";

const url = "https://dewank.com/en/offers/online-store";

export const metadata = enMetadata(
  "Online Store Design on Salla and Zid: 3 Packages",
  "Online store design and setup on Salla or Zid in three clear packages: storefront, product upload, payment and shipping, and a full test order before launch. Delivered in 5 to 14 working days.",
  "/en/offers/online-store",
);

const exclusions = [
  "The Salla or Zid subscription, paid to the platform",
  "The domain, paid themes and paid apps",
  "Payment gateway and shipping company fees",
  "Logo and identity design",
  "Coding a theme or a store from scratch",
  "Running orders, stock and advertising",
];

const processSteps = [
  ["Define", "Your business, products and country, then the platform and package that are enough."],
  ["Set up", "The storefront, categories, products, payment, shipping and policies."],
  ["Test", "We buy from your store as a customer on a phone and fix what blocks the order."],
  ["Hand over", "We show you how to run it and stay with you during your package's support period."],
];

const fitFor = [
  "You sell on Instagram or WhatsApp and orders get lost.",
  "Your products are ready and you want an organised store before the season.",
  "You opened a Salla or Zid store and stopped halfway through the setup.",
  "You are preparing an ad campaign and need to know where each order comes from.",
];

const faqs = [
  ["How much does it cost to set up an online store?", "Dewank sets up the store in three packages, each with one price shown on this page in your currency. On top of that you pay the platform directly for a paid plan if you choose one, the domain, and any paid theme or app."],
  ["Should I choose Salla or Zid?", "Both are Saudi platforms with a free plan and paid plans, and both suit most stores. We choose with you based on your products, your country, and the payment, shipping and systems you need to connect."],
  ["Is the platform's free plan enough?", "You can start with it. Features such as card payments, your own domain and some tracking tools may need a paid plan. We tell you which plan fits your package before you pay."],
  ["What do I need to accept payments?", "The platform asks you to verify the store with your details and bank account. On Salla, for example, a Saudi individual uses a freelance certificate, and an establishment or company uses its commercial registration. We guide you through it, and approval is the platform's decision."],
  ["How long does it take?", "5 to 14 working days depending on the package, after we receive the products, photos and prices and the direction is approved. The platform's own verification takes separate time."],
  ["What should I prepare first?", "The store name, a logo if you have one, product photos, prices and quantities, and the shipping and exchange policy you want. If your photos are weak, the Launch package includes six, and product photography can be ordered on its own."],
  ["Who owns the store after delivery?", "You do. You open the account in your name and email and give us staff access, which you remove after delivery. We do not need your password."],
  ["Do you code stores from scratch?", "Not in these packages. We work with Salla and Zid themes and adapt them to your identity. A coded store or special integrations is a custom project with its scope defined before pricing."],
  ["Do you run the store after delivery?", "The package covers setup and handover, with training and support for a set period. Running orders, stock and monthly advertising is outside it, and marketing can be agreed as a separate service."],
  ["Do you guarantee sales?", "No. Sales depend on the product, the price and the marketing. We commit to a clear store where an order works from start to finish, with tracking in the Selling and Launch packages that shows where each order came from."],
];

export default function OnlineStoreOffer() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Online store design and setup on Salla and Zid",
        description: "Online store setup on the Salla or Zid platform: theme, product upload, payment and shipping, policy pages and a full test order before delivery.",
        serviceType: ["Online store setup", "Salla store design", "Zid store design"],
        provider: { "@id": "https://dewank.com/#organization" },
        areaServed: ["Saudi Arabia", "United Arab Emirates", "Kuwait", "Bahrain", "Qatar", "Oman"].map((name) => ({ "@type": "Country", name })),
        url,
        inLanguage: "en",
        offers: planOrder.map((key) => ({ "@type": "Offer", name: planCopy.en.plans[key].message, price: String(resolveCurrentOfferPrice(planPrice[key], null).amount), priceCurrency: "SAR", availability: "https://schema.org/InStock", url: `${url}#plan-${key}` })),
      },
      { "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://dewank.com/en" },
          { "@type": "ListItem", position: 2, name: "Offers", item: "https://dewank.com/en/offers" },
          { "@type": "ListItem", position: 3, name: "Online store design", item: url },
        ],
      },
    ],
  };

  return (
    <main data-sales={sharedFrameEnabled ? "online-store" : undefined} id="main-content" className="inner-page offers-page st-page os-page en-service" lang="en" dir="ltr">
      <Header />
      {sharedFrameEnabled && <SalesTools ar={false} guide={storeGuide.en} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section className="st-hero" aria-labelledby="os-title">
        <div className="st-head">
          <div>
            <h1 id="os-title">Online store design<br/><em>on Salla or Zid, ready for orders</em></h1>
            <p className="st-price-line">Three packages from <StorePrice plan="start" locale="en" />, delivered in 5 to 14 working days.</p>
          </div>
          <div className="st-lead">
            <p>Type your store name, take a product off the shelf and place the order, as your customer will. We set up the storefront, products, payment and shipping.</p>
            <CrmOfferActions enabled={crmVisible} locale="en" offer="online-store"><StoreOrderLink locale="en" id="order-cta" className="button primary offer-consultation-cta" label="Start your store" /></CrmOfferActions>
          </div>
        </div>
        <StoreStage locale="en" />
      </section>

      <section id="order-panel" className="os-plans" aria-labelledby="os-plans-title">
        <div className="st-facing">
          <h2 id="os-plans-title">Three packages,<br/>one price each</h2>
          <p>They differ in the number of products and in what we write and measure for you. We confirm the scope and price before you pay.</p>
        </div>
        <StorePlans locale="en" />
      </section>

      <section className="offer-deliverables os-compare" aria-labelledby="os-compare-title">
        <div>
          <h2 id="os-compare-title">Compare the packages line by line</h2>
          <StoreCompareTable locale="en" />
        </div>
        <div className="os-out">
          <h3>Outside the package price</h3>
          <ul>{exclusions.map((item) => <li key={item}>{item}</li>)}</ul>
          <h3>The store is yours from day one</h3>
          <p>You open the account in your name and verify it with your details. We work through staff access that you remove after delivery.</p>
          <p>Some features, such as card payments and tracking, depend on your platform plan. Dewank is independent of Salla and Zid.</p>
        </div>
      </section>

      <section className="st-process" aria-labelledby="os-process-title">
        <div className="st-facing">
          <h2 id="os-process-title">From your product list to the first order</h2>
          <p>The clock starts when we have the products, photos and prices and you approve the direction.</p>
        </div>
        <ol>{processSteps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="st-fit" aria-labelledby="os-fit-title">
        <div>
          <h2 id="os-fit-title">These packages suit you if</h2>
          <p className="os-fit-link">You offer a service, not products? A <Link href="/en/offers/small-business-website">company website</Link> is enough. Need a store coded from scratch? See the <Link href="/en/website-design#custom-project">custom project</Link>.</p>
        </div>
        <ul>{fitFor.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <OfferClientProof review="bithan" locale="en" />

      <section className="shell offer-faq">
        <div className="offer-faq-head"><h2>Frequently asked questions about store setup</h2></div>
        <div className="offer-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section id="order-final" className="shell offer-final-cta">
        <h2>Tell us what you sell<br/><em>We suggest the package</em></h2>
        <p>Send your business and the number of products, and we tell you the platform and package that fit before you pay.</p>
        <CrmOfferActions enabled={crmVisible} locale="en" offer="online-store"><StoreOrderLink locale="en" className="button primary offer-consultation-cta" label="Start your store" /></CrmOfferActions>
        <div className="os-links"><Link href="/en/offers/ai-product-photography">Product photography</Link><Link href="/en/offers/brand-naming">Store naming</Link><Link href="/en/offers/visual-identity">Logo and identity</Link><Link href="/en/offers/whatsapp-automation-starter">WhatsApp automation</Link><Link href="/en/offers">All offers</Link></div>
      </section>

      <StoreSticky locale="en" watchIds={["order-cta", "store-stage", "order-panel", "order-final", "order-footer"]} />
      <div id="order-footer"><Footer /></div>
    </main>
  );
}
