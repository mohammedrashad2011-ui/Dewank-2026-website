"use client";

import { useEffect, useRef, useState } from "react";
import { FromPrice } from "./from-price";
import "../offer-sticky-cta.css";

/**
 * Phone-only bar that leads to the packages on this page (the order itself starts from a package card). It uses the
 * shared sticky styles, and hides while the hero, the scroll film, the packages, the closing band or the footer is on screen.
 */
export function PhotoSticky({ locale, packagesHref }: { locale: "ar" | "en"; packagesHref: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const main = root.current?.closest("main");
    if (!main || typeof IntersectionObserver === "undefined") return;
    const targets = Array.from(main.querySelectorAll(".aipp-cine, .aipp-cin, .aipp-pack-section, .aipp-final, footer"));
    const onScreen = new Set<Element>(targets);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) onScreen.add(entry.target); else onScreen.delete(entry.target);
      setVisible(onScreen.size === 0);
    });
    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const ar = locale === "ar";
  return (
    <div ref={root} className="offer-sticky">
      <div className={`bn2-sticky${visible ? " is-visible" : ""}`} aria-hidden={!visible}>
        <div className="bn2-sticky-price"><small>{ar ? "الباقات تبدأ من" : "Packages from"}</small><b><FromPrice locale={locale} /></b></div>
        <a className="button primary offer-consultation-cta" href={packagesHref} tabIndex={visible ? 0 : -1}>{ar ? "شاهد الباقات" : "See packages"} <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  );
}
