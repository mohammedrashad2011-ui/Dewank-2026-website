"use client";

import { useEffect, useRef, useState } from "react";
import { ProductTabs } from "./product-tabs";
import { directionCopy, directionSets, directions, type Locale } from "./studio-data";

/**
 * Three invented products in five art directions. Phones: a row of cards to swipe. Desktop: five strips, and the chosen
 * one opens. All captions are in the HTML; pictures of the products that are not chosen load only when they are opened.
 */
export function DirectionsExplorer({ locale, packagesHref }: { locale: Locale; packagesHref: string }) {
  const t = directionCopy[locale];
  const [set, setSet] = useState(0);
  const [open, setOpen] = useState(0);
  // Cards further along a swipe row are not lazy-loaded until they are on screen, so the row would show empty cards.
  // Once the section is close, all five pictures of the chosen product load together.
  const root = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!root.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); observer.disconnect(); } }, { rootMargin: "300px 0px" });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  const prefix = `aipp-dir${locale === "en" ? "-en" : ""}`;
  return (
    <section ref={root} className="aipp-dirs" aria-labelledby={`${prefix}-title`}>
      <div className="aipp-dirs-inner">
        <div className="aipp-dirs-head">
          <div>
            <h2 id={`${prefix}-title`}>{t.title}</h2>
            <p>{t.intro}</p>
          </div>
          <ProductTabs prefix={prefix} label={t.products} className="aipp-dirs-tabs" active={set} onSelect={setSet} items={directionSets.map((s) => ({ id: s.id, content: s.name[locale] }))} />
        </div>
        {directionSets.map((s, index) => (
          <div key={s.id} id={`${prefix}-panel-${s.id}`} role="tabpanel" aria-labelledby={`${prefix}-tab-${s.id}`} hidden={index !== set}>
            <ul className="aipp-strips" aria-label={`${t.scenes}: ${s.name[locale]}`}>
              {directions.map((d, i) => {
                const scene = s.scenes[d.id];
                const widths = scene.wide ? [640, 1280] : [640, 1122];
                return (
                  <li key={d.id} className={`aipp-strip${i === open ? " is-open" : i > open ? " is-after" : ""}${scene.wide ? ` is-wide-${scene.wide}` : ""}`} style={{ "--cx": scene.cx, "--i": i } as React.CSSProperties}>
                    <button
                      type="button"
                      aria-current={i === open ? "true" : undefined}
                      onClick={(event) => {
                        setOpen(i);
                        const row = event.currentTarget.closest("ul");
                        const card = event.currentTarget.getBoundingClientRect();
                        if (!row || row.scrollWidth <= row.clientWidth + 1) return;
                        const box = row.getBoundingClientRect();
                        // Not scrollBy: Safari skips a card when it combines scrollBy with scroll snapping.
                        row.scrollTo({ left: row.scrollLeft + card.left + card.width / 2 - box.left - box.width / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
                      }}
                      onPointerEnter={(event) => { if (event.pointerType === "mouse") setOpen(i); }}
                      onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setOpen(i); }}
                    >
                      <img
                        src={`${scene.file}-640.webp`}
                        srcSet={widths.map((w) => `${scene.file}-${w}.webp ${w}w`).join(", ")}
                        sizes={scene.wide ? "(min-width: 900px) 1000px, 150vw" : "(min-width: 900px) 660px, 78vw"}
                        width={scene.wide ? 1280 : 1122}
                        height={scene.wide ? 720 : 1402}
                        alt={scene.alt[locale]}
                        loading={near && index === set ? "eager" : "lazy"}
                        decoding="async"
                        draggable={false}
                      />
                      <span className="aipp-strip-label" aria-hidden="true">{d.name[locale]}</span>
                      <span className="aipp-strip-text"><strong>{d.name[locale]}</strong><span>{d.use[locale]}</span></span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p className="aipp-dirs-count">
          <span>{t.count}</span>
          {t.plans.map((plan) => <b key={plan}>{plan}</b>)}
          <a href={packagesHref}>{t.link}</a>
        </p>
      </div>
    </section>
  );
}
