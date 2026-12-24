import { sharedFrameEnabled } from "@/app/lib/site-frame";
import SocialShowcase from "@/app/components/sculpted/social-showcase";
import { MonthlyManagementQuote } from "./monthly-management-quote";
import Image from "next/image";
import Link from "next/link";
import { InlineOfferPrice } from "../../offers/inline-offer-price";
import { socialManagementTiers, type OfferPriceKey } from "../../offers/offer-pricing";
import { OfferPrice } from "../../../(en)/en/_en/lib/localized-price";

// Blocks shared by the Arabic and English social media management pages: design samples, the three ways to start, the
// problems we start from, and collapsed business types.

type Locale = "ar" | "en";

const monthlyContentTotals = { presence: 8, growth: 16, acquisition: 20 } as const;

export function SocialPrice({ locale, offerKey }: { locale: Locale; offerKey: OfferPriceKey }) {
  return locale === "ar" ? <InlineOfferPrice offerKey={offerKey} /> : <OfferPrice offerKey={offerKey} className="sm-price-value" />;
}

const samples = [
  ["bunnah", "مقهى", "Café"],
  ["qrmsha", "مطعم", "Restaurant"],
  ["nova-play", "تطبيق ترفيهي", "Entertainment app"],
  ["calm-root", "منتجات عناية", "Personal care"],
  ["rihla", "سفر وسياحة", "Travel"],
  ["buno", "مخبوزات", "Bakery"],
  ["madar", "خدمات مهنية", "Professional services"],
] as const;

const copy = {
  ar: {
    samples: {
      title: "نماذج من تصاميم المحتوى",
      lead: "نماذج تصميم من قطاعات مختلفة توضح مستوى التنفيذ. النتيجة تختلف حسب نشاطك وموادك.",
      alt: (sector: string) => `نموذج تصميم محتوى سوشيال ميديا: ${sector}`,
    },
    paths: {
      "label": "الإدارة الشهرية",
      "title": "اجعل حضورك يواكب جودة عملك",
      "lead": "على إنستغرام وفيسبوك: اختر من يتولّى النشر، والردود، وحملتك التالية.",
      "unit": "قطعة محتوى شهريًا",
      "sharedDetails": "طريقة العمل والمواد المطلوبة",
      "cards": {
        "presence": {
          "name": "حضور منتظم",
          "tag": "النشر",
          "fit": "حافظ على حضورك حتى في أكثر أسابيعك انشغالًا.",
          "rows": [
            ["المحتوى","5 منشورات، قصتان، وريل واحد"],
            ["النشر","خطة وكتابة وتصميم، وننشر بعد اعتمادك"],
            ["المتابعة","ملخّص شهري. فريقك يتولّى الردود"]
          ]
        },
        "growth": {
          "name": "متابعة وتفاعل",
          "tag": "موصى بها",
          "fit": "كل سؤال واضح يستحق ردًا واضحًا.",
          "rows": [
            ["المحتوى","9 منشورات، 5 قصص، وريلَان"],
            ["الردود","أيام العمل، حتى 60 تعليقًا أو محادثة شهريًا"],
            ["التحسين","نشر بعد اعتمادك، ومراجعة منتصف الشهر وتقرير أداء"]
          ]
        },
        "acquisition": {
          "name": "حملة للاستفسارات",
          "tag": "النشر والردود والإعلانات",
          "fit": "روّج لعرض محدّد وتابع الاستفسارات التي سجّلتها الحملة.",
          "spend": "ميزانية الإعلان منفصلة.",
          "rows": [
            ["المحتوى","9 منشورات، 5 قصص، وريلَان + 4 قصص للحملة"],
            ["المتابعة","نشر وردود ومراجعة الأداء كما في الباقة الوسطى"],
            ["الحملة","حملة Meta واحدة، ونسختان إعلانيتان، وتقرير نتائج"]
          ]
        }
      },
      "note": "الأعداد إجمالية للحسابين، ويُكيّف المحتوى لكل منصة. تُحسب كل قصة إطارًا واحدًا، وكل كاروسيل منشورًا واحدًا (حتى 5 شرائح). توفّر أنت الصور والفيديوهات؛ التصوير الميداني غير متاح. نراجع التعليقات والرسائل مرة في يوم العمل في باقتي الردود، ونحيل الطلبات والشكاوى إلى فريقك. لباقة الحملة هدف واحد، ويتولّى فريقك الردّ على واتساب إذا كانت وجهة الإعلان. تأسيس الحسابات وتيك توك يُسعّران بشكل منفصل عند الطلب. يوضّح عرض السعر النهائي أي ضريبة واجبة التطبيق قبل الموافقة.",
      "selfLead": "فريقك ينشر ويردّ بالفعل؟",
      "selfLink": "اطّلع على باقة تجهيز المحتوى (تسليم مرة واحدة)",
      "selfTry": "اكتب اسم مشروعك وشاهد شكل شهر محتوى كامل",
      "setupLink": "أو اطّلع على باقة تطوير الحساب القائم",
      "photoLink": "تنقصك صور لمنتجاتك؟ اطّلع على تصوير المنتجات من صور جوالك",
      "compare": "دليل أسعار الإدارة الشهرية في السعودية",
      "compareHref": "/guides/social-media-management-cost-saudi-arabia"
    },
    problems: {
      title: "نبدأ من المشكلة التي تعطل حسابك",
      items: [
        ["تحتار كل مرة ماذا تنشر", "نجهز الأفكار وتقويم المحتوى قبل بداية الشهر."],
        ["حسابك يظهر ثم يختفي", "نضع إيقاع نشر يمكنك الاستمرار عليه."],
        ["تفاعل بلا استفسارات", "نربط كل قطعة بخطوة واضحة: متابعة أو رسالة أو طلب."],
      ],
    },
    sectors: {
      title: "إدارة سوشيال ميديا حسب نشاطك",
      lead: "ما ينشره المطعم لا يناسب العيادة. هذه أمثلة على ما نركز عليه في كل قطاع.",
      items: [
        ["مطعم أو كافيه", "صور المنتج والعروض والموقع وطريقة الطلب."],
        ["متجر إلكتروني", "فوائد المنتج وطريقة الاستخدام والشحن والأسئلة المتكررة قبل الشراء."],
        ["عيادة أو صالون", "شرح الخدمة وبناء الثقة وتسهيل الحجز، مع الالتزام بضوابط القطاع."],
        ["عقار أو مقاولات", "عرض المشاريع ومراحل العمل وما يسأل عنه العميل قبل التواصل."],
        ["خدمات مهنية", "محتوى يشرح خبرتك ويجيب عن أسئلة العميل قبل أن يراسلك."],
        ["علامة أزياء أو مجوهرات", "هوية بصرية ثابتة وقصة وراء كل مجموعة."],
      ],
    },
  },
  en: {
    samples: {
      title: "Samples of content design",
      lead: "Design samples from different sectors, in Arabic, that show the level of execution. Results differ by business and by the material you provide.",
      alt: (sector: string) => `Sample social media content design: ${sector}`,
    },
    paths: {
      "label": "Monthly management",
      "title": "Give customers a reason to take the next step",
      "lead": "For Instagram and Facebook. Choose how much you want us to handle, from publishing to replies and campaigns.",
      "unit": "content pieces per month",
      "sharedDetails": "How we work and what you provide",
      "cards": {
        "presence": {
          "name": "Consistent Presence",
          "tag": "Publishing",
          "fit": "Stay visible through your busiest weeks.",
          "rows": [
            ["Content","5 posts, 2 Stories and 1 Reel"],
            ["Publishing","Planning, copy and design. We publish after approval"],
            ["Follow-up","A monthly summary. Your team handles replies"]
          ]
        },
        "growth": {
          "name": "Publishing & Replies",
          "tag": "Recommended",
          "fit": "Give everyday enquiries a clear answer.",
          "rows": [
            ["Content","9 posts, 5 Stories and 2 Reels"],
            ["Replies","On business days, up to 60 comments or conversations per month"],
            ["Improvement","Publishing after approval, a mid-month review and a performance report"]
          ]
        },
        "acquisition": {
          "name": "Enquiry Campaign",
          "tag": "Publishing, replies & ads",
          "fit": "Promote a specific offer and see which enquiries the campaign records.",
          "spend": "Ad spend is separate.",
          "rows": [
            ["Content","9 posts, 5 Stories and 2 Reels + 4 campaign Stories"],
            ["Follow-up","Publishing, replies and review as in the middle plan"],
            ["Campaign","One Meta campaign, two ad variations and a results report"]
          ]
        }
      },
      "note": "Content totals are shared across both accounts and adapted to each platform. Each Story is one frame; each carousel counts as one post and can have up to five slides. You provide photos and footage; on-site shoots are not offered. Where included, we review comments and messages once each business day and pass orders and complaints to your team. The campaign has one objective. If ads lead to WhatsApp, your team handles replies there. Account setup and TikTok are quoted separately on request. We confirm any applicable tax in your quote before you approve.",
      "selfLead": "Does your team already publish and reply?",
      "selfLink": "See the one-time content delivery package",
      "selfTry": "Type your business name and see a full month of content",
      "setupLink": "Or see the existing account upgrade package",
      "photoLink": "Short on product photos? See product photography from your phone photos",
      "compare": "",
      "compareHref": ""
    },
    problems: {
      title: "We start from the problem holding your account back",
      items: [
        ["You never know what to post", "Ideas and a content calendar are ready before the month starts."],
        ["Your account goes quiet", "We set a publishing rhythm you can sustain."],
        ["Engagement without enquiries", "Every piece leads to a clear step: follow, message or order."],
      ],
    },
    sectors: {
      title: "Social media management by business type",
      lead: "What a restaurant posts does not suit a clinic. These are examples of what we focus on in each sector.",
      items: [
        ["Restaurant or café", "Product images, offers, location and how to order."],
        ["Online store", "Product benefits, how to use it, shipping and the questions buyers ask first."],
        ["Clinic or salon", "Explaining the service, building trust and easy booking, within the rules of the sector."],
        ["Real estate or contracting", "Projects, stages of work and what clients ask before they get in touch."],
        ["Professional services", "Content that explains your expertise and answers questions before the first message."],
        ["Fashion or jewellery brand", "A consistent look and a story behind every collection."],
      ],
    },
  },
} as const;

function showcaseProps(locale: Locale) {
  const t = copy[locale].samples;
  const items = samples.map(([file, ar, en]) => {
    const sector = locale === "ar" ? ar : en;
    return { file: "/showcase/content/" + file + ".webp", sector, alt: t.alt(sector) };
  });
  return { items, title: t.title, ar: locale === "ar" };
}

export function SocialArt({ locale }: { locale: Locale }) {
  return <SocialShowcase {...showcaseProps(locale)} hero />;
}

export function SocialSamples({ locale }: { locale: Locale }) {
  const t = copy[locale].samples;
  return (
    <section className="content-samples shell" aria-labelledby="content-samples-title">
      <h2 id="content-samples-title">{t.title}</h2>
      <p className="sm-lead">{t.lead}</p>
      {sharedFrameEnabled ? <SocialShowcase {...showcaseProps(locale)} /> : <div className="sm-samples" role="region" aria-label={t.title} tabIndex={0}>
        {samples.map(([file, ar, en]) => {
          const sector = locale === "ar" ? ar : en;
          return (
            <figure key={file}>
              <Image src={`/showcase/content/${file}.webp`} width={1122} height={1402} sizes="(max-width: 640px) 62vw, 260px" alt={t.alt(sector)} loading="lazy" />
              <figcaption>{sector}</figcaption>
            </figure>
          );
        })}
      </div>}
    </section>
  );
}

export function SocialPaths({ locale }: { locale: Locale }) {
  const t = copy[locale].paths;
  const prefix = locale === "en" ? "/en" : "";
  return (
    <section className="content-paths shell" id="pricing" aria-labelledby="content-paths-title">
      <div id="monthly-management">
        <span className="section-label">{t.label}</span>
        <h2 id="content-paths-title">{t.title}</h2>
        <p className="sm-lead">{t.lead}</p>
        <Link className="sm-self-link" href={prefix + "/offers/30-day-content-package"}>{t.selfLink}</Link>
      </div>
      <div className="sm-paths">
        {socialManagementTiers.map((tier) => {
          const plan = t.cards[tier];
          return (
            <article key={tier} data-social-plan={tier} className={tier === "growth" ? "sm-path sm-path-main" : "sm-path"}>
              <p className="sm-path-time">{plan.tag}</p>
              <h3>{plan.name}</h3>
              <p className="sm-path-count"><strong>{monthlyContentTotals[tier]}</strong>{" "}{t.unit}</p>
              <MonthlyManagementQuote locale={locale} tier={tier} planName={plan.name}>
                <p className="sm-path-benefit">{plan.fit}</p>
                <dl className="sm-path-scope">
                  {plan.rows.map(([label, text]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
                {"spend" in plan && <p className="sm-path-spend">{plan.spend}</p>}
              </MonthlyManagementQuote>
            </article>
          );
        })}
      </div>
      <details className="sm-note sm-plan-terms">
        <summary>{t.sharedDetails}</summary>
        <p>{t.note}</p>
      </details>
      <aside className="sm-other-path">
        <strong>{t.selfLead}</strong>{" "}
        <Link href={prefix + "/offers/30-day-content-package"}>{t.selfTry}</Link>
        <Link href={prefix + "/offers/instagram-14-day-upgrade"}>{t.setupLink}</Link>
      </aside>
      <p className="sm-note"><Link href={prefix + "/offers/ai-product-photography"}>{t.photoLink}</Link></p>
      {t.compareHref ? <p className="sm-note"><Link href={t.compareHref}>{t.compare}</Link></p> : null}
    </section>
  );
}

export function SocialProblems({ locale }: { locale: Locale }) {
  const t = copy[locale].problems;
  return (
    <div className="sm-problems">
      <h3>{t.title}</h3>
      <ul>{t.items.map(([head, text]) => <li key={head}><b>{head}</b><span>{text}</span></li>)}</ul>
    </div>
  );
}

export function SocialSectors({ locale }: { locale: Locale }) {
  const t = copy[locale].sectors;
  return (
    <section className="content-sectors shell" aria-labelledby="content-sectors-title">
      <details>
        <summary><h2 id="content-sectors-title">{t.title}</h2></summary>
        <p>{t.lead}</p>
        <div className="sm-sector-grid">{t.items.map(([head, text]) => <article key={head}><h3>{head}</h3><p>{text}</p></article>)}</div>
      </details>
    </section>
  );
}

// Extra questions, appended to each page's FAQ list and so to its FAQPage schema.
export const socialExtraFaqs = {
  ar: [
    ["ما باقات إدارة السوشيال ميديا لديكم؟", "ثلاث باقات شهرية لإدارة إنستغرام وفيسبوك: حضور منتظم للنشر، ومتابعة وتفاعل للنشر والردود، وحملة للاستفسارات لإضافة إدارة حملة إعلانية. وباقة تجهيز المحتوى منفصلة لمن يتولّى فريقه النشر."],
    ["هل يكفي الذكاء الاصطناعي لإدارة محتوى السوشيال ميديا؟", "يساعد في الأفكار والمسودات، لكنه لا يعرف عرضك وجمهورك وأسئلة عملائك ما لم يحددها أحد. نبدأ بالهدف والرسالة، ثم نراجع كل نص وتصميم قبل النشر حتى لا يبدو حسابك مثل غيره."],
  ],
  en: [
    ["Which social media packages do you offer?", "All three monthly plans cover Instagram and Facebook: Consistent Presence covers publishing; Publishing & Replies adds replies; Enquiry Campaign adds management of a paid campaign. One-time content delivery is separate."],
    ["Is AI enough to manage social media content?", "It helps with ideas and drafts, but it does not know your offer, your audience or your customers' questions unless someone defines them. We start with the goal and the message, then review every caption and design before publishing, so your account does not look like everyone else's."],
  ],
} as const;
