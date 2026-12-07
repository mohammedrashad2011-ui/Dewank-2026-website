"use client";

import { useEffect, useRef } from "react";

const BASE = "/offers/ai-product-photography";

type Labels = { input: string; output: string; disclosure: string };
type Props = { labels: Labels; inputAlt: string; outputAlt: string; eyebrow?: string; headline?: string; headlineId?: string };

/**
 * "Develop" stage: a pinned, scroll-driven reveal. The base image stays visible; the creative
 * treatment is revealed through a radial mask whose radius follows the scroll position.
 * The caption line is a neutral note under the stage. Reduced motion shows both images stacked, unpinned.
 */
export function DevelopStage({ labels, inputAlt, outputAlt, eyebrow, headline, headlineId }: Props) {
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
        {(eyebrow || headline) && (
          <div className="aipp-develop-head">
            {eyebrow && <p className="aipp-eyebrow">{eyebrow}</p>}
            {headline && <h2 id={headlineId}>{headline}</h2>}
          </div>
        )}
        <p className="aipp-develop-disclosure">{labels.disclosure}</p>
      </div>
    </section>
  );
}
