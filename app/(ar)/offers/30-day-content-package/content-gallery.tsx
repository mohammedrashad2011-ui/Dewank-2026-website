import Image from "next/image";
import type { Locale } from "./month-data";

// Designs from Dewank's content library, one large and six beside it. The same list feeds the page's structured data.

type Work = { file: string; label: string; brand: string; alt: string };

export const contentWorks: Readonly<Record<Locale, readonly Work[]>> = {
  ar: [
    { file: "bunnah", label: "مقهى", brand: "بُنّة", alt: "تصميم محتوى إنستقرام لمقهى عربي يعرض القهوة والحلوى بأسلوب دافئ واحترافي من ديوانك" },
    { file: "qrmsha", label: "مطعم", brand: "قرمشة", alt: "تصميم إعلان سوشيال ميديا لمطعم دجاج مقرمش بتكوين إعلاني قوي ودعوة واضحة للطلب" },
    { file: "calm-root", label: "عناية ومنتجات", brand: "Calm Root", alt: "تصميم إعلان سوشيال ميديا لمنتجات عناية شخصية بهوية زرقاء نظيفة وعرض منتج احترافي" },
    { file: "nova-play", label: "ترفيه", brand: "Nova Play", alt: "تصميم سوشيال ميديا احترافي لتطبيق ترفيهي بألوان زرقاء وإخراج بصري حديث من ديوانك" },
    { file: "buno", label: "مخبوزات", brand: "Buno", alt: "تصميم محتوى إنستقرام لمخبز وكروسان بهوية مرحة وتغليف وعرض منتج احترافي" },
    { file: "rihla", label: "سفر", brand: "رحلة", alt: "تصميم سوشيال ميديا للسفر والسياحة مع واجهة حجز وتجربة بصرية مستوحاة من الطبيعة" },
    { file: "madar", label: "خدمات احترافية", brand: "Madar", alt: "تصميم سوشيال ميديا لخدمات احترافية واستراتيجية أعمال موجهة للسوق الخليجي" },
  ],
  en: [
    { file: "bunnah", label: "Café", brand: "Bunnah", alt: "Instagram content for an Arabic café, showing coffee and desserts in a warm, professional style" },
    { file: "qrmsha", label: "Restaurant", brand: "Qarmasha", alt: "Social media advert for a crispy chicken restaurant, with a strong composition and a clear call to order" },
    { file: "calm-root", label: "Personal care", brand: "Calm Root", alt: "Social media advert for personal care products, with a clean blue identity and a clear product display" },
    { file: "nova-play", label: "Entertainment", brand: "Nova Play", alt: "Social media design for an entertainment app, in blue with a modern visual style" },
    { file: "buno", label: "Bakery", brand: "Buno", alt: "Instagram content for a bakery and croissants, with a playful identity and a professional product display" },
    { file: "rihla", label: "Travel", brand: "Rihla", alt: "Social media design for travel and tourism, with a booking interface and a visual style inspired by nature" },
    { file: "madar", label: "Professional services", brand: "Madar", alt: "Social media design for professional services and business strategy, aimed at the Gulf market" },
  ],
};

const copy = {
  ar: { title: "تصاميم سوشيال ميديا من ديوانك", lead: "سبعة نماذج من سبعة قطاعات. لكل نشاط ألوانه وصوره وطريقة كلامه." },
  en: { title: "Social media post designs by Dewank", lead: "Seven examples from seven sectors. Each business has its own colours, images and way of speaking." },
} as const;

export function ContentGallery({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="cgl" aria-labelledby="cgl-title">
      <div className="st-facing">
        <h2 id="cgl-title">{t.title}</h2>
        <p>{t.lead}</p>
      </div>
      <ul>
        {contentWorks[locale].map((work, index) => (
          <li key={work.file}>
            <figure>
              <Image src={`/showcase/content/${work.file}.webp`} alt={work.alt} width={1122} height={1402} sizes={index === 0 ? "(max-width: 920px) 91vw, 520px" : "(max-width: 920px) 45vw, 260px"} loading="lazy" />
              <figcaption><b>{work.label}</b><span>{work.brand}</span></figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
