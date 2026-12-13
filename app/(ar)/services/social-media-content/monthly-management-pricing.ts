// Recurring services have their own market prices, independent of one-off promotions.
const monthlyStartingPrices = {
  SA: { amount: 3450, currency: "SAR" },
} as const;

export function monthlyManagementQuote(country: string | null, locale: "ar" | "en") {
  const price = country === "SA" ? monthlyStartingPrices[country] : null;
  if (locale === "ar") {
    const priceText = price
      ? `تبدأ من ${new Intl.NumberFormat("ar", { numberingSystem: "latn" }).format(price.amount)} ريال سعودي شهريًا`
      : "اطلب عرض سعر حسب نطاق العمل";
    return {
      priceText,
      cta: "اطلب عرض إدارة لحساباتك",
      message: [
        "مرحبًا ديوانك، أودّ عرضًا لإدارة إنستغرام وفيسبوك شهريًا.",
        price ? priceText + "." : null,
        "نشاطي والسوق المستهدف:",
        "هل الحسابان قائمان؟ (أدرج الروابط إن وجدت):",
        "هل أحتاج إدارة حملات إعلانية أيضًا؟",
      ].filter(Boolean).join("\n"),
    };
  }
  const priceText = price
    ? `From ${price.currency} ${new Intl.NumberFormat("en").format(price.amount)} per month`
    : "Request a quote based on scope";
  return {
    priceText,
    cta: "Request a management quote",
    message: [
      "Hi Dewank, I’d like a quote for monthly Instagram and Facebook management.",
      price ? priceText + "." : null,
      "Business and target market:",
      "Are both accounts already set up? (Include links if available):",
      "Do I also need paid campaign management?",
    ].filter(Boolean).join("\n"),
  };
}
