import { resolveMonthlySocialManagementPrice } from "../../offers/offer-pricing";

export function monthlyManagementQuote(country: string | null, locale: "ar" | "en") {
  const price = resolveMonthlySocialManagementPrice(country);
  if (locale === "ar") {
    const priceText = `تبدأ من ${new Intl.NumberFormat("ar", { numberingSystem: "latn" }).format(price.amount)} ${price.currencyLabel} شهريًا`;
    return {
      priceText,
      cta: "اطلب عرض إدارة لحساباتك",
      message: [
        "مرحبًا ديوانك، أودّ عرضًا لإدارة إنستغرام وفيسبوك شهريًا.",
        priceText + ".",
        "نشاطي والسوق المستهدف:",
        "هل الحسابان قائمان؟ (أدرج الروابط إن وجدت):",
        "هل أحتاج إدارة حملات إعلانية أيضًا؟",
      ].join("\n"),
    };
  }
  const priceText = `From ${price.currency} ${new Intl.NumberFormat("en").format(price.amount)} per month`;
  return {
    priceText,
    cta: "Request a management quote",
    message: [
      "Hi Dewank, I’d like a quote for monthly Instagram and Facebook management.",
      priceText + ".",
      "Business and target market:",
      "Are both accounts already set up? (Include links if available):",
      "Do I also need paid campaign management?",
    ].join("\n"),
  };
}
