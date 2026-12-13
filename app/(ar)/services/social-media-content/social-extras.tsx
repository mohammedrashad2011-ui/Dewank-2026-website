import { MonthlyManagementQuote } from "./monthly-management-quote";
import Image from "next/image";
import Link from "next/link";
import { InlineOfferPrice } from "../../offers/inline-offer-price";
import { socialManagementTiers, type OfferPriceKey } from "../../offers/offer-pricing";
import { OfferPrice } from "../../../(en)/en/_en/lib/localized-price";

// Blocks shared by the Arabic and English social media management pages: design samples, the three ways to start, the
// problems we start from, and collapsed business types.

type Locale = "ar" | "en";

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
      "title": "اختر ما تحتاجه حساباتك",
      "lead": "ندير إنستغرام وفيسبوك في كل باقة. اختر بين نشر منتظم، أو تحسين المحتوى بناءً على الأداء، أو إطلاق حملة للاستفسارات.",
      "cards": {
        "presence": {
          "name": "حضور منتظم",
          "tag": "لنشر مستمر",
          "fit": "عندما ينقطع النشر لأن فريقك مشغول.",
          "items": [
            "8 منشورات إجمالًا: 5 تصاميم ثابتة، كاروسيلان، وريل واحد من موادك",
            "خطة شهرية وكتابة وتصميم ونشر بعد اعتمادك",
            "متابعة التعليقات العامة في أيام العمل وملخّص أداء شهري"
          ]
        },
        "growth": {
          "name": "محتوى يتحسّن",
          "tag": "خيارنا للمحتوى المستمر",
          "fit": "عندما تنشر بانتظام، لكن لا تعرف ما الذي يستحق التكرار.",
          "items": [
            "12 منشورًا إجمالًا: 6 تصاميم ثابتة، 3 كاروسيل، و3 ريلز من موادك",
            "6 إطارات قصص مقتبسة من المحتوى نفسه، مع النشر ومتابعة التعليقات العامة في أيام العمل",
            "مراجعة منتصف الشهر لتعديل المحتوى القادم عند الحاجة، وتقرير شهري"
          ]
        },
        "acquisition": {
          "name": "حملة للاستفسارات",
          "tag": "لعرض جاهز للترويج",
          "fit": "عندما يكون عندك عرض واضح وفريق جاهز للرد على الاستفسارات.",
          "items": [
            "كل ما في باقة محتوى يتحسّن",
            "إدارة حملة واحدة على Meta لهدف واحد، مثل رسائل واتساب",
            "نسختان إعلانيتان من موادك، مع متابعة الحملة وتحسينها وقياس النتائج المتاحة",
            "ميزانية الإعلان منفصلة وتدفعها مباشرة إلى Meta"
          ]
        }
      },
      "note": "الأعداد إجمالية للحسابين، ويُكيّف المحتوى لكل منصة. حتى 5 شرائح لكل كاروسيل. توفّر أنت الصور والفيديوهات؛ التصوير الميداني غير متاح. تأسيس الحسابات والرد على الرسائل الخاصة يُسعّران حسب الحاجة.",
      "selfLead": "فريقك يتولّى النشر؟",
      "selfLink": "اطّلع على باقة تجهيز المحتوى (تسليم مرة واحدة)",
      "setupLink": "أو اطّلع على باقة تطوير الحساب القائم",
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
      "title": "Choose what your accounts need",
      "lead": "Every plan covers Instagram and Facebook. Choose regular publishing, content improvements based on performance, or a campaign to generate enquiries.",
      "cards": {
        "presence": {
          "name": "Consistent Presence",
          "tag": "For regular publishing",
          "fit": "For teams that are too busy to publish consistently.",
          "items": [
            "8 posts in total: 5 static designs, 2 carousels and 1 Reel made from your material",
            "Monthly plan, copy, design and publishing after approval",
            "Public comment monitoring on business days and a monthly performance summary"
          ]
        },
        "growth": {
          "name": "Content Growth",
          "tag": "Our pick for ongoing content",
          "fit": "For businesses that post regularly but want to know what to do more of.",
          "items": [
            "12 posts in total: 6 static designs, 3 carousels and 3 Reels made from your material",
            "6 Story frames adapted from that content, plus publishing and public comment monitoring on business days",
            "Mid-month review to adjust upcoming content when useful, plus a monthly report"
          ]
        },
        "acquisition": {
          "name": "Enquiry Campaign",
          "tag": "For an offer ready to promote",
          "fit": "For businesses with a clear offer and someone ready to respond to enquiries.",
          "items": [
            "Everything in Content Growth",
            "Management for one Meta campaign with one objective, such as WhatsApp messages",
            "Two ad variations from your material, campaign optimisation and reporting on available results",
            "Ad spend is separate and paid directly to Meta"
          ]
        }
      },
      "note": "Content totals are shared across both accounts and adapted to each platform. Up to 5 slides per carousel. You provide photos and footage; on-site shoots are not offered. Account setup and private message replies are quoted separately.",
      "selfLead": "Does your team handle publishing?",
      "selfLink": "See the one-time content delivery package",
      "setupLink": "Or see the existing account upgrade package",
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

export function SocialSamples({ locale }: { locale: Locale }) {
  const t = copy[locale].samples;
  return (
    <section className="content-samples shell" aria-labelledby="content-samples-title">
      <h2 id="content-samples-title">{t.title}</h2>
      <p className="sm-lead">{t.lead}</p>
      <div className="sm-samples" role="region" aria-label={t.title} tabIndex={0}>
        {samples.map(([file, ar, en]) => {
          const sector = locale === "ar" ? ar : en;
          return (
            <figure key={file}>
              <Image src={`/showcase/content/${file}.webp`} width={1122} height={1402} sizes="(max-width: 640px) 62vw, 260px" alt={t.alt(sector)} loading="lazy" />
              <figcaption>{sector}</figcaption>
            </figure>
          );
        })}
      </div>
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
      </div>
      <div className="sm-paths">
        {socialManagementTiers.map((tier) => {
          const plan = t.cards[tier];
          return (
            <article key={tier} data-social-plan={tier} className={tier === "growth" ? "sm-path sm-path-main" : "sm-path"}>
              <p className="sm-path-time">{plan.tag}</p>
              <h3>{plan.name}</h3>
              <p>{plan.fit}</p>
              <MonthlyManagementQuote locale={locale} tier={tier} planName={plan.name}>
                <ul>{plan.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </MonthlyManagementQuote>
            </article>
          );
        })}
      </div>
      <p className="sm-note">{t.note}</p>
      <aside className="sm-other-path">
        <strong>{t.selfLead}</strong>{" "}
        <Link href={prefix + "/offers/30-day-content-package"}>{t.selfLink}</Link>
        <Link href={prefix + "/offers/instagram-14-day-upgrade"}>{t.setupLink}</Link>
      </aside>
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
    ["ما باقات إدارة السوشيال ميديا لديكم؟", "ثلاث باقات شهرية لإدارة إنستغرام وفيسبوك: حضور منتظم، ومحتوى يتحسّن، وحملة للاستفسارات. تختلف في حجم المحتوى ومراجعة الأداء وإدارة الحملات. وباقة تجهيز المحتوى منفصلة لمن يتولّى فريقه النشر."],
    ["هل يكفي الذكاء الاصطناعي لإدارة محتوى السوشيال ميديا؟", "يساعد في الأفكار والمسودات، لكنه لا يعرف عرضك وجمهورك وأسئلة عملائك ما لم يحددها أحد. نبدأ بالهدف والرسالة، ثم نراجع كل نص وتصميم قبل النشر حتى لا يبدو حسابك مثل غيره."],
  ],
  en: [
    ["Which social media packages do you offer?", "All three monthly plans cover Instagram and Facebook: Consistent Presence, Content Growth, and Enquiry Campaign. They differ by content volume, optimisation and paid campaign scope. One-time content delivery is separate."],
    ["Is AI enough to manage social media content?", "It helps with ideas and drafts, but it does not know your offer, your audience or your customers' questions unless someone defines them. We start with the goal and the message, then review every caption and design before publishing, so your account does not look like everyone else's."],
  ],
} as const;
