"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from "react";
import { whatsappUrl } from "@/app/lib/whatsapp";
import { SmallWebsiteWhatsApp } from "./localized-small-website";
import { withSample } from "./site-order";
import { pageOrder, previewCopy, sectorOrder, type Locale, type PageKey, type SectorKey } from "./site-preview-data";

// The live sample site of the small business website offer. The visitor types a business name in the address bar and picks
// a business type in the browser tabs. The desktop window and the phone show the same component, which lays itself out by
// the width of its frame (container queries), as the delivered site would.

// picked: the visitor chose a business type. moved: the sample has changed page, so page changes animate from then on.
type PreviewState = { name: string; sector: SectorKey; page: PageKey; picked: boolean; moved: boolean };

const initialState: PreviewState = { name: "", sector: "cafe", page: "home", picked: false, moved: false };
let state = initialState;
const listeners = new Set<() => void>();

function update(patch: Partial<PreviewState>) {
  state = { ...state, ...patch };
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
}

const usePreview = () => useSyncExternalStore(subscribe, () => state, () => initialState);
const tidy = (name: string) => name.trim().replace(/\s+/g, " ");

// The length that sets the size of the big name: a long name of several words is set on two lines, so it stays large.
function lineLength(name: string) {
  const longestWord = Math.max(...name.split(" ").map((word) => word.length));
  return Math.max(name.length > 13 ? Math.ceil(name.length * 0.6) : name.length, longestWord, 6);
}

function SampleSite({ locale, live }: { locale: Locale; live: boolean }) {
  const { name, sector, page } = usePreview();
  const copy = previewCopy[locale];
  const sample = copy.samples[sector];
  const shown = tidy(name) || sample.name;
  const go = (next: PageKey) => () => update({ page: next, moved: true });
  const image = `/offers/website/${sector}`;

  return (
    <div className="sws-site" data-sector={sector} data-page={page} data-nosnippet="" data-clarity-mask="true" style={{ "--len": lineLength(shown) } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative photo with its own two sizes */}
      <img key={sector} className="sws-photo" src={`${image}-800.webp`} srcSet={`${image}-800.webp 800w, ${image}-1440.webp 1440w`} sizes={live ? "(max-width: 920px) 92vw, 980px" : "480px"} width={1440} height={956} alt="" decoding="async" loading={live ? "eager" : "lazy"} />
      <div className="sws-site-head">
        <b className="sws-brand" dir="auto">{shown}</b>
        <div className="sws-nav">
          {pageOrder.slice(0, 4).map((key) => <button key={key} type="button" aria-pressed={page === key} onClick={go(key)}>{sample.nav[key]}</button>)}
        </div>
        <button type="button" className="sws-nav-cta" aria-pressed={page === "contact"} onClick={go("contact")}>{sample.nav.contact}</button>
        <i className="sws-menu" aria-hidden="true" />
      </div>
      <div className="sws-page" key={`${sector}-${page}`}>
        {page === "home" ? (
          <>
            <p className="sws-wordmark" dir="auto">{shown}</p>
            <p className="sws-headline">{sample.headline}</p>
            <p className="sws-text">{sample.text}</p>
            <div className="sws-actions">
              <button type="button" onClick={go(sample.actionPage)}>{sample.action}</button>
              <button type="button" onClick={go(sample.secondPage)}>{sample.second}</button>
            </div>
          </>
        ) : null}
        {page === "list" || page === "extra" ? (
          <>
            <p className="sws-title">{sample.nav[page]}</p>
            <ul className="sws-rows">{sample[page].map(([head, text]) => <li key={head}><b>{head}</b><span>{text}</span></li>)}</ul>
          </>
        ) : null}
        {page === "about" ? (
          <>
            <p className="sws-title">{sample.about}</p>
            <p className="sws-text">{sample.aboutMore}</p>
          </>
        ) : null}
        {page === "contact" ? (
          <>
            <p className="sws-title">{sample.contact}</p>
            <div className="sws-form" aria-hidden="true">
              {sample.fields.map((field) => <span key={field}>{field}</span>)}
              <b>{copy.send}</b>
              <i>{copy.whatsapp}</i>
            </div>
            <p className="sws-hours">{sample.hours}</p>
          </>
        ) : null}
      </div>
      <span className="sws-load" key={`load-${sector}-${page}`} aria-hidden="true" />
    </div>
  );
}

// The Arabic order link builds its own message with the visitor's price. The English page passes its link in orderHref.
export function SitePreview({ locale, orderHref }: { locale: "ar"; orderHref?: undefined } | { locale: "en"; orderHref: string }) {
  const { name, sector, page, moved } = usePreview();
  const copy = previewCopy[locale];
  const sample = copy.samples[sector];
  const tabs = useRef<HTMLDivElement>(null);
  const typed = tidy(name);
  const label = typed ? copy.ctaNamed(typed) : copy.cta;
  const button = "button primary offer-consultation-cta";

  function pick(key: SectorKey) {
    update({ sector: key, page: "home", picked: true, moved: true });
  }

  // Arrow keys follow the reading direction: in Arabic the next tab is on the left.
  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const forward = locale === "ar" ? "ArrowLeft" : "ArrowRight";
    const back = locale === "ar" ? "ArrowRight" : "ArrowLeft";
    const now = sectorOrder.indexOf(sector);
    const last = sectorOrder.length - 1;
    const next = event.key === forward ? (now === last ? 0 : now + 1)
      : event.key === back ? (now === 0 ? last : now - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : -1;
    if (next < 0) return;
    event.preventDefault();
    pick(sectorOrder[next]);
    tabs.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }

  return (
    <div id="sws-studio" className="sws-studio" data-moved={moved ? "" : undefined}>
      <div className="sws-stage">
        <div className="sws-browser">
          <div ref={tabs} className="sws-tabs" role="tablist" aria-label={copy.sectorsLabel} onKeyDown={onTabKey}>
            {sectorOrder.map((key) => (
              <button key={key} type="button" role="tab" id={`sws-tab-${key}`} aria-controls="sws-view" aria-selected={sector === key} tabIndex={sector === key ? 0 : -1} data-sector={key} onClick={() => pick(key)}>
                <i aria-hidden="true" />{copy.samples[key].tab}
              </button>
            ))}
          </div>
          <div className="sws-bar">
            <label htmlFor="sws-name">{copy.nameLabel}</label>
            <input id="sws-name" type="text" dir={name ? "auto" : undefined} value={name} maxLength={26} placeholder={copy.namePlaceholder} autoComplete="off" data-clarity-mask="true" enterKeyHint="done" spellCheck={false}
              onChange={(event) => update({ name: event.target.value })}
              onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} />
          </div>
          <div id="sws-view" className="sws-view" role="tabpanel" aria-labelledby={`sws-tab-${sector}`}><SampleSite locale={locale} live /></div>
        </div>
        <div className="sws-phone" aria-hidden="true" inert><div className="sws-view"><SampleSite locale={locale} live={false} /></div></div>
      </div>

      <ol className="sws-steps" aria-label={copy.pagesLabel}>
        {pageOrder.map((key) => (
          <li key={key} data-active={page === key ? "" : undefined}>
            <button type="button" aria-pressed={page === key} aria-controls="sws-view" onClick={() => update({ page: key, moved: true })}>{sample.nav[key]}</button>
            <p>{copy.plan[key]}</p>
          </li>
        ))}
      </ol>

      <div className="sws-close">
        <p>{copy.note}</p>
        <div className="sws-order" data-clarity-mask={typed ? "true" : undefined}>
          {locale === "ar"
            ? <SmallWebsiteWhatsApp id="order-stage" className={button} label={label} />
            : <a id="order-stage" className={button} href={orderHref} target="_blank" rel="noopener noreferrer">{label} <span>→</span></a>}
        </div>
      </div>
    </div>
  );
}

// Adds the typed name and the chosen sample to the WhatsApp message of any order button on the page. The link in the page
// keeps the plain message, and the address changes only after every other click listener has run, so the name reaches
// WhatsApp and not the analytics that record clicked links.
export function OrderMessageSync({ locale }: { locale: Locale }) {
  const { name, sector, picked } = usePreview();
  const typed = tidy(name);
  const sample = picked ? previewCopy[locale].samples[sector].tab : null;

  useEffect(() => {
    if (!typed && !sample) return;
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("main a[href^='https://wa.me/']") : null;
      const plain = link?.getAttribute("href");
      if (!link || !plain) return;
      const message = new URL(plain).searchParams.get("text") ?? "";
      const personal = withSample(locale, message, typed, sample);
      if (personal === message) return;
      link.setAttribute("href", whatsappUrl(personal));
      window.setTimeout(() => link.setAttribute("href", plain), 0);
    }
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [locale, typed, sample]);

  return null;
}
