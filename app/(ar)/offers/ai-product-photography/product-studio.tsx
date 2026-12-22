"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ProductTabs } from "./product-tabs";
import { studioCopy, studioProducts, type Locale, type StudioProduct } from "./studio-data";

const base = "/offers/ai-product-photography/studio";
const sizes = "(min-width: 1100px) 500px, (min-width: 900px) 44vw, 92vw";
const srcSet = (name: string) => [480, 800, 1120].map((w) => `${base}/${name}-${w}.webp ${w}w`).join(", ");
const START = 50;

/**
 * Phone photo and finished image on top of each other, with one line to drag.
 * `--p` is the share of the phone photo on show, measured from the reading start of the page (right in Arabic).
 * Pointer: press or drag anywhere on the picture. Keyboard and screen readers: the range input. Without either: the two
 * labels are buttons that show one picture in full.
 */
function Compare({ product, locale, active, animate }: { product: StudioProduct; locale: Locale; active: boolean; animate: boolean }) {
  const t = studioCopy[locale];
  const frame = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const drag = useRef<{ id: number; x: number; live: boolean } | null>(null);
  const moved = useRef(false);

  const set = useCallback((value: number, glide = false) => {
    const p = Math.min(100, Math.max(0, value));
    const node = frame.current;
    if (!node) return;
    node.classList.toggle("is-gliding", glide);
    node.style.setProperty("--p", String(p));
    if (range.current) {
      range.current.value = String(Math.round(p));
      range.current.setAttribute("aria-valuetext", t.dragValue(100 - Math.round(p)));
    }
  }, [t]);

  // A newly chosen product starts as the phone photo, then the finished image comes in once both pictures are ready.
  useEffect(() => {
    if (!active || !animate) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { set(START); return; }
    let cancelled = false;
    moved.current = false;
    set(100);
    const images = Array.from(frame.current?.querySelectorAll("img") ?? []);
    // The finished image is fully covered now, and browsers do not lazy-load a picture that has no visible area.
    for (const img of images) img.loading = "eager";
    const ready = Promise.all(images.map((img) => img.decode().catch(() => undefined)));
    const limit = new Promise((resolve) => window.setTimeout(resolve, 1800));
    void Promise.race([ready, limit]).then(() => { if (!cancelled) window.setTimeout(() => { if (!cancelled && !moved.current) set(42, true); }, 220); });
    return () => { cancelled = true; };
  }, [active, animate, set]);

  // The first picture moves its line a little when it first comes into view, to show that it can be dragged.
  useEffect(() => {
    const node = frame.current;
    if (!active || animate || !node || typeof IntersectionObserver === "undefined") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (moved.current) return;
      set(66, true);
      timer = window.setTimeout(() => { if (!moved.current) set(START, true); }, 1200);
    }, { threshold: .6 });
    observer.observe(node);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, [active, animate, set]);

  function fromPointer(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const share = ((event.clientX - box.left) / box.width) * 100;
    moved.current = true;
    set(locale === "ar" ? 100 - share : share);
  }
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || (event.target as HTMLElement).closest("button")) return;
    // Touch waits for a sideways move, so scrolling the page over the picture does not move the line.
    drag.current = { id: event.pointerId, x: event.clientX, live: event.pointerType === "mouse" };
    if (drag.current.live) { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); fromPointer(event); }
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    if (!d.live) {
      if (Math.abs(event.clientX - d.x) < 6) return;
      d.live = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    fromPointer(event);
  }
  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (drag.current && !drag.current.live) fromPointer(event);
    drag.current = null;
  }

  // Safari does not mirror the arrow keys of a range input on right-to-left pages, so the line would move the other way.
  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    moved.current = true;
    const forward = (event.key === "ArrowRight") === (locale === "en");
    set(Number(event.currentTarget.value) + (forward ? 5 : -5));
  }

  const name = product.name[locale];
  return (
    <div
      ref={frame}
      className="aipp-compare"
      style={{ "--p": START } as React.CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => { drag.current = null; }}
    >
      <img src={`${base}/${product.id}-before-800.webp`} srcSet={srcSet(`${product.id}-before`)} sizes={sizes} width={800} height={1000} alt={t.beforeAlt(name)} loading="lazy" decoding="async" draggable={false} />
      <img className="aipp-compare-after" src={`${base}/${product.id}-after-800.webp`} srcSet={srcSet(`${product.id}-after`)} sizes={sizes} width={800} height={1000} alt={product.after[locale]} loading="lazy" decoding="async" draggable={false} />
      <span className="aipp-compare-line" aria-hidden="true">
        <span className="aipp-compare-grip">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg>
        </span>
      </span>
      <input ref={range} className="aipp-compare-range" type="range" min={0} max={100} step={5} defaultValue={START} aria-label={`${t.drag}: ${name}`} aria-valuetext={t.dragValue(START)} onKeyDown={onKeyDown} onChange={(event) => { moved.current = true; set(Number(event.currentTarget.value)); }} />
      <button type="button" className="aipp-compare-tag is-before" onClick={() => { moved.current = true; set(100, true); }}>{t.before}</button>
      <button type="button" className="aipp-compare-tag is-after" onClick={() => { moved.current = true; set(0, true); }}>{t.after}</button>
    </div>
  );
}

export function ProductStudio({ locale }: { locale: Locale }) {
  const t = studioCopy[locale];
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const en = locale === "en" ? "-en" : "";
  const prefix = `aipp-studio${en}`;
  return (
    <section className="aipp-section aipp-studio" aria-labelledby={`${prefix}-title`}>
      <div className="aipp-studio-head">
        <h2 id={`${prefix}-title`}>{t.title}</h2>
        <p>{t.intro}</p>
      </div>
      <ProductTabs
        prefix={prefix}
        label={t.tabs}
        className="aipp-studio-tabs"
        active={active}
        onSelect={(index) => { setTouched(true); setActive(index); }}
        items={studioProducts.map((product) => ({
          id: product.id,
          content: <><img src={`${base}/${product.id}-thumb.webp`} width={56} height={56} alt="" loading="lazy" decoding="async" />{product.name[locale]}</>,
        }))}
      />
      <div className="aipp-studio-stage">
        {studioProducts.map((product, index) => (
          <div key={product.id} id={`${prefix}-panel-${product.id}`} role="tabpanel" aria-labelledby={`${prefix}-tab-${product.id}`} className="aipp-studio-panel" hidden={index !== active}>
            <Compare product={product} locale={locale} active={index === active} animate={touched} />
            <div className="aipp-studio-text">
              <h3>{product.after[locale]}</h3>
              <dl>
                <div><dt>{t.keep}</dt><dd>{product.keep[locale]}</dd></div>
                <div><dt>{t.scene}</dt><dd>{product.scene[locale]}</dd></div>
              </dl>
            </div>
          </div>
        ))}
      </div>
      <p className="aipp-note aipp-studio-note">{t.note}</p>
    </section>
  );
}
