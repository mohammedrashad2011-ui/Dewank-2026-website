"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { compareCopy, focusOrder, type FocusKey, type Locale } from "./compare-data";
import "./website-compare.css";

// Two versions of the same company website on one stage, with a slider between them. The new version lays itself out by
// the width of its frame, so on a phone it is a phone site, while the old one only shrinks. Choosing one of the five
// points marks the parts it is about in both versions.

const share: Readonly<Record<FocusKey, number>> = { clarity: 70, trust: 90, journey: 70, action: 70, growth: 56 };

export function WebsiteCompare({ locale }: { locale: Locale }) {
  const copy = compareCopy[locale];
  const [after, setAfter] = useState(share.clarity);
  const [focus, setFocus] = useState<FocusKey>("clarity");
  const [dragging, setDragging] = useState(false);
  const pressed = useRef(false);
  const { now, old } = copy;

  // The divider follows the pointer anywhere on the stage. A vertical swipe on a phone still scrolls the page: the browser
  // then cancels the pointer before any move arrives. The range input stays for the keyboard and screen readers.
  function follow(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const fromLeft = (event.clientX - box.left) / box.width;
    setAfter(Math.round(Math.min(1, Math.max(0.04, locale === "ar" ? 1 - fromLeft : fromLeft)) * 100));
  }
  function press(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    pressed.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    if (event.pointerType === "mouse") follow(event);
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    if (!pressed.current) return;
    setDragging(true);
    follow(event);
  }
  function release(event: PointerEvent<HTMLDivElement>) {
    if (pressed.current && event.type === "pointerup") follow(event);
    pressed.current = false;
    setDragging(false);
  }

  return (
    <div className="wc" data-focus={focus} data-dragging={dragging ? "" : undefined}>
      <div className="wc-stage" style={{ "--x": `${after}%` } as CSSProperties} onPointerDown={press} onPointerMove={move} onPointerUp={release} onPointerCancel={release}>
        <div className="wc-old" aria-hidden="true" data-nosnippet="">
          <div className="wc-old-page">
            <p className="wc-old-title">{old.title}</p>
            <div className="wc-old-nav" data-part="journey">{old.nav.map((item) => <span key={item}>{item}</span>)}</div>
            <div className="wc-old-body">
              <div className="wc-old-main">
                <p className="wc-old-welcome" data-part="clarity">{old.welcome}</p>
                <div className="wc-old-about" data-part="trust"><i /><p>{old.about} {old.about}</p></div>
                <p className="wc-old-bar">{old.news}</p>
                <table><tbody>{old.rows.map(([number, text]) => <tr key={number}><td>{number}</td><td>{text}</td><td><u>{old.click}</u></td></tr>)}</tbody></table>
                <p data-part="action"><b>{old.click}</b> <b>{old.click}</b></p>
              </div>
              <div className="wc-old-side"><p className="wc-old-bar">{old.side}</p>{old.links.map((item) => <u key={item}>{item}</u>)}<p className="wc-old-count" data-part="growth">{old.visitors}</p></div>
            </div>
            <p className="wc-old-foot">{old.foot}</p>
          </div>
        </div>

        <div className="wc-new" aria-hidden="true" data-nosnippet="">
          <div className="wc-new-page">
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative photo with its own two sizes */}
            <img src="/website-design/freight-800.webp" srcSet="/website-design/freight-800.webp 800w, /website-design/freight-1600.webp 1600w" sizes="(max-width: 920px) 92vw, 1300px" width={1600} height={1063} alt="" decoding="async" />
            <div className="wc-new-head"><b>{copy.brand}</b><div data-part="journey">{now.nav.map((item) => <span key={item}>{item}</span>)}</div><i data-part="journey" /></div>
            <div className="wc-new-copy">
              <p className="wc-new-headline" data-part="clarity">{now.headline}</p>
              <p>{now.text}</p>
              <div><b data-part="action">{now.action}</b><span>{now.second}</span></div>
            </div>
            <div className="wc-new-services" data-part="trust">{now.services.map(([name, text]) => <p key={name}><b>{name}</b><span>{text}</span></p>)}</div>
            <p className="wc-new-lead" data-part="growth"><b>{now.lead[0]}</b>{now.lead[1]}</p>
          </div>
        </div>

        <span className="wc-tag wc-tag-after" aria-hidden="true" hidden={after < 24}>{copy.after}</span>
        <span className="wc-tag wc-tag-before" aria-hidden="true" hidden={after > 76}>{copy.before}</span>
        <input className="wc-range" type="range" min={4} max={100} value={after} aria-label={copy.slider} aria-valuetext={`${copy.after} ${after}%`}
          onChange={(event) => setAfter(Number(event.target.value))} />
        <i className="wc-handle" aria-hidden="true" />
      </div>

      <ol className="wc-stages" aria-label={copy.stagesLabel}>
        {focusOrder.map((key) => (
          <li key={key} data-active={focus === key ? "" : undefined}>
            <button type="button" aria-pressed={focus === key} onClick={() => { setFocus(key); setAfter(share[key]); }}>{copy.stages[key].title}</button>
            <p><b>{copy.beforeWord}</b> {copy.stages[key].before}</p>
            <p><b>{copy.afterWord}</b> {copy.stages[key].after}</p>
          </li>
        ))}
      </ol>
      <p className="wc-note">{copy.note}</p>
    </div>
  );
}
