"use client";

import { useMemo, useSyncExternalStore, type CSSProperties } from "react";
import { withSample } from "../small-business-website/site-order";
import { useMessageOnClick } from "../use-message-on-click";
import { LocalizedWhatsAppLink } from "../localized-offer";
import { plan, sectorOrder, type Locale, type MonthCopy, type SectorKey } from "./month-data";
import { MonthPiece } from "./month-piece";

// The sample month of the 30-day content offer. The visitor types a business name and picks a business type, and sees a
// whole month: 10 posts, 5 stories and one reel on their publishing days, designed with that name. Choosing a day opens
// the piece large with its idea, caption and call to action. What is typed stays in the page and goes only into the
// visitor's own WhatsApp message.

// picked: the visitor chose a business type. moved: something has changed, so later changes animate at once.
type StudioState = { name: string; sector: SectorKey; open: number; runs: number; picked: boolean; moved: boolean };

const initialState: StudioState = { name: "", sector: "food", open: 0, runs: 0, picked: false, moved: false };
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
const days = Array.from({ length: 30 }, (_, index) => ({ day: index + 1, index: plan.findIndex((item) => item.day === index + 1) }));

type Props = { copy: MonthCopy } & ({ locale: "ar"; orderHref?: undefined } | { locale: "en"; orderHref: string });

// The Arabic order link builds its own message with the visitor's price. The English page passes its link in orderHref.
export function MonthStudio({ copy, locale, orderHref }: Props) {
  const { name, sector, open, runs, moved } = useStudio();
  const kind = copy.sector[sector];
  const typed = tidy(name);
  const shown = typed || kind.sample;
  const named = (text: string) => text.replaceAll("{name}", shown);
  const current = plan[open];
  const piece = kind.pieces[open];
  const label = typed ? named(copy.ctaNamed) : copy.cta;
  const button = "button primary offer-consultation-cta";

  return (
    <div id="month-studio" className="mst" data-sector={sector} data-moved={moved ? "" : undefined}>
      <div className="mst-ask">
        <label htmlFor="mst-name">{copy.name}</label>
        <input id="mst-name" type="text" dir={name ? "auto" : undefined} value={name} maxLength={26} placeholder={copy.placeholder} data-long={name.length > 17 ? "" : undefined} autoComplete="off" data-clarity-mask="true" enterKeyHint="done" spellCheck={false}
          onChange={(event) => update({ name: event.target.value })}
          onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} />
      </div>
      <fieldset className="mst-pick">
        <legend>{copy.sectors}</legend>
        <div>
          {sectorOrder.map((key) => (
            <label key={key}>
              <input type="radio" name="mst-sector" value={key} checked={sector === key} onChange={() => update({ sector: key, picked: true, moved: true })} />
              <span>{copy.sector[key].tab}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mst-month" data-nosnippet="">
        <div className="mst-week" aria-hidden="true">{copy.weekdays.map((day) => <span key={day}>{day}</span>)}</div>
        <div className="mst-days" role="radiogroup" aria-label={copy.hint}>
          {days.map(({ day, index }) => index < 0
            ? <span key={day} className="mst-rest" aria-hidden="true">{day}</span>
            : (
              <label key={day} className="mst-day" style={{ "--i": index } as CSSProperties}>
                <input type="radio" name="mst-day" value={day} checked={open === index} aria-label={`${copy.day} ${day}, ${copy.kind[plan[index].kind]}: ${kind.pieces[index].head.join(" ")}`} onChange={() => update({ open: index, moved: true })} />
                <span className="mst-thumb" aria-hidden="true"><MonthPiece key={sector} piece={kind.pieces[index]} sector={sector} kind={plan[index].kind} layout={plan[index].layout} name={shown} /></span>
                <b aria-hidden="true">{day}</b>
              </label>
            ))}
          <p className="mst-count"><span>{copy.count.map(([amount, unit]) => <span key={unit}><b>{amount}</b> {unit}</span>)}</span><small>{copy.hint}</small></p>
        </div>
      </div>

      <div className="mst-open" data-nosnippet="" data-clarity-mask="true">
        <span className="mst-stage" aria-hidden="true"><MonthPiece key={`${sector}-${open}-${runs}`} piece={piece} sector={sector} kind={current.kind} layout={current.layout} name={shown} large first={!moved} /></span>
        {current.kind === "reel" && <button type="button" className="mst-replay" aria-label={copy.replay} onClick={() => update({ runs: runs + 1 })}>↻</button>}
      </div>

      <div className="mst-text" aria-live="polite" data-nosnippet="" data-clarity-mask="true">
        <p className="mst-when"><b>{copy.day} {current.day}</b>{copy.kind[current.kind]}</p>
        <dl>
          <div><dt>{copy.labels.idea}</dt><dd>{piece.idea}</dd></div>
          <div><dt>{copy.labels.caption}</dt><dd>{named(piece.caption)}</dd></div>
          <div><dt>{copy.labels.action}</dt><dd>{piece.action}</dd></div>
        </dl>
      </div>

      <div className="mst-close">
        <p>{copy.note}</p>
        <div className="mst-order" data-clarity-mask={typed ? "true" : undefined}>
          {locale === "ar"
            ? <LocalizedWhatsAppLink id="order-stage" className={button} label={label} />
            : <a id="order-stage" className={button} href={orderHref} target="_blank" rel="noopener noreferrer">{label} <span>→</span></a>}
        </div>
      </div>
    </div>
  );
}

// Adds the typed name and the chosen sample to the WhatsApp message of any order button on the page.
export function MonthOrderSync({ copy, locale }: { copy: MonthCopy; locale: Locale }) {
  const { name, sector, picked } = useStudio();
  const typed = tidy(name);
  const tab = copy.sector[sector].tab;
  const seen = picked ? (locale === "ar" ? `شهر ${tab}` : `${tab.toLowerCase()} month`) : null;
  useMessageOnClick(useMemo(() => (typed || seen ? (message: string) => withSample(locale, message, typed, seen) : null), [locale, typed, seen]));
  return null;
}
