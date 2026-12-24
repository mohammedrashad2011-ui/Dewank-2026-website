import Link from "next/link";
import { notFound } from "next/navigation";
import SculptedHome from "@/app/components/sculpted/home";
import { giftPath, giftPrice } from "@/app/lib/name-gift/product.mjs";
import { publicNames, shapesOf } from "@/app/lib/name-gift/public";
import { jsonLd, organizationId, siteUrl } from "@/app/lib/seo";
import { Art } from "./art";
import { copy, type Locale } from "./copy";
import s from "./name-gift.module.css";

const text = {
  en: {
    path: "/en/products", home: ["Home", "/en"], h1: "Dewank Products", lead: "Small digital products made by our studio. Pay once in US dollars and download right away.",
    name: "Arabic name gift", about: "Type a first name and see it drawn in six Arabic calligraphy styles. The download has print-ready posters, phone wallpapers, a real-size tattoo sheet and a pronunciation card.", open: "Draw a name",
    freeTitle: "Free, no sign-up", free: [["CLAUDE.md file for your business", "/en/tools/claude-md-generator"], ["English names in Arabic, with pronunciation", "/en/names-in-arabic"]],
    title: "Dewank Products: digital downloads from our studio", description: "Digital products made by Dewank, starting with your name in Arabic calligraphy, ready to print, frame or tattoo. One payment, instant download.",
  },
  ar: {
    path: "/products", home: ["الرئيسية", "/"], h1: "منتجات ديوانك", lead: "منتجات رقمية صغيرة من صنع الاستوديو. تدفع مرة واحدة بالدولار الأمريكي وتحمّلها فورًا.",
    name: "اسمك بالخط العربي", about: "اكتب اسم صديقك الأجنبي وشاهده بستة خطوط عربية. التحميل فيه ملصقات جاهزة للطباعة، وخلفيات للجوال، وورقة مقاسات حقيقية، وبطاقة بنطق الاسم وأصله.", open: "ارسم الاسم",
    freeTitle: "مجانًا وبدون تسجيل", free: [["هدايا ديوانك: أدلة وموارد لمشروعك", "/gifts"], ["ملف CLAUDE.md لمشروعك", "/tools/claude-md-generator"], ["فحص اسم مشروعك", "/tools/brand-name-check"]],
    title: "منتجات ديوانك: منتجات رقمية بتحميل فوري | ديوانك", description: "منتجات رقمية من صنع ديوانك، أولها اسمك بالخط العربي جاهزًا للطباعة والإهداء. دفعة واحدة بالدولار وتحميل فوري.",
  },
} as const;
export const shelfText = text;

export function ShelfPage({ locale }: { locale: Locale }) {
  const t = text[locale], start = publicNames.find(name => name.slug === "sarah") ?? publicNames[0], url = `${siteUrl}${t.path}`;
  if (!start) notFound();
  const href = `${locale === "ar" ? "" : "/en"}${giftPath}`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": `${url}#page`, url, name: t.h1, description: t.description, inLanguage: locale, isPartOf: { "@id": `${siteUrl}/#website` }, publisher: { "@id": organizationId }, hasPart: [{ "@id": `${siteUrl}${href}#product` }] },
    { "@type": "BreadcrumbList", itemListElement: [t.home, [t.h1, t.path]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: new URL(path, siteUrl).toString() })) },
  ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <SculptedHome locale={locale}><div className={s.gift}>
      <section className={s.wrap}>
        <div className={s.facing}><h1>{t.h1}</h1><p className={s.big}>{t.lead}</p></div>
        <div className={s.shelf}>
          <Link href={href} tabIndex={-1} aria-hidden="true"><Art shape={shapesOf(start.slug).ruqaa} theme="clay" label={start.en} /></Link>
          <div><h2>{t.name}</h2><p className={s.big}>{t.about}</p><Link className={s.cta} href={href}><span>{t.open}</span><b>{copy[locale].price ?? giftPrice.label}</b></Link></div>
        </div>
      </section>
      <section className={`${s.wrap} ${s.facing}`} style={{ paddingTop: 0 }}>
        <h2>{t.freeTitle}</h2>
        <ul className={s.links} style={{ margin: 0 }}>{t.free.map(([name, path]) => <li key={path}><Link href={path}>{name}</Link></li>)}</ul>
      </section>
    </div></SculptedHome>
  </>;
}
