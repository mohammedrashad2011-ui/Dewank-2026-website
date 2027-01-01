import Link from "next/link";
import { notFound } from "next/navigation";
import SculptedHome from "@/app/components/sculpted/home";
import s from "@/app/components/name-gift/name-gift.module.css";
import { giftPath, giftPrice } from "@/app/lib/name-gift/product.mjs";
import { namePath, pageNames, publicNames } from "@/app/lib/name-gift/public";
import { jsonLd, organizationId, siteUrl } from "@/app/lib/seo";
import { enMetadata } from "../_en/metadata";

const path = "/en/names-in-arabic";
const title = "English names in Arabic: how each one is written";
const description = "First names written in Arabic, with pronunciation. Find yours, see it letter by letter, and check it before a tattoo, an engraving or a gift.";
export const metadata = enMetadata(title, description, path);

export default function Page() {
  if (!publicNames.length) notFound();
  const withPage = new Set(pageNames.map(name => name.slug)), names = [...publicNames].sort((a, b) => a.en.localeCompare(b.en));
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": `${siteUrl}${path}#page`, url: `${siteUrl}${path}`, name: title, description, inLanguage: "en", isPartOf: { "@id": `${siteUrl}/#website` }, publisher: { "@id": organizationId }, hasPart: pageNames.map(name => ({ "@type": "WebPage", name: `${name.en} in Arabic`, url: `${siteUrl}${namePath(name.slug)}` })) },
    { "@type": "BreadcrumbList", itemListElement: [["Home", "/en"], ["Names in Arabic", path]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${item}` })) },
  ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <SculptedHome locale="en"><div className={s.gift}>
      <section className={s.wrap}>
        <div className={s.facing}><h1>English names in Arabic</h1><div><p className={s.big}>Foreign names are written in Arabic by sound, not by meaning. A native Arabic speaker has checked every spelling here.</p><p className={s.big}>Open a name to see its letters, how to say it and where it comes from.</p></div></div>
        <ul className={s.list}>{names.map(name => <li key={name.slug}>{withPage.has(name.slug) ? <Link prefetch={false} href={namePath(name.slug)}>{name.en} <b lang="ar" dir="rtl">{name.ar}</b></Link> : <span>{name.en} <b lang="ar" dir="rtl">{name.ar}</b></span>}</li>)}</ul>
      </section>
      <section className={s.band}><div className={s.wrap}>
        <div><h2>See any of these names as calligraphy</h2><p>Six styles, three colors, drawn on screen for free. The files are there if you want to print it.</p></div>
        <Link className={s.cta} href={`/en${giftPath}`}><span>Draw a name</span><b>{giftPrice.label}</b></Link>
      </div></section>
      <section className={`${s.wrap} ${s.facing}`}>
        <h2>How names are written in Arabic</h2>
        <div>
          <p className={s.big}>Arabic has 28 letters and runs from right to left. Short vowels are usually left out in everyday writing, so David is written with the letters d, y, f and d, and readers fill in the rest.</p>
          <p className={s.big}>Some sounds have no letter of their own. V is written with the letter for F, and P with the letter for B. Names such as Adam, David and Joseph also have traditional Arabic forms, and for some of them the traditional form is the only one people use.</p>
          <p className={s.big}>Two people can spell the same foreign name slightly differently, and both can be right. We use the spelling most Arabic readers expect.</p>
        </div>
      </section>
    </div></SculptedHome>
  </>;
}
