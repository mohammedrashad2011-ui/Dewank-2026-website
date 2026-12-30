import { Fragment } from "react";
import { showSeller } from "@/app/lib/name-gift/seller";
import type { Locale } from "./copy";
import { policyText } from "./policy-text";

const words = {
  ar: { h2: "7. منتجات ديوانك الرقمية: الشروط والاستبدال والاسترجاع", use: "نستخدم بريدك لإرسال رابط التحميل والرد عليك بشأن طلبك." },
  en: { h2: "7. Dewank digital products: terms, refunds and exchanges", use: "We use your email to send the download link and to answer you about your order." },
};
// The parts that only send the reader from one of these texts to another, or to the privacy page itself.
const pointers = new Set(["Refunds and exchanges", "Your privacy", "The other terms", "الاستبدال والاسترجاع", "خصوصيتك", "بقية الشروط"]);

export function PrivacyProducts({ locale }: { locale: Locale }) {
  if (!showSeller) return null;
  const { terms, refunds } = policyText[locale];
  return <>
    <h2 id="products">{words[locale].h2}</h2>
    {[terms, refunds].map(({ h1, lead, parts }) => <Fragment key={h1}>
      <h3>{h1}</h3>
      <p>{lead}</p>
      {parts.filter(([title]) => !pointers.has(title)).map(([title, ...lines]) => <Fragment key={title}>
        <h4>{title}</h4>
        {lines.map((line, i) => <p key={i}>{line}</p>)}
      </Fragment>)}
    </Fragment>)}
    <p>{words[locale].use}</p>
  </>;
}
