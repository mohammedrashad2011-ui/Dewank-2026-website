"use client";

import { useLayoutEffect, useMemo, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { useMessageOnClick } from "../use-message-on-click";
import { withSample } from "../small-business-website/site-order";
import { MiniIdentityWhatsApp } from "./localized-mini-identity";
import { moodOrder, palettes, sectorOrder, studioCopy, type Locale, type MoodKey, type SectorKey } from "./identity-studio-data";

// The live preview of the visual identity offer. The visitor types a business name and picks a business type and a brand
// character, and sees the name on a shopfront, a bag and a card, beside the other parts of the package: the simplified
// version, the colours and the typefaces. The photos have blank surfaces and the name is real text on top of them. What
// is typed stays in the page and goes only into the visitor's own WhatsApp message.

// picked: the visitor chose a type or a character. moved: the preview has changed, so changes animate from then on.
type StudioState = { name: string; sector: SectorKey; mood: MoodKey; picked: boolean; moved: boolean };

const initialState: StudioState = { name: "", sector: "cafe", mood: "calm", picked: false, moved: false };
let state = initialState;
const listeners = new Set<() => void>();

function update(patch: Partial<StudioState>) {
  state = { ...state, ...patch };
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
}

const useStudio = () => useSyncExternalStore(subscribe, () => state, () => initialState);
const tidy = (name: string) => name.trim().replace(/\s+/g, " ");

/** Two balanced lines for a name of several words, used on the narrow surfaces. */
function twoLines(name: string): readonly string[] {
  const words = name.split(" ");
  if (words.length < 2 || name.length < 7) return [name];
  let best = 1;
  let gap = Infinity;
  for (let cut = 1; cut < words.length; cut += 1) {
    const difference = Math.abs(words.slice(0, cut).join(" ").length - words.slice(cut).join(" ").length);
    if (difference < gap) { gap = difference; best = cut; }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/** The letter of the simplified version: the first letter after the Arabic article. */
function firstLetter(name: string) {
  const word = /^ال\S{2,}/.test(name) ? name.slice(2) : name;
  return Array.from(word).find((letter) => /[\p{L}\p{N}]/u.test(letter))?.toUpperCase() ?? "";
}

function Lockup({ lines, line }: { lines: readonly string[]; line: string }) {
  return (
    <span className="idn-lockup">
      <b className="idn-name" dir="auto">{lines.map((part, index) => <span key={index}>{index ? " " : ""}{part}</span>)}</b>
      <small><i />{line}<i /></small>
    </span>
  );
}

function Choices<Key extends string>({ name, legend, keys, label, value, onPick }: { name: string; legend: string; keys: readonly Key[]; label: (key: Key) => string; value: Key; onPick: (key: Key) => void }) {
  return (
    <fieldset className={`idn-pick ${name}`}>
      <legend>{legend}</legend>
      <div>
        {keys.map((key) => (
          <label key={key}>
            <input type="radio" name={name} value={key} checked={value === key} onChange={() => onPick(key)} />
            <span>{label(key)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// The Arabic order link builds its own message with the visitor's price. The English page passes its link in orderHref.
export function IdentityStudio({ locale, orderHref }: { locale: "ar"; orderHref?: undefined } | { locale: "en"; orderHref: string }) {
  const { name, sector, mood, moved } = useStudio();
  const root = useRef<HTMLDivElement>(null);
  const oneLine = useRef<HTMLSpanElement>(null);
  const stacked = useRef<HTMLSpanElement>(null);
  const copy = studioCopy[locale];
  const kind = copy.sector[sector];
  const typed = tidy(name);
  const shown = typed || kind.sample;
  const lines = twoLines(shown);
  const label = typed ? copy.ctaNamed(typed) : copy.cta;
  const button = "button primary offer-consultation-cta";
  const photo = `/offers/identity/${sector}`;
  const colours = palettes[sector];
  const letter = firstLetter(shown);

  // The width of the name in the chosen typeface, in ems. The stylesheet divides each surface by it, so any name fills
  // the sign, the bag and the card without spilling. Measured again when a typeface finishes loading.
  useLayoutEffect(() => {
    function measure() {
      const em = (node: HTMLElement | null) => String(Math.max((node?.getBoundingClientRect().width ?? 0) / 100, 0.6));
      root.current?.style.setProperty("--w1", em(oneLine.current));
      root.current?.style.setProperty("--w2", em(stacked.current));
    }
    measure();
    document.fonts?.addEventListener("loadingdone", measure);
    return () => document.fonts?.removeEventListener("loadingdone", measure);
  }, [shown, mood]);

  const base = {
    "--w1": shown.length * 0.56,
    "--w2": Math.max(...lines.map((part) => part.length)) * 0.56,
    "--n": lines.length,
    "--line": kind.line.length * 0.135,
    "--c1": colours[0], "--c2": colours[1], "--c3": colours[2], "--c4": colours[3],
  } as CSSProperties;

  return (
    <div ref={root} id="idn-studio" className="idn-studio" data-sector={sector} data-mood={mood} data-moved={moved ? "" : undefined} style={base}>
      <div className="idn-ask">
        <label htmlFor="idn-name">{copy.name}</label>
        <input id="idn-name" type="text" dir={name ? "auto" : undefined} value={name} maxLength={26} placeholder={copy.placeholder} data-long={name.length > 17 ? "" : undefined} autoComplete="off" data-clarity-mask="true" enterKeyHint="done" spellCheck={false}
          onChange={(event) => update({ name: event.target.value })}
          onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} />
      </div>
      <Choices name="idn-sector" legend={copy.sectors} keys={sectorOrder} label={(key) => copy.sector[key].tab} value={sector} onPick={(key) => update({ sector: key, picked: true, moved: true })} />
      <Choices name="idn-mood" legend={copy.moods} keys={moodOrder} label={(key) => copy.mood[key]} value={mood} onPick={(key) => update({ mood: key, picked: true, moved: true })} />

      <p className="idn-described" data-nosnippet="" data-clarity-mask="true">{copy.described(shown, kind.tab, copy.mood[mood])}</p>

      <div className="idn-tile idn-sign" aria-hidden="true" data-nosnippet="" data-clarity-mask="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- photo with its own two sizes */}
        <img key={sector} src={`${photo}-sign-900.webp`} srcSet={`${photo}-sign-900.webp 900w, ${photo}-sign-1600.webp 1600w`} sizes="(max-width: 920px) 91vw, 870px" width={1600} height={905} alt="" decoding="async" fetchPriority="high" />
        <div className="idn-face"><Lockup lines={lines} line={kind.line} /></div>
      </div>
      <div className="idn-tile idn-bag" aria-hidden="true" data-nosnippet="" data-clarity-mask="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- photo with a blank bag */}
        <img key={sector} src={`${photo}-bag.webp`} width={880} height={1008} alt="" decoding="async" />
        <div className="idn-face"><Lockup lines={lines} line={kind.line} /></div>
      </div>
      <div className="idn-tile idn-card" aria-hidden="true" data-nosnippet="" data-clarity-mask="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- photo with a blank card */}
        <img key={sector} src={`${photo}-card.webp`} width={760} height={871} alt="" decoding="async" loading="lazy" />
        <div className="idn-face"><Lockup lines={lines} line={kind.line} /></div>
      </div>

      <div className="idn-sheet" aria-hidden="true" data-nosnippet="" data-clarity-mask="true">
        <div className="idn-logo"><div className="idn-face"><Lockup lines={lines} line={kind.line} /></div><p>{copy.sheet.logo}</p></div>
        <div className="idn-icon"><span className="idn-letter" data-arabic={/[\u0600-\u06FF]/.test(letter) ? "" : undefined}>{letter}</span><p>{copy.sheet.icon}</p></div>
        <div className="idn-colours">{colours.map((hex) => <span key={hex} style={{ background: hex }}><bdi dir="ltr">{hex}</bdi></span>)}<p>{copy.sheet.colours}</p></div>
        <div className="idn-type"><span className="idn-letters">{copy.sheet.letters}</span><p>{copy.sheet.type}</p></div>
      </div>

      <div className="idn-close">
        <p>{copy.note}</p>
        <div className="idn-order" data-clarity-mask={typed ? "true" : undefined}>
          {locale === "ar"
            ? <MiniIdentityWhatsApp id="order-stage" className={button} label={label} />
            : <a id="order-stage" className={button} href={orderHref} target="_blank" rel="noopener noreferrer">{label} <span>→</span></a>}
        </div>
      </div>

      <div className="idn-measure" aria-hidden="true" data-nosnippet="" data-clarity-mask="true">
        <span ref={oneLine} className="idn-name" dir="auto">{shown}</span>
        <span ref={stacked} className="idn-name" dir="auto">{lines.map((part, index) => <span key={index}>{part}</span>)}</span>
      </div>
    </div>
  );
}

// Adds the typed name and the chosen preview to the WhatsApp message of any order button on the page.
export function IdentityOrderSync({ locale }: { locale: Locale }) {
  const { name, sector, mood, picked } = useStudio();
  const copy = studioCopy[locale];
  const typed = tidy(name);
  const seen = picked ? copy.seen(copy.sector[sector].tab, copy.mood[mood]) : null;
  useMessageOnClick(useMemo(() => (typed || seen ? (message: string) => withSample(locale, message, typed, seen) : null), [locale, typed, seen]));
  return null;
}
