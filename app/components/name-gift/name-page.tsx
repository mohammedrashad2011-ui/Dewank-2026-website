import Link from "next/link";
import SculptedHome from "@/app/components/sculpted/home";
import { anatomy, hasPlainMeaning, letterNotes, meaningEnding, needsLastDots, spell, styles } from "@/app/lib/name-gift/catalog.mjs";
import { giftPath, giftPrice } from "@/app/lib/name-gift/product.mjs";
import { namePath, pageNames, shapesOf, type GiftName } from "@/app/lib/name-gift/public";
import { jsonLd, organizationId, siteUrl } from "@/app/lib/seo";
import { Word } from "./art";
import { CopyName } from "./copy-name";
import s from "./name-gift.module.css";

const list = (items: string[]) => items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
const count = (n: number, word: string) => `${["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] ?? n} ${word}${n === 1 ? "" : "s"}`;
const Ar = ({ children }: { children: string }) => <span lang="ar" dir="rtl">{children}</span>;

export const pictureOf = (slug: string) => `/names/${slug}-in-arabic.png`;
export const nameTitle = (name: GiftName) => `${name.en} in Arabic (${name.ar}): how to write and say it`;
export const nameDescription = (name: GiftName) => `${name.en} in Arabic is ${name.ar}, pronounced ${name.say}. See it letter by letter and in six calligraphy styles, and check it before a tattoo.`;

export function NamePage({ name }: { name: GiftName }) {
  const shapes = shapesOf(name.slug), letters = spell(name.ar) as { letter: string; name: string; sound: string }[], { groups, dots } = anatomy(name.ar);
  const url = `${siteUrl}${namePath(name.slug)}`, others = pageNames.filter(entry => entry.slug !== name.slug);
  const at = pageNames.findIndex(entry => entry.slug === name.slug), related = [...others.slice(at), ...others.slice(0, at)].slice(0, 8);
  const missing = letterNotes(name) as string[], otherForm = name.classic && name.classic !== name.ar ? name.classic : null;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${url}#page`, url, name: nameTitle(name), description: nameDescription(name), inLanguage: "en", isPartOf: { "@id": `${siteUrl}/#website` }, publisher: { "@id": organizationId },
      primaryImageOfPage: { "@type": "ImageObject", contentUrl: `${siteUrl}${pictureOf(name.slug)}`, width: 1200, height: 900, caption: `${name.en} in Arabic: ${name.ar}`, creditText: "Dewank", creator: { "@id": organizationId } } },
    { "@type": "BreadcrumbList", itemListElement: [["Home", "/en"], ["Names in Arabic", "/en/names-in-arabic"], [name.en, namePath(name.slug)]].map(([title, path], i) => ({ "@type": "ListItem", position: i + 1, name: title, item: `${siteUrl}${path}` })) },
  ] };
  const gift = `/en${giftPath}?name=${encodeURIComponent(name.en)}`, seeIt = `See ${name.en} on a poster`;

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <SculptedHome locale="en"><div className={s.gift}>
      <section className={`${s.wrap} ${s.nameHero}`}>
        <div>
          <nav className={s.crumb} aria-label="Breadcrumb"><Link href="/en/names-in-arabic">Names in Arabic</Link></nav>
          <h1>{name.en} in Arabic</h1>
          <div className={s.written}><strong lang="ar" dir="rtl">{name.ar}</strong><CopyName arabic={name.ar} href={gift} offer={seeIt} /></div>
          <p className={s.big}>{name.en} in Arabic is written <Ar>{name.ar}</Ar> and pronounced {name.say}. It has {count(letters.length, "letter")}, read from right to left: {list(letters.map(entry => entry.name.split(",")[0]))}.{name.aliases?.length ? ` ${list(name.aliases)} ${name.aliases.length > 1 ? "are" : "is"} written the same way.` : ""}</p>
        </div>
        {/* A plain image with a clear file name, so image search can show it. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pictureOf(name.slug)} width={1200} height={900} fetchPriority="high" alt={`${name.en} in Arabic calligraphy: ${name.ar}, Ruqaa style`} />
      </section>

      <section className={`${s.wrap} ${s.facing}`} style={{ paddingTop: 0 }}>
        <h2>{name.en}, letter by letter</h2>
        <table className={s.letters} aria-label={`The letters of ${name.en} in Arabic, from right to left`}>
          <thead><tr><th scope="col">Letter</th><th scope="col">Its name</th><th scope="col">Its sound</th></tr></thead>
          <tbody>{letters.map((entry, i) => <tr key={i}><td lang="ar">{entry.letter}</td><td>{entry.name}</td><td>{entry.sound}</td></tr>)}</tbody></table>
      </section>

      <section className={s.wrap} style={{ paddingTop: 0 }}>
        <div className={s.facing}><h2>{name.en} in six calligraphy styles</h2><p className={s.big}>The same word, drawn six ways. Each style has its own mood, and all of them read as <Ar>{name.ar}</Ar>.</p></div>
        <ul className={s.six}>{(styles as { key: string; en: string; noteEn: string }[]).map(style => <li key={style.key}><Link prefetch={false} href={{ pathname: `/en${giftPath}`, query: { name: name.en, style: style.key } }}><Word shape={shapes[style.key]} title={`${name.en} in Arabic, ${style.en} style`} /><p><b>{style.en}</b><small>{style.noteEn}</small></p></Link></li>)}</ul>
      </section>

      <section className={s.band}><div className={s.wrap}>
        <div><h2>Get {name.en} ready to print, wear or tattoo</h2><p>Posters, phone wallpapers, a real-size tattoo sheet and a name card. Pick a style and color, and see it before you pay.</p></div>
        <Link className={s.cta} href={gift}><span>{seeIt}</span><b>{giftPrice.label}</b></Link>
      </div></section>

      <section className={`${s.wrap} ${s.facing}`}>
        <h2>Where the name comes from</h2>
        <div>
          <p className={s.big}>{hasPlainMeaning(name) ? `Origin: ${name.origin}. Meaning: ${meaningEnding(name)}` : `Origin: ${name.origin}. ${name.meaning}.`}</p>
          {name.classic === name.ar && !name.note ? <p className={s.big}><Ar>{name.ar}</Ar> is also the traditional Arabic form of the name, so Arabic readers recognize it at once.</p> : null}
          {otherForm ? <p className={s.big}>Arabic also has an older, traditional form: <Ar>{otherForm}</Ar>{name.classicSay ? `, pronounced ${name.classicSay}` : ""}. Arabic readers know it from history and scripture. For a person called {name.en} today, <Ar>{name.ar}</Ar> is the usual spelling, because it follows the sound.</p> : null}
          {name.note ? <p className={s.big}>{name.note.split(/([\u0600-\u06ff]+)/).map((part, i) => i % 2 ? <Ar key={i}>{part}</Ar> : part)}</p> : null}
          {missing.includes("v") ? <p className={s.big}>Arabic has no letter for V, so it is written with faa, the letter F. Readers know to say it as a V in foreign names.</p> : null}
          {missing.includes("p") ? <p className={s.big}>Arabic has no letter for P, so it is written with baa, the letter B.</p> : null}
        </div>
      </section>

      <section className={`${s.wrap} ${s.facing}`} style={{ paddingTop: 0 }}>
        <h2>Check this before a tattoo or an engraving</h2>
        <ul className={s.checks}>
          <li>The word starts on the right, with <Ar>{letters[0].letter}</Ar> ({letters[0].name}). If that letter is on the left, the stencil is mirrored.</li>
          <li>{groups.length === 1 ? <>All the letters join in one piece: <Ar>{name.ar}</Ar>. There should be no gap inside the word.</> : <>The letters join in {count(groups.length, "part")}: {(groups as string[]).map((group, i) => <span key={i}>{i ? ", " : ""}<Ar>{group}</Ar></span>)}. A small gap between the parts is correct. A gap anywhere else is a mistake.</>}</li>
          <li>{dots ? `Count the dots. This name has ${count(dots, "dot")}, and a missing dot changes the letter. In quick styles such as Ruqaa, two dots can be drawn as one short dash.` : "This name has no dots at all. If you see one, something was added."}{name.ar.endsWith("ي") && !needsLastDots(name) ? " Some styles leave the two dots off the last letter, yaa, and that is correct too." : ""}</li>
          <li>Give the artist a finished drawing, not typed text. Many programs break Arabic letters apart or print them backwards.</li>
        </ul>
      </section>

      {related.length ? <section className={s.wrap} style={{ paddingTop: 0 }}>
        <h2>More names in Arabic</h2>
        <ul className={s.links}>{related.map(entry => <li key={entry.slug}><Link prefetch={false} href={namePath(entry.slug)}>{entry.en} <b lang="ar">{entry.ar}</b></Link></li>)}<li><Link href="/en/names-in-arabic">See the full list</Link></li></ul>
      </section> : null}
    </div></SculptedHome>
  </>;
}
