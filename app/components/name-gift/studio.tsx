"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { giftPath, plain, spell, styles } from "@/app/lib/name-gift/product.mjs";
import { poundNoun } from "@/app/lib/name-gift/pound-noun";
import { themes } from "@/app/lib/name-gift/layout.mjs";
import { whatsappUrl } from "@/app/lib/whatsapp";
import type { PickName, Shapes } from "@/app/lib/name-gift/public";
import { Art, TattooSheet, Word, type Theme } from "./art";
import { copy, type Locale, type Provider } from "./copy";
import { track } from "./track";
import s from "./name-gift.module.css";

type Picked = PickName & { spelling: string };
type Style = { key: string; en: string; ar: string; noteEn: string; noteAr: string };
const styleList = styles as Style[], themeKeys = Object.keys(themes) as Theme[];
const popular = ["Sarah", "Michael", "Emma", "David", "Maria", "Daniel"];

function match(names: PickName[], text: string): Picked | null {
  const typed = plain(text), arabic = text.trim();
  for (const name of names) {
    const spelling = name.spellings.find(entry => typed && plain(entry) === typed);
    if (spelling) return { ...name, spelling };
    if (arabic && name.ar === arabic) return { ...name, spelling: name.en };
  }
  return null;
}

/** The A5 name card, as it looks in the download. */
function NameCard({ name, shape, title }: { name: Picked; shape: Shapes[string]; title: string }) {
  const parts = spell(name.ar) as { letter: string; name: string }[], cell = 120 / Math.max(parts.length, 5);
  return <svg viewBox="0 0 148 210" role="img" aria-label={title} direction="ltr">
    <rect width="148" height="210" fill="#fcf8f2" /><svg viewBox="0 0 148 78" style={{ width: 148, height: 78 }}><Art shape={shape} theme="night" w={148} h={78} centre={0.48} /></svg>
    <g fill="#171514"><text x="14" y="95" fontSize="10" fontWeight="700">{name.spelling}</text><text x="134" y="95" fontSize="5.2" textAnchor="end">Say it: {name.say}</text>
      <text x="14" y="110" fontSize="4.8" fontWeight="700">Read from the right</text>
      {parts.map((part, i) => <g key={i} textAnchor="middle"><text x={134 - (i + 0.5) * cell} y="125" fontSize={Math.min(13, cell * 0.66)} fill="#c43d12">{part.letter}</text><text x={134 - (i + 0.5) * cell} y="136" fontSize="4">{part.name.split(/ with |, /)[0]}</text></g>)}
      <text x="14" y="152" fontSize="4.8" fontWeight="700">Where it comes from</text><text x="14" y="160" fontSize="4.8">{name.origin}</text></g>
  </svg>;
}

export function Studio({ locale, open, provider, names, start, startShapes, pounds, seller, policies, notify, children }: { locale: Locale; open: boolean; provider: Provider; names: PickName[]; start: string; startShapes: Shapes; pounds?: number; seller?: { by: string; phoneLabel: string; display: string; tel: string }; policies?: { terms: string; refunds: string }; notify: { label: string; message: string }; children: ReactNode }) {
  const t = copy[locale], ar = locale === "ar";
  const first = useMemo(() => match(names, start)!, [names, start]);
  const [text, setText] = useState(first.spelling);
  const [picked, setPicked] = useState<Picked>(first);
  const [drawn, setDrawn] = useState<{ name: Picked; shapes: Shapes }>({ name: first, shapes: startShapes });
  const [failed, setFailed] = useState(false);
  const [style, setStyle] = useState("ruqaa");
  const [theme, setTheme] = useState<Theme>("sand");
  const [agreed, setAgreed] = useState(false);
  const [paying, setPaying] = useState(false);
  const [message, setMessage] = useState("");
  const cache = useRef(new Map<string, Shapes>([[first.slug, startShapes]]));
  const wanted = useRef(first.slug);

  const found = match(names, text), typed = plain(text) as string;
  const suggestions = found ? [] : typed ? names.flatMap(name => name.spellings.filter(entry => plain(entry).startsWith(typed))).slice(0, 6) : popular.filter(entry => match(names, entry));
  const unknown = !found && suggestions.length === 0;
  const ready = found !== null && drawn.name.slug === picked.slug && !failed;
  const chosen = styleList.find(entry => entry.key === style)!, shape = drawn.shapes[style], shown = drawn.name.spelling;
  const says = t.is(picked.ar, picked.say), styleName = ar ? chosen.ar : chosen.en, artTitle = t.artTitle(shown, styleName);
  const egp = pounds ? t.pounds(pounds).replace("جنيهات مصرية", poundNoun(pounds)) : null;

  async function pick(value: string) {
    setText(value); setMessage("");
    const next = match(names, value);
    if (!next) return;
    setPicked(next); setFailed(false); wanted.current = next.slug;
    let shapes = cache.current.get(next.slug);
    if (!shapes) {
      try {
        const response = await fetch(`/name-outlines/${next.slug}`);
        if (!response.ok) throw new Error();
        shapes = await response.json() as Shapes;
        cache.current.set(next.slug, shapes);
        track("product_name_view", { language: locale });
      } catch { if (wanted.current === next.slug) setFailed(true); return; }
    }
    if (wanted.current === next.slug) setDrawn({ name: next, shapes });
  }

  // A name page, or the payment page's cancel button, brings the visitor here with a name and a style in the address.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search), name = params.get("name"), wantedStyle = params.get("style");
    const timer = window.setTimeout(() => {
      if (name && match(names, name)) void pick(name);
      if (wantedStyle && styleList.some(entry => entry.key === wantedStyle)) setStyle(wantedStyle);
      if (params.has("cancelled")) {
        setMessage(t.cancelled); track("product_checkout_cancel", { language: locale });
        // PayPal adds its order number to the address. It is not needed any more.
        window.history.replaceState(null, "", `${window.location.pathname}${window.location.hash}`);
      }
    });
    return () => window.clearTimeout(timer);
    // Runs once: the address is only read when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function pay(event: FormEvent) {
    event.preventDefault();
    if (!ready) return setMessage(t.pickFirst);
    if (!agreed) return setMessage(t.agreeFirst);
    setPaying(true); setMessage("");
    try {
      const response = await fetch("/api/name-gift/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: picked.slug, spelling: picked.spelling, style, agreed, locale }) });
      const answer = await response.json() as { url?: string; error?: string };
      if (!response.ok || !answer.url) {
        setPaying(false);
        return setMessage(t.errors[answer.error as keyof typeof t.errors] ?? t.errors.other);
      }
      track("product_checkout_start", { product_id: "arabic-name-gift", product_style: style, value: 15, currency: "USD", language: locale });
      window.location.assign(answer.url);
    } catch { setPaying(false); setMessage(t.errors.other); }
  }
  // The browser's back button can restore the page as it was while the payment page was opening.
  useEffect(() => {
    const restore = () => setPaying(false);
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  const piece = (key: keyof typeof t.items, picture: ReactNode) => <figure className={s[key]}><div>{picture}</div><figcaption><h3>{t.items[key][0]}</h3><p>{t.items[key][1]}</p></figcaption></figure>;

  return <>
    <section className={s.hero} id="name">
      <div className={s.head}>
        <h1>{t.h1}</h1>
        <p className={s.lead}>{t.lead}</p>
        <label className={s.field}><span>{t.field}</span><input dir="auto" value={text} placeholder={t.placeholder} maxLength={30} autoComplete="off" autoCapitalize="words" spellCheck={false} onChange={event => void pick(event.target.value)} onFocus={event => event.target.select()} /></label>
        <div className={s.status} role="status">
          {failed ? <p>{t.failed}</p> : unknown ? <p>{t.unknown} <a href={`mailto:hello@dewank.com?subject=${encodeURIComponent(t.askSubject)}&body=${encodeURIComponent(t.askBody(text.trim()))}`}>{t.ask}</a></p>
            : found ? <p>{says.before}<b lang="ar" dir="rtl">{says.ar}</b>{says.after}</p> : <p>{typed ? t.similar : t.popular}</p>}
        </div>
        {suggestions.length ? <div className={s.names}>{suggestions.map(entry => <button type="button" lang="en" key={entry} onClick={() => void pick(entry)}>{entry}</button>)}</div> : null}
      </div>
      <div className={s.art} data-stale={!ready || undefined}><Art shape={shape} theme={theme} label={shown} title={artTitle} /></div>
      <fieldset className={s.styles}>
        <legend>{t.style}</legend>
        {styleList.map(entry => <label key={entry.key} title={ar ? entry.noteAr : entry.noteEn}><input type="radio" name="style" value={entry.key} checked={style === entry.key} onChange={() => setStyle(entry.key)} /><Word shape={drawn.shapes[entry.key]} /><span>{ar ? entry.ar : entry.en}</span></label>)}
      </fieldset>
      <div className={s.buy}>
        <fieldset className={s.colours}><legend>{t.colour}</legend>
          {themeKeys.map(key => <label key={key}><input type="radio" name="colour" value={key} checked={theme === key} onChange={() => setTheme(key)} /><i style={{ background: `linear-gradient(135deg, ${themes[key].background} 50%, ${themes[key].disc} 50%)` }} /><span>{t.colours[key]}</span></label>)}
        </fieldset>
        <a className={s.cta} href="#order"><span>{t.get}</span><b>{t.price}</b></a>
        <p>{egp ? <><b>{egp}</b><br /></> : null}{t.once}</p>
      </div>
    </section>

    <section className={s.inside} aria-labelledby="inside-title">
      <header><h2 id="inside-title">{t.insideTitle}</h2><p>{t.insideLead}</p></header>
      <div className={s.wall}>
        {piece("poster", <Art shape={shape} theme={theme} label={shown} title={`${t.items.poster[0]}: ${artTitle}`} />)}
        {piece("phone", <Art shape={shape} theme={theme} w={1290} h={2796} centre={0.56} title={`${t.items.phone[0]}: ${artTitle}`} />)}
        {piece("tattoo", <TattooSheet shape={shape} name={shown} title={`${t.items.tattoo[0]}: ${artTitle}`} />)}
        {piece("card", <NameCard name={drawn.name} shape={shape} title={`${t.items.card[0]}: ${shown}`} />)}
        {piece("word", styleList.map(entry => <Word key={entry.key} shape={drawn.shapes[entry.key]} title={t.artTitle(shown, ar ? entry.ar : entry.en)} />))}
      </div>
    </section>

    {children}

    <section className={s.order} id="order" aria-labelledby="order-title">
      <form onSubmit={pay}>
        <div className={s.thumb}><Art shape={shape} theme={theme} label={shown} /></div>
        <div className={s.slip}>
          <h2 id="order-title">{t.orderTitle}</h2>
          <dl>
            <div><dt>{t.orderName}</dt><dd><bdi>{ready ? picked.spelling : "…"}</bdi> <span lang="ar" dir="rtl">{ready ? picked.ar : ""}</span> <a href="#name">{t.change}</a></dd></div>
            <div><dt>{t.orderStyle}</dt><dd>{styleName}</dd></div>
            <div><dt>{t.orderFiles}</dt><dd>{t.orderFilesValue}</dd></div>
            <div className={s.total}><dt>{t.total}</dt><dd>{t.price}{egp ? <small>{egp}</small> : null}</dd></div>
          </dl>
          {open ? <><label className={s.agree}><input type="checkbox" checked={agreed} onChange={event => { setAgreed(event.target.checked); setMessage(""); }} /><span>{t.agree}</span></label>
          <button className={s.pay} type="submit" disabled={paying}>{paying ? t.paying : t.pay[provider]}</button>
          <p className={s.message} role="alert">{message}</p>
          <p className={s.after}>{t.after[provider]}</p></> : <><p className={s.soon}>{t.soon}</p>
          <a className={s.notify} href={whatsappUrl(notify.message.replace("{name}", shown).replace("{style}", styleName))} target="_blank" rel="noopener noreferrer" onClick={() => track("product_notify_click", { language: locale, style })}>{notify.label}</a></>}
          {policies ? <p className={s.rules}><a href={policies.terms}>{t.terms}</a><a href={policies.refunds}>{t.refunds}</a></p> : null}
          {seller ? <p className={s.seller}>{seller.by}<br />{seller.phoneLabel}: <a href={`tel:${seller.tel}`}><bdi dir="ltr">{seller.display}</bdi></a></p> : null}
        </div>
      </form>
    </section>
  </>;
}

export const giftHref = (locale: Locale) => `${locale === "ar" ? "" : "/en"}${giftPath}`;
