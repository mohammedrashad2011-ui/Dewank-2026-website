import { sharedFrameEnabled } from "@/app/lib/site-frame";
import { GrowthGuides } from "@/app/components/sculpted/pages";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../components/site-shell";
import { createMetadata, organizationId, siteUrl } from "../../lib/seo";
import Image from "next/image";
import { Icon } from "@/app/components/sculpted/symbols";
import { aiTeamGuide } from "@/app/lib/gifts";
import giftStyles from "../gifts/gifts.module.css";
import "./guides.css";

export const metadata: Metadata = createMetadata({
  title: "أدلة التسويق والنمو للشركات | ديوانك",
  description: "أدلة عملية تساعد الشركات في السعودية والخليج على اتخاذ قرارات أفضل في التسويق الرقمي وتصميم المواقع وSEO والإعلانات والأتمتة.",
  path: "/guides",
  keywords: ["أدلة التسويق الرقمي", "دليل نمو الشركات", "التسويق في السعودية", "تصميم المواقع", "SEO", "أتمتة واتساب"],
});

const guides = [
  {
    category: "ANALYTICS · AI",
    title: "تحليل بيانات Search Console وGA4 بالذكاء الاصطناعي لنمو موقعك",
    description: "كيف تربط بياناتك بالذكاء الاصطناعي للقراءة فقط، وما الأسئلة التي تسألها، وكيف تحوّل الأرقام إلى قرارات نمو مع حدود المنهج والخصوصية.",
    href: "/guides/analyze-search-console-ga4-with-ai",
  },
  {
    category: "MARKETING PLAN · STRATEGY",
    title: "نموذج خطة تسويقية جاهزة للشركات: الخطوات والمكونات",
    description: "نموذج عملي يربط الهدف والجمهور والعرض والقنوات والمحتوى والميزانية ومؤشرات الأداء في خطة واحدة قابلة للتنفيذ.",
    href: "/guides/marketing-plan-template",
  },
  {
    category: "MARKETING KPIs · MEASUREMENT",
    title: "مؤشرات الأداء في التسويق: أهم KPIs للشركات",
    description: "كيف تختار مؤشرات التسويق التي تقيس الطلب والتحويل وتكلفة الاكتساب والإيراد بدل الاكتفاء بأرقام الوصول والتفاعل.",
    href: "/guides/marketing-kpis",
  },
  {
    category: "GOOGLE ADS · CONVERSION",
    title: "لماذا Google Ads تجلب زيارات ولا تجلب عملاء؟",
    description: "تشخيص رحلة الإعلان من Search Terms والإعلان إلى صفحة الهبوط والتتبع وجودة الاستفسارات والمتابعة.",
    href: "/guides/google-ads-clicks-no-leads",
  },
  {
    category: "GOOGLE ADS VS META ADS · GCC",
    title: "Google Ads أم Meta Ads: أيهما أفضل لنشاطك؟",
    description: "مقارنة عملية حسب نية العميل ونوع العرض والصفحة والميزانية ومرحلة القرار، بدل اختيار المنصة بالشهرة.",
    href: "/guides/google-ads-vs-meta-ads",
  },
  {
    category: "GOOGLE ADS COST · SAUDI ARABIA",
    title: "كم تكلفة إعلانات Google في السعودية؟",
    description: "افهم ميزانية المنصة والإعداد والإدارة وصفحة الوصول والتتبع، وكيف تبني اختبارًا قابلًا للقياس.",
    href: "/guides/google-ads-cost-saudi-arabia",
  },
  {
    category: "BRAND NAMING · SAUDI ARABIA",
    title: "كيف تختار اسمًا تجاريًا مميزًا وقابلًا للتسجيل في السعودية؟",
    description: "منهج عملي للتسمية، والفحص اللغوي والثقافي، والبحث المبدئي عن العلامات المشابهة، والتحقق من الدومين قبل القرار.",
    href: "/guides/how-to-choose-brand-name-saudi-arabia",
  },
  {
    category: "BRANDING & IDENTITY · SAUDI ARABIA",
    title: "تكلفة تصميم الهوية البصرية في السعودية: ماذا تشمل؟",
    description: "نطاقات الأسعار، والفرق بين الشعار والهوية والبراند، وما يجب استلامه وامتلاكه قبل التعاقد.",
    href: "/guides/branding-identity-cost-saudi-arabia",
  },
  {
    category: "ADS → WHATSAPP → BOOKING · GCC",
    title: "كيف تبني رحلة عميل من الإعلان إلى واتساب ثم الحجز؟",
    description: "خريطة عملية تربط الإعلان بالمحادثة والتأهيل وCRM والحجز والحضور، مع مؤشرات تكشف أين تضيع الفرص.",
    href: "/guides/ad-to-whatsapp-booking-journey",
  },
  {
    category: "CRM + WHATSAPP · SAUDI ARABIA",
    title: "أفضل CRM لربطه بواتساب في السعودية: كيف تختار؟",
    description: "معايير اختيار عملية حسب رحلة العميل والفريق والتكامل والتقارير والملكية، مع اختبار واضح قبل التعاقد.",
    href: "/guides/best-crm-whatsapp-saudi-arabia",
  },
  {
    category: "WHATSAPP AUTOMATION COST · SAUDI ARABIA",
    title: "كم تكلفة أتمتة واتساب مع CRM في السعودية؟",
    description: "نطاقات تكلفة إرشادية، والفرق بين التأسيس والتشغيل ورسوم القناة والتراخيص، وكيف تقارن العروض.",
    href: "/guides/whatsapp-crm-automation-cost-saudi-arabia",
  },
  {
    category: "WHATSAPP AUTOMATION + CRM · GCC",
    title: "كيف تعمل أتمتة واتساب مع CRM لتقليل ضياع العملاء؟",
    description: "رحلة عملية من الرسالة إلى التأهيل والحجز والمتابعة، مع الفرق بين القواعد وAI ومؤشرات قياس أثر النظام.",
    href: "/guides/whatsapp-crm-automation",
  },
  {
    category: "AI AUTOMATION · SAUDI ARABIA",
    title: "وكيل ذكاء اصطناعي أم أتمتة سير عمل؟ كيف تقرر لشركتك",
    description: "الفرق بين AI Agent وأتمتة سير العمل، ومتى تحتاج كلًا منهما، وحدود التسليم للموظف، وأسئلة الخصوصية قبل التعاقد.",
    href: "/guides/ai-agent-vs-workflow-automation",
  },
  {
    category: "SEO + AEO · GCC",
    title: "الفرق بين SEO وAEO: كيف تظهر في Google وإجابات الذكاء الاصطناعي؟",
    description: "شرح عملي للتكامل بين تحسين محركات البحث ومحركات الإجابة، وخطوات تهيئة المحتوى للظهور دون وعود مضللة.",
    href: "/guides/seo-vs-aeo",
  },
  {
    category: "SOCIAL MEDIA CONVERSION · GCC",
    title: "حسابك جميل لكنه لا يجلب عملاء: أين المشكلة؟",
    description: "تشخيص الفجوة بين الوصول والبيع: الرسالة والعرض والثقة والدعوة للإجراء ومسار متابعة العملاء.",
    href: "/guides/social-media-not-generating-leads",
  },
  {
    category: "SOCIAL MEDIA MANAGEMENT · SAUDI ARABIA",
    title: "أسعار إدارة حسابات التواصل الاجتماعي في السعودية",
    description: "نطاقات الأسعار، وما الذي يجب أن تتضمنه الباقة، والفرق بين الإدارة وصناعة المحتوى والتصوير والإعلانات.",
    href: "/guides/social-media-management-cost-saudi-arabia",
  },
  {
    category: "DIGITAL MARKETING COST · SAUDI ARABIA",
    title: "أسعار التسويق الرقمي في السعودية: ماذا تشمل؟",
    description: "نطاقات إرشادية للميزانية، وما يجب أن تتضمنه الباقة، والفرق بين أتعاب الإدارة والإنفاق الإعلاني وكيف تقارن العروض.",
    href: "/guides/digital-marketing-cost-saudi-arabia",
  },
  {
    category: "DIGITAL MARKETING · SAUDI ARABIA",
    title: "كيف تختار شركة تسويق رقمي في السعودية؟",
    description: "معايير عملية لتقييم الاستراتيجية والخبرة والقياس والعقد، مع أسئلة تكشف الفرق بين شريك نمو حقيقي وبائع وعود.",
    href: "/guides/choose-digital-marketing-company-saudi-arabia",
  },
  {
    category: "WEBSITE CONVERSION · GCC",
    title: "لماذا موقعك لا يجلب عملاء؟",
    description: "تشخيص عملي لأكثر نقاط التسرب شيوعًا: الرسالة، الثقة، تجربة الجوال، الدعوة للإجراء والقياس، مع خطة إصلاح مرتبة حسب الأولوية.",
    href: "/guides/why-website-does-not-generate-leads",
  },
  {
    category: "WEBSITE DESIGN · SAUDI ARABIA",
    title: "كم تكلفة تصميم موقع إلكتروني في السعودية؟",
    description: "دليل لفهم نطاقات التكلفة، وما الذي يرفع السعر، وكيف تقارن بين العروض من دون أن تدفع مقابل شكل لا يخدم المبيعات.",
    href: "/guides/website-design-cost-saudi-arabia",
  },
];

export default function GuidesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": `${siteUrl}/guides#page`, name: "أدلة النمو من ديوانك", description: "أدلة عملية في التسويق والنمو والبراند وتصميم المواقع وSEO والأتمتة.", url: `${siteUrl}/guides`, isPartOf: { "@id": `${siteUrl}/#website` }, publisher: { "@id": organizationId } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl }, { "@type": "ListItem", position: 2, name: "أدلة النمو", item: `${siteUrl}/guides` }] },
    ],
  };

  if (sharedFrameEnabled) return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <GrowthGuides locale="ar" guides={guides} promo={
      <Link className={giftStyles.strip} href={aiTeamGuide.path}>
        <Image src={aiTeamGuide.cover.src} width={66} height={93} alt="" unoptimized />
        <span><strong>حمّل الدليل المجاني</strong><small>{aiTeamGuide.title}</small></span>
        <Icon name="ArrowLeft" />
      </Link>
    }/>
  </>;
  return <main className="guides-page">
    <Header />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="guides-hero shell">
      <div><span className="guides-label">أدلة النمو</span><h1>وضوح قبل القرار<br/><em>ونمو بعده</em></h1></div>
      <p>محتوى عملي لأصحاب الأعمال وصنّاع القرار؛ يشرح التكلفة والاختيار والمشكلات الشائعة بلغة واضحة، ويربط كل سؤال بالخطوة المناسبة.</p>
    </section>
    <section className="guides-grid shell" aria-label="أدلة ديوانك">
      {guides.map((guide) => <article className="guide-card" key={guide.href}><small>{guide.category}</small><h2>{guide.title}</h2><p>{guide.description}</p><Link href={guide.href}>اقرأ الدليل <span>←</span></Link></article>)}
    </section>
    <section className="guides-note shell"><h2>هذه ليست مدونة أخبار</h2><p>كل دليل مبني حول سؤال حقيقي يسبق قرارًا تجاريًا، ويرتبط بخدمة واضحة. نحدّث ما يستحق التحديث ولا ننشر لمجرد زيادة عدد الصفحات.</p></section>
    <Footer />
  </main>;
}
