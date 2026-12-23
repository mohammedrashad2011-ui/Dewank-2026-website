import Link from "next/link";
import { SketchCompare } from "./identity-gallery";

// Blocks shared by the Arabic and English visual identity offers: the BITHAN project, collapsed business types, and extra
// FAQs. No price is written as text here.

type Locale = "ar" | "en";

const copy = {
  ar: {
    sectors: {
      title: "تصميم شعار وهوية حسب نشاطك",
      lead: "نبدأ من طبيعة النشاط، وهذه أمثلة على ما نراعيه في كل قطاع.",
      items: [
        ["تصميم شعار متجر إلكتروني", "شعار واضح في أيقونة المتجر وصورة الحساب، وألوان تبقى ثابتة في صور المنتجات."],
        ["تصميم شعار مطعم أو كافيه", "هوية تُقرأ على اللافتة والقائمة، وتظهر جيدًا في صور التواصل."],
        ["تصميم شعار شركة مقاولات أو خدمات", "شعار رصين يناسب العروض والعقود والمراسلات."],
        ["عيادة أو صالون", "مزاج بصري هادئ يعطي ثقة من أول نظرة."],
        ["شركة ناشئة أو تقنية", "نظام بسيط يعمل على الشاشات ويسهل توسيعه لاحقًا."],
        ["علامة أزياء أو مجوهرات", "تفاصيل راقية يمكن تطبيقها على المواد المطبوعة."],
      ],
      link: "كم تكلفة الهوية الكاملة في السعودية؟",
      href: "/guides/branding-identity-cost-saudi-arabia",
    },
    project: {
      title: "BITHAN: من الاسكتش إلى هوية كاملة",
      text: "هوية عربية وإنجليزية لدار مجوهرات راقية في قطر. اسحب الخط فوق الصورة لترى الشعار يخرج من الرسم. نطاق BITHAN هوية كاملة أوسع من الباقة الأساسية، ونعرضه لترى أسلوب العمل.",
      quote: "«…يشتغل بضمير واحترافية، ومتعاون ومتقبل للنقاش والملاحظات ومرن في التعامل، ويهتم فعلًا بجودة الشغل، وأهم شي النتيجة ترضي العميل. تجربة موفقة جدًا.»",
      credit: "عميل BITHAN، قطر",
      photos: [["box", "علبة مجوهرات"], ["bag", "حقيبة تسوق"], ["cards", "بطاقة أعمال"], ["profile", "صورة حساب"]],
      alt: (item: string) => `هوية BITHAN على ${item}`,
      link: "اطّلع على دراسة الحالة كاملة",
      href: "/work/bithan",
    },
  },
  en: {
    sectors: {
      title: "Logo and identity design by business type",
      lead: "We start from the nature of the business. These are examples of what we consider in each sector.",
      items: [
        ["Online store", "A logo that is clear as a store icon and profile picture, and colours that stay the same across product images."],
        ["Restaurant or café", "An identity that reads on a sign and a menu, and looks good on social media."],
        ["Contracting or services company", "A restrained logo that suits proposals, contracts and letters."],
        ["Clinic or salon", "A calm visual mood that builds trust at first sight."],
        ["Startup or tech company", "A simple system that works on screens and is easy to extend later."],
        ["Fashion or jewellery brand", "Refined details that can be applied to printed materials."],
      ],
      link: "Full brand strategy and identity",
      href: "/en/branding",
    },
    project: {
      title: "BITHAN: from the sketch to a complete identity",
      text: "An Arabic and English identity for a fine jewellery house in Qatar. Drag the line across the picture to see the logo come out of the drawing. BITHAN was a full identity with a broader scope than the essential package. We show it so you can see how we work.",
      quote: "“Dedicated, professional, and easy to communicate with… genuinely cares about delivering good quality work. Great experience overall.”",
      credit: "BITHAN client, Qatar",
      photos: [["box", "Jewellery box"], ["bag", "Shopping bag"], ["cards", "Business card"], ["profile", "Profile picture"]],
      alt: (item: string) => `The BITHAN identity on a ${item.toLowerCase()}`,
      link: "Read the full case study",
      href: "/en/work/bithan",
    },
  },
} as const;

export function IdentityProject({ locale }: { locale: Locale }) {
  const t = copy[locale].project;
  return (
    <section className="idb" aria-labelledby="idb-title">
      <div className="idb-in">
        <div className="idb-text">
          <h2 id="idb-title">{t.title}</h2>
          <p>{t.text}</p>
          <blockquote><p>{t.quote}</p><cite>{t.credit}</cite></blockquote>
          <Link href={t.href}>{t.link} {locale === "ar" ? "←" : "→"}</Link>
        </div>
        <SketchCompare locale={locale} />
        <ul>
          {t.photos.map(([file, item]) => (
            <li key={file}>
              {/* eslint-disable-next-line @next/next/no-img-element -- square crop of the published case study */}
              <img src={`/offers/identity/bithan-${file}.webp`} width={640} height={640} alt={t.alt(item)} loading="lazy" decoding="async" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function IdentitySectors({ locale }: { locale: Locale }) {
  const t = copy[locale].sectors;
  return (
    <section className="shell vi-sectors" aria-labelledby="vi-sectors-title">
      <details>
        <summary><h2 id="vi-sectors-title">{t.title}</h2></summary>
        <p>{t.lead}</p>
        <div className="vi-sector-grid">
          {t.items.map(([head, text]) => <article key={head}><h3>{head}</h3><p>{text}</p></article>)}
        </div>
        <Link className="vi-link" href={t.href}>{t.link} {locale === "ar" ? "←" : "→"}</Link>
      </details>
    </section>
  );
}

// Extra questions, appended to each page's FAQ list and so to its FAQPage schema.
export const identityExtraFaqs = {
  ar: [
    ["ما الفرق بين تصميم شعار بالذكاء الاصطناعي وهذه الباقة؟", "أداة الذكاء الاصطناعي تعطيك صورة شعار بسرعة، وقد تكفي لفكرة أولية. هنا تستلم شعارًا ونسخة مبسطة وألوانًا بأكوادها وخطوطًا وتوجهًا بصريًا و3 تطبيقات، بعد فهم النشاط والجمهور والمنافسين، مع جولتي تعديل ضمن السعر."],
    ["هل أحتاج مصمم شعارات أم باقة هوية؟", "إذا كان احتياجك رسم لوجو فقط، فقد يكفيك مصمم شعارات. أما إذا كنت ستنشر وتطبع وتعلن، فالشعار وحده يترك الألوان والخطوط والتطبيقات بلا قواعد، وهذه الباقة تجمعها كلها في نطاق واحد."],
    ["ماذا لو لم يعجبني الاتجاه الأولي؟", "تشمل الباقة جولتي تعديل مجمعتين بعد عرض الاتجاه الأولي، لضبط الهوية قبل التسليم النهائي."],
  ],
  en: [
    ["How is this different from an AI logo maker?", "An AI tool gives you a logo image quickly, and that may be enough for an early idea. Here you receive a logo and a simplified version, colours with their codes, typefaces, a visual direction and three applications, after we understand the business, the audience and the competitors, with two revision rounds included."],
    ["What if I do not like the initial direction?", "The package includes two grouped rounds of revision after the initial direction is presented, to refine the identity before final delivery."],
  ],
} as const;
