import { ProductPage } from "@/app/components/name-gift/product-page";
import { createMetadata } from "@/app/lib/seo";

export const metadata = createMetadata({
  title: "اسمك بالخط العربي: هدية لصديق أجنبي جاهزة للطباعة | ديوانك",
  description: "اكتب الاسم بالإنجليزية وشاهده بستة خطوط عربية مجانًا، ثم حمّل ملصقات جاهزة للطباعة وخلفيات للجوال وبطاقة بنطق الاسم وأصله.",
  path: "/products/arabic-name-gift",
  keywords: ["اسمك بالخط العربي", "كتابة الاسم بالخط العربي", "هدية بالخط العربي", "اسم بالعربي لأجنبي"],
});
export default function Page() { return <ProductPage locale="ar" />; }
