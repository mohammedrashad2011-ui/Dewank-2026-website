"use client";

import Decision from "./decision";
import type { SelectorData } from "./decision-data";
import { useRef } from "react";
import "./landing.css";
import "./sales-paths.css";

const targets = [
  [".offer-deliverables,.bn2-offer,.vs-process,.aipp-how", "التفاصيل", "Details"],
  [".offer-faq,.vs-faq,.aipp-faq-section", "الأسئلة الشائعة", "FAQ"],
  [".offer-price-panel,#video-packages,.aipp-pack-section", "السعر والطلب", "Pricing & order"]
] as const;

export default function SalesTools({ ar, guide }: { ar: boolean; guide?: SelectorData }) {
  const rail = useRef<HTMLElement>(null);
  function jump(selector: string) {
    const main = rail.current?.closest("main");
    // The store offer lists its packages in their own section, so the price button falls back to it.
    const section = main?.querySelector<HTMLElement>(selector) ?? (main?.getElementsByClassName("os-plans")[0] as HTMLElement | undefined);
    if (!section) return;
    if (!section.hasAttribute("tabindex")) section.tabIndex = -1;
    section.focus({ preventScroll: true });
    section.scrollIntoView({
      block: "start",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    });
  }
  return (
    <nav ref={rail} data-shopping-tools="" aria-label={ar ? "داخل العرض" : "Explore this offer"}>
      {guide && <Decision data={guide} ar={ar} offer />}
      {targets.map(([selector, arabic, english]) => (
        <button key={selector} type="button" onClick={() => jump(selector)}>
          {ar ? arabic : english}
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M8 2v11M3 8l5 5 5-5" />
          </svg>
        </button>
      ))}
    </nav>
  );
}
