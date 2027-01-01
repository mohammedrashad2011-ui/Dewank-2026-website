"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { identityPortfolio, type IdentityLocale } from "../../../lib/identity-portfolio";

const copy = {
  ar: {
    title: "هويات بصرية صممناها",
    note: "نماذج من مشروعات هوية نفذتها ديوانك. نطاق كل مشروع يختلف عن الباقة الأساسية.",
    region: "معرض هويات بصرية صممتها ديوانك",
    prev: "الهوية السابقة",
    next: "الهوية التالية",
    alt: (name: string, sector: string) => `هوية بصرية وشعار ${name} من تصميم ديوانك، ${sector}`,
    compare: "قارن بين الاسكتش والشعار النهائي",
    sketch: "شعار بِثان مرسوم بالقلم على الورق",
    final: "شعار BITHAN النهائي بالعربية والإنجليزية على خلفية سوداء",
  },
  en: {
    title: "Visual identities we designed",
    note: "Examples of identity projects Dewank delivered. Each project's scope differs from the essential package.",
    region: "Gallery of visual identities designed by Dewank",
    prev: "Previous identity",
    next: "Next identity",
    alt: (name: string, sector: string) => `${name} logo and visual identity designed by Dewank, ${sector.toLowerCase()}`,
    compare: "Compare the sketch with the final logo",
    sketch: "The BITHAN logo drawn in pencil on paper",
    final: "The final BITHAN logo in Arabic and English on black",
  },
} as const;

// The real identities at full height in one strip. It scrolls by touch, wheel or keyboard, and the two buttons move it by
// one project. After the last project the next button returns to the first.
export function IdentityGallery({ locale }: { locale: IdentityLocale }) {
  const t = copy[locale];
  const strip = useRef<HTMLUListElement>(null);

  function move(step: 1 | -1) {
    const list = strip.current;
    if (!list) return;
    // Distance of each project from its resting place, which is one side padding in from the edge of the strip.
    const edge = list.getBoundingClientRect();
    const side = parseFloat(getComputedStyle(list).paddingInlineStart);
    const offsets = Array.from(list.children, (node) => {
      const box = node.getBoundingClientRect();
      return (locale === "ar" ? edge.right - box.right : box.left - edge.left) - side;
    });
    const end = Math.abs(list.scrollLeft) + list.clientWidth >= list.scrollWidth - 4;
    const ahead = step === 1 ? offsets.find((offset) => offset > 4) : [...offsets].reverse().find((offset) => offset < -4);
    const by = ahead === undefined || (step === 1 && end) ? (step === 1 ? offsets[0] : offsets[offsets.length - 1]) : ahead;
    list.scrollBy({ left: locale === "ar" ? -by : by });
  }

  return (
    <section className="idg" aria-labelledby="idg-title">
      <div className="idg-head">
        <div>
          <h2 id="idg-title">{t.title}</h2>
          <p>{t.note}</p>
        </div>
        <div className="idg-move">
          <button type="button" onClick={() => move(-1)} aria-label={t.prev}><span aria-hidden="true">{locale === "ar" ? "→" : "←"}</span></button>
          <button type="button" onClick={() => move(1)} aria-label={t.next}><span aria-hidden="true">{locale === "ar" ? "←" : "→"}</span></button>
        </div>
      </div>
      <ul ref={strip} className="idg-strip" tabIndex={0} aria-label={t.region}>
        {identityPortfolio(locale).map((item) => (
          <li key={item.key} style={{ "--ratio": item.width / item.height } as CSSProperties}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element -- portfolio image with its own two sizes */}
              <img src={item.imageSmall} srcSet={`${item.imageSmall} 800w, ${item.image} ${item.width}w`} sizes="(max-width: 920px) 84vw, 860px" width={item.width} height={item.height} alt={t.alt(item.name, item.sector)} loading="lazy" decoding="async" />
              <figcaption><b dir="auto">{item.name}</b><span>{item.sector}</span></figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

// The real pencil sketch over the final BITHAN logo, in register. The picture follows the pointer from anywhere on it, and
// the range input inside it does the same with the arrow keys.
export function SketchCompare({ locale }: { locale: IdentityLocale }) {
  const t = copy[locale];
  const [value, setValue] = useState(52);
  const photo = (name: string) => ({ src: `/offers/identity/bithan-${name}-800.webp`, srcSet: `/offers/identity/bithan-${name}-800.webp 800w, /offers/identity/bithan-${name}-1440.webp 1440w` });

  function follow(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const from = locale === "ar" ? box.right - event.clientX : event.clientX - box.left;
    setValue(Math.round(Math.min(100, Math.max(0, (from / box.width) * 100))));
  }

  return (
    <div className="idc" style={{ "--cut": `${value}%` } as CSSProperties}
      onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); follow(event); }}
      onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) follow(event); }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- two registered pictures of one logo */}
      <img {...photo("final")} sizes="(max-width: 920px) 91vw, 760px" width={1440} height={1138} alt={t.final} loading="lazy" decoding="async" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element -- two registered pictures of one logo */}
      <img className="idc-sketch" {...photo("sketch")} sizes="(max-width: 920px) 91vw, 760px" width={1440} height={1138} alt={t.sketch} loading="lazy" decoding="async" draggable={false} />
      <input type="range" min={0} max={100} value={value} aria-label={t.compare} onChange={(event) => setValue(Number(event.target.value))} />
      <i aria-hidden="true" />
    </div>
  );
}
