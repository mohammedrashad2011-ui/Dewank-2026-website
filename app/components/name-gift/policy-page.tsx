import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import SculptedHome from "@/app/components/sculpted/home";
import { refundsPath, sellerAddress, sellerPhone, showSeller, termsPath } from "@/app/lib/name-gift/seller";
import type { Locale } from "./copy";
import s from "./name-gift.module.css";

type Page = { h1: string; lead: string; updated: string; parts: [string, ...ReactNode[]][] };
const mail = <a href="mailto:hello@dewank.com">hello@dewank.com</a>;
const phone = <a href="https://wa.me/97339066649" target="_blank" rel="noopener noreferrer"><bdi dir="ltr">+973 3906 6649</bdi></a>;
const call = <a href={`tel:${sellerPhone.tel}`}><bdi dir="ltr">{sellerPhone.display}</bdi></a>;

const text: Record<Locale, { shelf: string; terms: Page; refunds: Page }> = {
  en: {
    shelf: "Dewank Products",
    terms: {
      h1: "Terms for digital products", updated: "Last updated: 28 December 2026",
      lead: "These terms cover the digital products sold under Dewank Products. They do not cover the studio’s services.",
      parts: [
        ["Who you buy from", "Dewank, the studio that makes these products and sells them on dewank.com.", <>Address: {sellerAddress.en || "[short address], Egypt"}</>, <>Email: {mail}</>, <>Phone: {call}</>, <>WhatsApp: {phone}</>],
        ["What you buy", "Digital files that you download yourself. Nothing is shipped. Each product page lists what is in the download, and with the Arabic name gift you see the name in all six styles before you buy."],
        ["Price and payment", "The price is in US dollars, with the approximate amount in Egyptian pounds at the current rate next to it. You pay once. There is no subscription.", "You pay on a secure page run by a payment company, and we never see your card details. If your card is charged in another currency, you see the final amount before you pay. Your bank may add a fee of its own."],
        ["Getting the files", "The download button appears as soon as the payment is confirmed. We also send the link to the email you pay with. The link works for 30 days, so keep a copy of the files on your own device."],
        ["Using the files", "Print them, wear them and give them as gifts as often as you like, for yourself and the person named. Please do not resell or share the files themselves."],
        ["Check the name first", "Names are written by sound, and a native Arabic speaker has read every name we sell. Please check that you picked the right one before you pay.", "We answer for the file. Printing, engraving and tattooing are the work of whoever does them, so ask for a small test first."],
        ["Refunds and exchanges", <>The rules are on the <Link href={`/en${refundsPath}`}>refunds and exchanges</Link> page.</>],
        ["Your privacy", <>We use your email to send the download link and to answer you about your order. Read more in the <Link href="/en/privacy">privacy notice</Link>.</>],
        ["Changes and your rights", "The terms on this page on the day you buy apply to your order. They do not take away any right the law gives you."],
      ],
    },
    refunds: {
      h1: "Refunds and exchanges", updated: "Last updated: 26 December 2026",
      lead: "In short: you can cancel until you download the files. After that we refund only when the mistake is ours.",
      parts: [
        ["Before you download", "Write to us and we refund the full amount. If you picked the wrong name or style, we refund the order and you place a new one."],
        ["After you download", "The files are yours the moment you download them, and they cannot be handed back. So we do not refund or exchange them for a change of mind, or for another name or style."],
        ["When the mistake is ours", "A wrong letter, a missing file or a file that does not open: we fix it free or give your money back, even after the download."],
        ["How to ask", <>Write to {mail} from the email you paid with, and include the order number. You will find it on the download page. If something is wrong with a file, attach a picture of it.</>],
        ["How the money comes back", "It goes back the same way you paid. Your bank or the payment company decides how long it takes to show in your account. If you paid in another currency, the exchange rate can change the amount slightly."],
        ["The other terms", <>Everything else is in the <Link href={`/en${termsPath}`}>terms for digital products</Link>.</>],
      ],
    },
  },
  ar: {
    shelf: "منتجات ديوانك",
    terms: {
      h1: "شروط شراء المنتجات الرقمية", updated: "آخر تحديث: 28 ديسمبر 2026",
      lead: "هذه الشروط تخص المنتجات الرقمية التي تُباع في «منتجات ديوانك» فقط، ولا تشمل خدمات الاستوديو.",
      parts: [
        ["ممن تشتري", "من ديوانك، الاستوديو الذي يصنع هذه المنتجات ويبيعها على dewank.com.", <>العنوان: {sellerAddress.ar || "[العنوان المختصر]، مصر"}</>, <>البريد: {mail}</>, <>الهاتف: {call}</>, <>واتساب: {phone}</>],
        ["ماذا تشتري", "ملفات رقمية تحمّلها بنفسك، ولا نرسل شيئًا بالشحن. صفحة كل منتج تذكر ما في التحميل، وفي «اسمك بالخط العربي» ترى الاسم بالخطوط الستة قبل أن تشتري."],
        ["السعر والدفع", "السعر بالدولار الأمريكي، ومعه ما يعادله تقريبًا بالجنيه المصري حسب سعر اليوم. تدفع مرة واحدة ومن غير اشتراك.", "تدفع في صفحة آمنة تديرها شركة دفع، ولا تصلنا بيانات بطاقتك أبدًا. وإن كان الخصم بعملة أخرى، يظهر لك المبلغ النهائي قبل الدفع. وقد يضيف بنكك رسومًا من عنده."],
        ["استلام الملفات", "يظهر زر التحميل فور تأكيد الدفع، ونرسل الرابط أيضًا إلى البريد الذي تدفع به. الرابط يعمل 30 يومًا، فاحتفظ بنسخة من الملفات على جهازك."],
        ["استخدام الملفات", "اطبعها والبسها وأهدها كما تشاء، لك ولصاحب الاسم. ونرجو عدم إعادة بيع الملفات نفسها أو نشرها."],
        ["راجع الاسم أولًا", "نكتب الأسماء كما تُنطق، وكل اسم نبيعه قرأه متحدث بالعربية. تأكد أنك اخترت الاسم الصحيح قبل الدفع.", "الملف مسؤوليتنا. أما الطباعة والحفر فمسؤولية من ينفذهما، فاطلب منه تجربة صغيرة أولًا."],
        ["الاستبدال والاسترجاع", <>التفاصيل في صفحة <Link href={refundsPath}>الاستبدال والاسترجاع</Link>.</>],
        ["خصوصيتك", <>نستخدم بريدك لإرسال رابط التحميل والرد عليك بشأن طلبك. والتفاصيل في <Link href="/privacy">سياسة الخصوصية</Link>.</>],
        ["تغيير الشروط وحقوقك", "تسري على طلبك الشروط المنشورة هنا يوم الشراء. ولا تنتقص من أي حق يعطيه لك القانون."],
      ],
    },
    refunds: {
      h1: "الاستبدال والاسترجاع", updated: "آخر تحديث: 26 ديسمبر 2026",
      lead: "باختصار: يمكنك الإلغاء ما دمت لم تحمّل الملفات. وبعد التحميل نعيد المبلغ في حالة واحدة: أن يكون الخطأ منا.",
      parts: [
        ["قبل التحميل", "اكتب إلينا ونعيد لك المبلغ كاملًا. وإن اخترت اسمًا أو خطًا غير الذي تريده، نعيد المبلغ وتطلب من جديد."],
        ["بعد التحميل", "تصبح الملفات لديك لحظة تحميلها، ولا يمكن إرجاعها. لذلك لا نستبدلها ولا نعيد المبلغ لتغيير الرأي، أو لاختيار اسم أو خط آخر."],
        ["إذا كان الخطأ منا", "حرف خاطئ، أو ملف ناقص، أو ملف لا يفتح: نصلحه مجانًا أو نعيد المبلغ، حتى بعد التحميل."],
        ["كيف تطلب", <>اكتب إلى {mail} من البريد الذي دفعت به، واذكر رقم الطلب. تجده في صفحة التحميل. وإن كانت المشكلة في ملف، فأرفق صورة لها.</>],
        ["كيف يعود المبلغ", "يعود بالطريقة نفسها التي دفعت بها. وبنكك أو شركة الدفع يحددان متى يظهر في حسابك. وإن دفعت بعملة أخرى، فقد يختلف المبلغ قليلًا بسبب سعر التحويل."],
        ["بقية الشروط", <>تجدها في <Link href={termsPath}>شروط شراء المنتجات الرقمية</Link>.</>],
      ],
    },
  },
};

export function PolicyPage({ locale, page }: { locale: Locale; page: "terms" | "refunds" }) {
  if (!showSeller) notFound();
  const t = text[locale], { h1, lead, updated, parts } = t[page];
  return <SculptedHome locale={locale}><div className={s.gift}>
    <section className={`${s.wrap} ${s.policy}`}>
      <nav className={s.crumb} aria-label={locale === "ar" ? "مسار الصفحة" : "Breadcrumb"}><Link href={locale === "ar" ? "/products" : "/en/products"}>{t.shelf}</Link></nav>
      <h1>{h1}</h1>
      <p className={s.big}>{lead}</p>
      <p><small>{updated}</small></p>
      {parts.map(([title, ...lines]) => <div key={title}><h2>{title}</h2><div>{lines.map((line, i) => <p key={i}>{line}</p>)}</div></div>)}
    </section>
  </div></SculptedHome>;
}
