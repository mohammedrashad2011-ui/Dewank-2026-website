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
      "title": "اجعل حضورك يواكب جودة عملك",
      "lead": "قد تكون زيارة حسابك أول ما يفعله العميل قبل أن يراسلك. على إنستغرام وفيسبوك، اختر ما تريد أن نتولّاه: انتظام النشر، متابعة الأسئلة، أو الترويج لعرضك وقياس الاستفسارات.",
      "cards": {
        "presence": {
          "name": "حضور منتظم",
          "tag": "لنشر مستمر",
          "fit": "حين ينشغل فريقك بالعمل، تظل حساباتك نشطة. نجهّز محتوى الشهر وننشره بعد اعتمادك.",
          "items": [
            "16 قطعة شهريًا: 8 منشورات، و7 قصص (منها قصتان مقتبستان من المحتوى)، وريل واحد من موادك",
            "خطة شهرية وكتابة وتصميم ونشر بعد اعتمادك",
            "ملخّص أداء شهري. يتولّى فريقك الرد على التعليقات والرسائل."
          ]
        },
        "growth": {
          "name": "متابعة وتفاعل",
          "tag": "موصى بها للنشر والردود",
          "fit": "حين يسأل عميل عن منتج أو خدمة، يجد إجابة واضحة. نتولّى الأسئلة المعتادة ونحيل ما يحتاج قرارًا إلى فريقك.",
          "items": [
            "16 قطعة شهريًا: 9 منشورات، و5 قصص، و2 ريل من موادك",
            "خطة شهرية وكتابة وتصميم ونشر بعد اعتمادك",
            "الرد على التعليقات العامة والرسائل الخاصة مرة في يوم العمل، حتى 60 تعليقًا أو محادثة جديدة إجمالًا في الشهر. نحيل الطلبات والشكاوى لفريقك.",
            "مراجعة منتصف الشهر لتعديل المحتوى القادم عند الحاجة، وتقرير شهري: ماذا جرّبنا؟ ماذا لاحظنا؟ ماذا سنغيّر؟"
          ]
        },
        "acquisition": {
          "name": "حملة للاستفسارات",
          "tag": "لعرض جاهز للترويج",
          "fit": "لديك عرض يستحق أن يراه عملاء جدد. نروّج له بحملة محدّدة الهدف، ونوضّح لك ما أنفقته وما سجّلته الحملة من استفسارات.",
          "items": [
            "16 قطعة شهرية + حتى 4 قصص لدعم الحملة، مثل شرح العرض والإجابة عن الأسئلة والدعوة إلى الاستفسار",
            "النشر والردود كما في باقة متابعة وتفاعل، وإدارة حملة Meta واحدة بهدف واحد مثل رسائل واتساب",
            "نسختان إعلانيتان من موادك، مستقلّتان عن قصص الحملة، مع المتابعة والتحسين وقياس النتائج المتاحة",
            "ميزانية الإعلان تُدفع إلى Meta منفصلة. إذا كانت الحملة على واتساب، يتولّى فريقك الرد هناك."
          ]
        }
      },
      "note": "الأعداد إجمالية للحسابين، ويُكيّف المحتوى لكل منصة. تُحسب كل قصة إطارًا واحدًا، وكل كاروسيل منشورًا واحدًا (حتى 5 شرائح). توفّر أنت الصور والفيديوهات؛ التصوير الميداني غير متاح. تأسيس الحسابات وتيك توك يُسعّران بشكل منفصل عند الطلب. يوضّح عرض السعر النهائي أي ضريبة واجبة التطبيق قبل الموافقة.",
      "selfLead": "فريقك ينشر ويردّ بالفعل؟",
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
      "title": "Give customers a reason to take the next step",
      "lead": "Before someone gets in touch, they may check your social accounts. Choose how much you want us to handle on Instagram and Facebook: keeping your pages active, answering everyday questions or promoting an offer and measuring enquiries.",
      "cards": {
        "presence": {
          "name": "Consistent Presence",
          "tag": "For regular publishing",
          "fit": "Keep your accounts active on the weeks when your team is busiest. We prepare the month’s content and publish it once you approve it.",
          "items": [
            "16 pieces monthly: 8 posts, 7 Stories (2 adapted from existing content) and 1 Reel made from your material",
            "Monthly plan, copy, design and publishing after approval",
            "Monthly performance summary. Your team handles comments and private messages."
          ]
        },
        "growth": {
          "name": "Publishing & Replies",
          "tag": "Recommended for publishing and replies",
          "fit": "When someone asks about a product or service, they should know what to do next. We handle routine replies and pass questions that need a decision to your team.",
          "items": [
            "16 pieces monthly: 9 posts, 5 Stories and 2 Reels made from your material",
            "Monthly plan, copy, design and publishing after approval",
            "Replies to public comments and DMs once each business day, up to 60 new comments or conversations combined per month. Orders and complaints go to your team.",
            "Mid-month review to adjust upcoming content when useful. Monthly report: what we tried, what we learned and what we will change."
          ]
        },
        "acquisition": {
          "name": "Enquiry Campaign",
          "tag": "For an offer ready to promote",
          "fit": "Have an offer ready to promote? We run a focused campaign and show you how much you spent and how many enquiries the campaign recorded.",
          "items": [
            "16 monthly pieces plus up to 4 Stories to support the campaign, such as explaining the offer, answering questions and inviting enquiries",
            "Publishing and replies as in the middle plan, plus one managed Meta campaign with one objective, such as WhatsApp enquiries",
            "Two ad variations made from your material, separate from the campaign Stories, with optimisation and reporting on available results",
            "Ad spend is paid separately to Meta. If the campaign sends people to WhatsApp, your team replies there."
          ]
        }
      },
      "note": "Content totals are shared across both accounts and adapted to each platform. Each Story is one frame; each carousel counts as one post and can have up to five slides. You provide photos and footage; on-site shoots are not offered. Account setup and TikTok are quoted separately on request. We confirm any applicable tax in your quote before you approve.",
      "selfLead": "Does your team already publish and reply?",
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
        <Link className="sm-self-link" href={prefix + "/offers/30-day-content-package"}>{t.selfLink}</Link>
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
    ["ما باقات إدارة السوشيال ميديا لديكم؟", "ثلاث باقات شهرية لإدارة إنستغرام وفيسبوك: حضور منتظم، وحضور وتفاعل، وحملة للاستفسارات. تختلف في حجم المحتوى ومراجعة الأداء وإدارة الحملات. وباقة تجهيز المحتوى منفصلة لمن يتولّى فريقه النشر."],
    ["هل يكفي الذكاء الاصطناعي لإدارة محتوى السوشيال ميديا؟", "يساعد في الأفكار والمسودات، لكنه لا يعرف عرضك وجمهورك وأسئلة عملائك ما لم يحددها أحد. نبدأ بالهدف والرسالة، ثم نراجع كل نص وتصميم قبل النشر حتى لا يبدو حسابك مثل غيره."],
  ],
  en: [
    ["Which social media packages do you offer?", "All three monthly plans cover Instagram and Facebook: Consistent Presence, Presence & Engagement, and Enquiry Campaign. They differ by content volume, optimisation and paid campaign scope. One-time content delivery is separate."],
    ["Is AI enough to manage social media content?", "It helps with ideas and drafts, but it does not know your offer, your audience or your customers' questions unless someone defines them. We start with the goal and the message, then review every caption and design before publishing, so your account does not look like everyone else's."],
  ],
} as const;
