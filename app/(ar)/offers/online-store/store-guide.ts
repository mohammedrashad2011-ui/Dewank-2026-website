import type { SelectorData } from "@/app/components/sculpted/decision-data";
import type { Locale } from "./store-data";

// "Help me choose" on the store offer. "@0" to "@2" open a package on this page by its number.
export const storeGuide: Readonly<Record<Locale, SelectorData>> = {
  ar: {
    subject: "إنشاء متجر إلكتروني",
    question: "كم منتجًا ستعرض؟",
    choices: [
      ["حتى 10 منتجات", "ابدأ بباقة البداية: متجر كامل الأساسيات بالدفع والشحن وطلب تجريبي.", "@0"],
      ["من 11 إلى 30", "باقة البيع تضيف أوصاف المنتجات وSEO والتتبع، وهي الأنسب إذا كنت ستعلن.", "@1"],
      ["من 31 إلى 60", "باقة الانطلاقة تضيف صورًا إعلانية ورسائل واتساب لمتابعة الطلبات.", "@2"],
      ["أبيع خدمة", "إذا لم تكن لديك منتجات للشحن، فموقع الشركة يكفيك.", "small-business-website"],
    ],
  },
  en: {
    subject: "online store design",
    question: "How many products will you list?",
    choices: [
      ["Up to 10 products", "Start with the Starter package: a complete store with payment, shipping and a test order.", "@0"],
      ["11 to 30", "The Selling package adds product descriptions, SEO and tracking, and suits you if you will advertise.", "@1"],
      ["31 to 60", "The Launch package adds advertising photos and WhatsApp messages for order follow-up.", "@2"],
      ["I sell a service", "If you have no products to ship, a company website is enough.", "small-business-website"],
    ],
  },
};
