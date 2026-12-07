"use client";

import { useState } from "react";

const BASE = "/offers/ai-product-photography/dewank-demo-coffee";

type Labels = {
  before: string;
  after: string;
  range: string;
  simulated: string;
};

type Props = {
  labels: Labels;
  beforeAlt: string;
  afterAlt: string;
};

/**
 * Before/after comparison. The "before" frame is a simulated phone-photo stand-in for a concept
 * product, labelled as such in the caption. Keyboard operable: the native range input handles
 * arrows, Home and End. The input is forced to LTR so the visual direction matches the clip.
 */
export function BeforeAfterSlider({ labels, beforeAlt, afterAlt }: Props) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="aipp-ba">
      <div className="aipp-ba-frame" style={{ ["--ba-pos" as string]: `${pos}%` }}>
        <picture className="aipp-ba-layer aipp-ba-after">
          <source
            type="image/webp"
            srcSet={`${BASE}-cinematic-hero-640.webp 640w, ${BASE}-cinematic-hero-1280.webp 1280w, ${BASE}-cinematic-hero-1672.webp 1672w`}
            sizes="(min-width: 900px) 56vw, 100vw"
          />
          <img src={`${BASE}-cinematic-hero-1280.webp`} width={1672} height={941} alt={afterAlt} loading="lazy" />
        </picture>
        <picture className="aipp-ba-layer aipp-ba-before">
          <source
            type="image/webp"
            srcSet={`/offers/ai-product-photography/dewank-demo-coffee-before-simulated-640.webp 640w, /offers/ai-product-photography/dewank-demo-coffee-before-simulated-1280.webp 1280w, /offers/ai-product-photography/dewank-demo-coffee-before-simulated-1672.webp 1672w`}
            sizes="(min-width: 900px) 56vw, 100vw"
          />
          <img
            src="/offers/ai-product-photography/dewank-demo-coffee-before-simulated-1280.webp"
            width={1672}
            height={941}
            alt={beforeAlt}
            loading="lazy"
          />
        </picture>
        <span className="aipp-ba-tag aipp-ba-tag-before">{labels.before}</span>
        <span className="aipp-ba-tag aipp-ba-tag-after">{labels.after}</span>
        <span className="aipp-ba-handle" aria-hidden="true" />
      </div>
      <input
        className="aipp-ba-range"
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos}
        dir="ltr"
        aria-label={labels.range}
        aria-valuetext={`${pos}%`}
        onChange={(e) => setPos(Number(e.currentTarget.value))}
      />
      <figcaption className="aipp-ba-caption">
        <span className="aipp-concept-tag">{labels.simulated}</span>
      </figcaption>
    </figure>
  );
}
