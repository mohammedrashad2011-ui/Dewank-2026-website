import { resolveCurrentOfferPrice, type OfferPriceKey } from "../offer-pricing";

const packages: { key: OfferPriceKey; name: string }[] = [
  { key: "ai-photo-essential", name: "Essential Studio" },
  { key: "ai-photo-signature", name: "Signature Studio" },
  { key: "ai-photo-campaign", name: "Campaign Studio" },
];

/** Structured data for the Arabic and English pages. Prices are the same SAR amounts the page shows before a visitor's country is known. */
export function photoSchema({ locale, url, name, description, provider, areaServed, faqs, crumbs }: {
  locale: "ar" | "en";
  url: string;
  name: string;
  description: string;
  provider: string;
  areaServed: unknown;
  faqs: string[][];
  crumbs: string[][];
}) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        description,
        serviceType: ["Product Photography", "AI Product Photography", "Ecommerce Product Images"],
        provider: { "@id": provider },
        areaServed,
        offers: packages.map((item) => ({
          "@type": "Offer",
          name: item.name,
          price: String(resolveCurrentOfferPrice(item.key, null).amount),
          priceCurrency: "SAR",
          availability: "https://schema.org/InStock",
          url,
        })),
        url,
        inLanguage: locale,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([label, item], index) => ({ "@type": "ListItem", position: index + 1, name: label, item })),
      },
    ],
  }).replace(/</g, "\\u003c");
}
