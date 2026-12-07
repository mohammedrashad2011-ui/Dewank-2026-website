"use client";

import { useEffect, useRef } from "react";

const BASE = "/offers/ai-product-photography";

type Labels = { input: string; output: string; disclosure: string };
type Props = { labels: Labels; inputAlt: string; outputAlt: string };

/**
 * "Develop" stage: a pinned, scroll-driven reveal. The simulated phone photo stays visible; a
 * concept render is revealed through a radial mask whose radius follows the scroll position.
 * The render is NOT generated from the phone photo (different composition), so the disclosure
 * line states that next to the stage. Reduced motion shows both images side by side, unpinned.
 */
export function DevelopStage({ labels, inputAlt, outputAlt }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      el.style.setProperty("--r", `${(14 + p * 130).toFixed(1)}%`);
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className="aipp-develop" aria-label={labels.output}>
      <div className="aipp-develop-stage">
        <div className="aipp-develop-layer aipp-develop-base">
          <img src={`${BASE}/dewank-demo-coffee-before-simulated-1672.webp`} width={1672} height={941} alt={inputAlt} loading="lazy" />
          <span className="aipp-develop-tag aipp-develop-tag-input">{labels.input}</span>
        </div>
        <div className="aipp-develop-layer aipp-develop-out">
          <img src={`${BASE}/dewank-demo-coffee-cinematic-hero-1672.webp`} width={1672} height={941} alt={outputAlt} loading="lazy" />
          <span className="aipp-develop-tag aipp-develop-tag-output">{labels.output}</span>
        </div>
        <p className="aipp-develop-disclosure">{labels.disclosure}</p>
      </div>
    </section>
  );
}
