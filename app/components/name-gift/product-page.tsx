import { notFound } from "next/navigation";
import Link from "next/link";
import SculptedHome from "@/app/components/sculpted/home";
import { Icon } from "@/app/components/sculpted/symbols";
import { paymentProvider, shopSettings } from "@/app/lib/name-gift/payments.mjs";
import { giftPath, giftPrice } from "@/app/lib/name-gift/product.mjs";
import { namePath, pageNames, pickNames, publicNames, shapesOf } from "@/app/lib/name-gift/public";
import { giftPounds } from "@/app/lib/name-gift/pounds";
import { refundsPath, sellerAddress, sellerPhone, showSeller, termsPath } from "@/app/lib/name-gift/seller";
import { jsonLd, organizationId, siteUrl } from "@/app/lib/seo";
import { Word } from "./art";
import type { Locale } from "./copy";
import { Studio } from "./studio";
import s from "./name-gift.module.css";

const content = {
  en: {
    home: "Home", products: "Dewank Products", name: "Arabic name gift",
    description: "One first name in Arabic calligraphy, drawn in six styles: print-ready posters, phone wallpapers, a real-size tattoo sheet and a pronunciation card. Digital files, instant download.",
    joinTitle: "Arabic letters join. Many apps break them apart.",
    join: ["An Arabic letter changes its shape depending on the letters beside it, and the word runs from right to left. Design programs, engraving machines and print shops often miss this. The name then comes out as separate letters in reverse order.",
      "Our files are finished drawings, so nothing can come apart on the way to the printer. And a native Arabic speaker has read every name we sell."],
    broken: "What broken software prints: loose letters, back to front.", right: "What you receive: one joined word, read from the right.",
    seller: { by: `Sold by Dewank, ${sellerAddress.en}.`, phoneLabel: "Phone" },
    notify: { label: "Tell me on WhatsApp when it opens", message: "Hello Dewank, please tell me when checkout opens. Name: {name}, style: {style}." },
    faqTitle: "Before you buy",
    faq: [
      ["How do I get the files?", "The download button appears as soon as the payment is confirmed, usually within seconds. We also send the link to the email you pay with. It works for 30 days, so save a copy of the files."],
      { paypal: ["Do I need a PayPal account?", "Yes. Payment runs on PayPal’s own page. If you do not have an account, you can open one there and pay with your card in the same step. We never see your card details. The price is $15 in US dollars, once, with no subscription."],
        xpay: ["How do I pay?", "By card, on a secure page run by XPay, a payment company in Egypt. You do not need an account, and we never see your card details. The price is $15, once, with no subscription. Your card is charged the same amount in Egyptian pounds, and you see that amount before you pay. Your bank may add its own currency fee."] },
      ["Can I use it for a tattoo?", "Yes. The tattoo sheet shows the name at real sizes with a bar to check against a ruler, and a mirrored page for the stencil. Give the artist the file itself, never a retyped version. Ask them which size keeps the dots clear on your skin: the dots are part of the letters."],
      ["Is the name translated?", "It is written by sound, the way Arabic newspapers and passports write foreign names. When a name has its own traditional Arabic form, the card tells you."],
      ["My name is not in the list. What now?", "Write to hello@dewank.com with the name. We check how it is written with a native speaker first, then add it."],
      ["Can I get a refund?", "The files are yours the moment you download them, so an order cannot be refunded after download. If the mistake is ours, such as a wrong letter or a file that does not open, we fix it free or give your money back."],
      ["What am I allowed to do with the files?", "Print them, wear them and give them as gifts as often as you like, for yourself and the person named. Please do not resell or share the files themselves."],
    ],
    pagesTitle: "Names with a free page", pagesLead: "How each one is written, letter by letter, how to say it, and where it comes from.", all: "See all names in Arabic",
  },
  ar: {
    home: "الرئيسية", products: "منتجات ديوانك", name: "اسمك بالخط العربي",
    description: "الاسم الأول بالخط العربي بستة خطوط: ملصقات جاهزة للطباعة، وخلفيات للجوال، وورقة مقاسات حقيقية، وبطاقة بنطق الاسم وأصله. ملفات رقمية بتحميل فوري.",
    joinTitle: "الحروف العربية متصلة، وبرامج كثيرة تفككها",
    join: ["رأيت من قبل كلمة عربية مطبوعة بحروف منفصلة ومعكوسة؟ يحدث هذا كل يوم في المطابع ومحلات الحفر خارج العالم العربي، لأن البرنامج لا يعرف كيف تتصل حروفنا.",
      "ملفاتنا رسمات نهائية وليست نصًا، فلا تتفكك في الطريق إلى المطبعة. وكل اسم نبيعه قرأه متحدث بالعربية وراجعه."],
    broken: "ما يطبعه برنامج لا يدعم العربية: حروف منفصلة ومعكوسة.", right: "ما يصلك: كلمة واحدة متصلة، تُقرأ من اليمين.",
    seller: { by: `البائع: ديوانك، ${sellerAddress.ar}.`, phoneLabel: "الهاتف" },
    notify: { label: "أبلغوني على واتساب عند فتح الشراء", message: "مرحبًا ديوانك، أبلغوني عند فتح الشراء. الاسم: {name}، الخط: {style}." },
    faqTitle: "قبل أن تشتري",
    faq: [
      ["كيف أستلم الملفات؟", "يظهر زر التحميل فور تأكيد الدفع، وغالبًا خلال ثوانٍ. ونرسل الرابط أيضًا إلى البريد الذي تدفع به. الرابط يعمل 30 يومًا، فاحتفظ بنسخة من الملفات."],
      { paypal: ["هل يلزم حساب PayPal؟", "نعم. الدفع يتم في صفحة PayPal نفسها. وإن لم يكن لديك حساب، يمكنك فتحه هناك والدفع ببطاقتك في الخطوة نفسها. لا تصلنا بيانات بطاقتك أبدًا. السعر 15 دولارًا أمريكيًا، مرة واحدة ومن غير اشتراك."],
        xpay: ["كيف أدفع؟", "ببطاقتك في صفحة آمنة تديرها شركة XPay المصرية. لا تحتاج إلى حساب، ولا تصلنا بيانات بطاقتك أبدًا. السعر 15 دولارًا أمريكيًا، مرة واحدة ومن غير اشتراك. يُخصم من بطاقتك ما يعادله بالجنيه المصري، ويظهر لك المبلغ قبل الدفع. وقد يضيف بنكك رسوم تحويل عملة."] },
      ["كيف أهديها لصديق أجنبي؟", "اختر اسمه والخط، وحمّل الملفات، ثم أرسلها له أو اطبع الملصق في إطار. البطاقة بالإنجليزية وتشرح له كيف يُنطق اسمه بالعربية وما أصله."],
      ["هل الاسم مترجم؟", "الاسم مكتوب كما يُنطق، بالطريقة التي تكتب بها الصحف وجوازات السفر الأسماء الأجنبية. وإن كان للاسم صيغة عربية تراثية فالبطاقة تذكرها."],
      ["لم أجد الاسم في القائمة، ماذا أفعل؟", "أرسله إلى hello@dewank.com. نراجع كتابته أولًا ثم نضيفه."],
      ["هل يمكن استرداد المبلغ؟", "تصبح الملفات لديك لحظة تحميلها، لذلك لا يُسترد المبلغ بعد التحميل. وإن كان الخطأ منا، مثل حرف خاطئ أو ملف لا يفتح، نصلحه مجانًا أو نعيد المبلغ."],
      ["ما المسموح لي بالملفات؟", "اطبعها والبسها وأهدها كما تشاء، لك ولصاحب الاسم. ونرجو عدم إعادة بيع الملفات نفسها أو نشرها."],
    ],
    pagesTitle: "أسماء لها صفحة مجانية", pagesLead: "صفحات بالإنجليزية تشرح لصاحب الاسم كيف يُكتب اسمه بالعربية حرفًا حرفًا، وكيف يُنطق، وما أصله.", all: "كل الأسماء بالعربية",
  },
} as const;

export const giftImage = "/names/sarah-in-arabic.png";

export async function ProductPage({ locale }: { locale: Locale }) {
  const start = publicNames.find(name => name.slug === "sarah") ?? publicNames[0];
  if (!start) notFound();
  // Read when the site is built: after the payment settings change, the site needs a new build.
  const open = shopSettings() !== null, provider = paymentProvider();
  const pounds = showSeller ? await giftPounds() : undefined;
  const c = content[locale], faq = c.faq.map(entry => "xpay" in entry ? entry[provider] : entry), shapes = shapesOf(start.slug), prefix = locale === "ar" ? "" : "/en", url = `${siteUrl}${prefix}${giftPath}`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Product", "@id": `${url}#product`, name: c.name, description: c.description, image: `${siteUrl}${giftImage}`, url, category: "Digital art prints", brand: { "@type": "Brand", name: "Dewank" },
      offers: { "@type": "Offer", url, price: giftPrice.amount, priceCurrency: giftPrice.currency, availability: `https://schema.org/${open ? "InStock" : "OutOfStock"}`, seller: { "@id": organizationId } } },
    { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: locale, mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@type": "BreadcrumbList", itemListElement: [[c.home, prefix || "/"], [c.products, `${prefix}/products`], [c.name, `${prefix}${giftPath}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: new URL(path, siteUrl).toString() })) },
  ] };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <SculptedHome locale={locale}>
      <div className={s.gift}>
        <Studio locale={locale} open={open} provider={provider} notify={c.notify} pounds={pounds} seller={showSeller ? { ...c.seller, ...sellerPhone } : undefined} policies={showSeller ? { terms: `${prefix}${termsPath}`, refunds: `${prefix}${refundsPath}` } : undefined} names={pickNames} start={start.en} startShapes={shapes}>
          <section className={s.wrap}>
            <div className={s.facing}><h2>{c.joinTitle}</h2><div>{c.join.map(line => <p className={s.big} key={line}>{line}</p>)}</div></div>
            <div className={s.compare}>
              <div><bdo className={s.broken} lang="ar" dir="ltr" aria-hidden="true">{[...start.ar].join("\u200c \u200c")}</bdo><p>{c.broken}</p></div>
              <div><Word shape={shapes.naskh} title={start.ar} /><p>{c.right}</p></div>
            </div>
          </section>
        </Studio>
        <section className={`${s.wrap} ${s.facing}`}>
          <h2>{c.faqTitle}</h2>
          <div className={s.faq}>{faq.map(([q, a]) => <details key={q}><summary>{q}<Icon name="Plus" /></summary><p>{a}</p></details>)}</div>
        </section>
        {pageNames.length ? <section className={s.wrap} style={{ paddingTop: 0 }}>
          <div className={s.facing}><h2>{c.pagesTitle}</h2><p className={s.big}>{c.pagesLead}</p></div>
          <ul className={s.links} lang="en" dir="ltr">{pageNames.map(name => <li key={name.slug}><Link prefetch={false} href={namePath(name.slug)}>{name.en} <b lang="ar">{name.ar}</b></Link></li>)}</ul>
          <p style={{ marginTop: 20 }}><Link prefetch={false} href="/en/names-in-arabic">{c.all}</Link></p>
        </section> : null}
      </div>
    </SculptedHome>
  </>;
}
