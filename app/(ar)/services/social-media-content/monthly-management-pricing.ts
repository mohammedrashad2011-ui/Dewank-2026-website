import { resolveMonthlySocialManagementPrice, type SocialManagementTier } from "../../offers/offer-pricing";

export function monthlyManagementQuote(country: string | null, locale: "ar" | "en", tier: SocialManagementTier, planName: string) {
  const price = resolveMonthlySocialManagementPrice(country, tier);
  if (locale === "ar") {
    const priceText = `تبدأ من ${new Intl.NumberFormat("ar", { numberingSystem: "latn" }).format(price.amount)} ${price.currencyLabel} شهريًا`;
    return {
      priceText,
      cta: "اطلب عرض إدارة لحساباتك",
      message: [
        `مرحبًا ديوانك، أودّ عرضًا لإدارة إنستغرام وفيسبوك شهريًا: باقة «${planName}».`,
        priceText + ".",
        "نشاطي والسوق المستهدف:",
        "هل الحسابان قائمان؟ (أدرج الروابط إن وجدت):",
        tier === "acquisition" ? "هدف الحملة والميزانية الشهرية للإعلانات:" : "الهدف من إدارة الحسابين:",
      ].join("\n"),
    };
  }
  const priceText = `From ${price.currency} ${new Intl.NumberFormat("en").format(price.amount)} per month`;
  return {
    priceText,
    cta: "Request a management quote",
    message: [
      `Hi Dewank, I’d like a quote for monthly Instagram and Facebook management: ${planName}.`,
      priceText + ".",
      "Business and target market:",
      "Are both accounts already set up? (Include links if available):",
      tier === "acquisition" ? "Campaign objective and monthly ad budget:" : "Main goal for both accounts:",
    ].join("\n"),
  };
}
