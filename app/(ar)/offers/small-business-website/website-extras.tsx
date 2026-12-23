import Link from "next/link";

// Blocks shared by the Arabic and English small business website offers: collapsed business types and extra FAQs. No price
// is written as text here.

type Locale = "ar" | "en";

const copy = {
  ar: {
    sectors: {
      title: "تصميم موقع حسب نشاطك",
      lead: "الصفحات نفسها، لكن ما يبحث عنه العميل يختلف. هذه أمثلة على ما نركز عليه.",
      items: [
        ["مكتب استشارات أو محاماة", "التخصصات والخبرة وخطوات طلب الاستشارة."],
        ["شركة مقاولات أو صيانة", "الخدمات ومناطق العمل والمشاريع وطلب عرض سعر."],
        ["عيادة أو مركز تجميل", "الخدمات والفريق والموقع وطريقة التواصل للحجز."],
        ["مطعم أو كافيه", "القائمة والفروع وساعات العمل وروابط الطلب."],
        ["شركة ناشئة", "المنتج والفكرة ونموذج التسجيل أو التواصل."],
        ["مدرب أو مستشار مستقل", "البرامج والخبرة وطريقة حجز أول مكالمة."],
      ],
      link: "قارن أسعار تصميم المواقع في السعودية",
      href: "/guides/website-design-cost-saudi-arabia",
    },
  },
  en: {
    sectors: {
      title: "Website design by business type",
      lead: "The pages are similar, but what clients look for differs. These are examples of what we focus on.",
      items: [
        ["Consulting or law office", "Specialities, experience and how to request a consultation."],
        ["Contracting or maintenance company", "Services, areas served, projects and quote requests."],
        ["Clinic or beauty centre", "Services, team, location and how to get in touch to book."],
        ["Restaurant or café", "Menu, branches, opening hours and ordering links."],
        ["Startup", "The product, the idea and a sign-up or contact form."],
        ["Coach or independent consultant", "Programmes, experience and how to book the first call."],
      ],
      link: "Website design and development service",
      href: "/en/website-design",
    },
  },
} as const;

export function WebsiteSectors({ locale }: { locale: Locale }) {
  const t = copy[locale].sectors;
  return (
    <section className="shell sw-sectors" aria-labelledby="sw-sectors-title">
      <details>
        <summary><h2 id="sw-sectors-title">{t.title}</h2></summary>
        <p>{t.lead}</p>
        <div className="sw-sector-grid">{t.items.map(([head, text]) => <article key={head}><h3>{head}</h3><p>{text}</p></article>)}</div>
        <Link className="sw-link" href={t.href}>{t.link} {locale === "ar" ? "←" : "→"}</Link>
      </details>
    </section>
  );
}

// Extra questions, appended to each page's FAQ list and so to its FAQPage schema.
export const websiteExtraFaqs = {
  ar: [
    ["ما الفرق بين الباقة ومنصات بناء المواقع الجاهزة؟", "المنصة تعطيك قالبًا وتترك لك الترتيب والنصوص والربط والاختبار. هنا نحدد الصفحات ونرتب الرسائل ونصمم ونطوّر ونربط واتساب والنموذج والتحليلات، ونختبر الموقع قبل الإطلاق. إذا كان لديك الوقت وتحتاج صفحة بسيطة جدًا، فقد تكفيك المنصة."],
    ["ما الذي أحتاج إرساله للبدء؟", "الشعار والألوان إن وجدت، وصف الخدمات، بيانات التواصل، والصور المتاحة، وبيانات الدومين والاستضافة إن كانت لديك. نرتب معك الناقص قبل التصميم، ومدة التنفيذ تبدأ بعد استلام المواد."],
  ],
  en: [
    ["How is this different from a website builder?", "A builder gives you a template and leaves the structure, wording, connections and testing to you. Here we define the pages, arrange the messages, design, build, connect WhatsApp, the form and analytics, and test the site before launch. If you have the time and need a very simple page, a builder may be enough."],
    ["What do I need to send to start?", "Your logo and colours if you have them, a description of your services, contact details, the photos you have, and your domain and hosting details if you have them. We arrange what is missing with you before design, and the timeline starts once we receive the materials."],
  ],
} as const;
