"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { explorerBriefs, explorerNames } from "./name-explorer-data";

type Locale = "ar" | "en";

const words = {
  ar: {
    tabs: "اختر اسمًا من الأمثلة", list: "القائمة المختصرة", example: "مثال توضيحي", brief: "موجز المشروع", checks: "فحوصات مبدئية",
    checkList: ["المعنى", "النطق", "الدومين"], meaning: "المعنى", story: "قصة الاتجاه", personality: "الشخصية",
    direction: "الاتجاه البصري", palette: "لوحة الألوان المقترحة", line: "شعار لفظي مقترح", sample: "مثال تطبيقي",
    note: "أسماء ابتكرناها للتوضيح وليست أعمال عملاء. الباقة تشمل الاسم والتوجه الأولي، والتطبيقات المصورة تصور بعد تصميم الهوية.",
    alt: (name: string, what: string) => `تصور توضيحي: ${what} باسم ${name}`,
  },
  en: {
    tabs: "Choose one of the example names", list: "The short list", example: "Illustrative example", brief: "Project brief", checks: "Preliminary checks",
    checkList: ["Meaning", "Pronunciation", "Domain"], meaning: "Meaning", story: "Direction story", personality: "Personality",
    direction: "Visual direction", palette: "Suggested colour palette", line: "Suggested tagline", sample: "Sample application",
    note: "We created these names as examples. They are not client work. The package covers the name and an initial direction, and the pictured applications imagine the brand after its identity is designed.",
    alt: (name: string, what: string) => `Illustrative concept: ${what} for the name ${name}`,
  },
} as const;

// Every panel is in the server HTML. The client part only switches which one is shown.
export function NameExplorer({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const t = words[locale];
  const ar = locale === "ar";
  const current = explorerNames[active];

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = explorerNames.length - 1;
    const step: Record<string, number> = {
      [ar ? "ArrowLeft" : "ArrowRight"]: index === last ? 0 : index + 1,
      [ar ? "ArrowRight" : "ArrowLeft"]: index === 0 ? last : index - 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = step[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="nx" id="sample-shortlist" style={{ "--wall": current.wall, "--ink": current.ink } as CSSProperties}>
      <div className="nx-stage">
        <p className="nx-tag"><b>{t.list}</b> · {t.example}</p>
        {explorerNames.map((name, index) => (
          <picture key={name.id} className="nx-shot" data-on={index === active || undefined}>
            <source type="image/avif" srcSet={`/offers/naming/${name.id}-640.avif 640w, /offers/naming/${name.id}-960.avif 960w`} sizes="(min-width: 981px) 52vw, 100vw" />
            <img src={`/offers/naming/${name.id}-960.webp`} srcSet={`/offers/naming/${name.id}-640.webp 640w, /offers/naming/${name.id}-960.webp 960w`} sizes="(min-width: 981px) 52vw, 100vw" width={960} height={800} loading="lazy" decoding="async" aria-hidden={index !== active} alt={t.alt(ar ? name.arabic : name.latin, name.application[locale])} />
          </picture>
        ))}
      </div>

      <div className="nx-side">
        <div className="nx-tabs" role="tablist" aria-label={t.tabs}>
          {explorerNames.map((name, index) => (
            <button
              key={name.id}
              ref={(node) => { tabs.current[index] = node; }}
              type="button"
              role="tab"
              id={`nx-tab-${name.id}`}
              aria-controls={`nx-panel-${name.id}`}
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <b lang={ar ? "ar" : "en"}>{ar ? name.arabic : name.latin}</b>
              <small lang={ar ? "en" : "ar"} dir={ar ? "ltr" : "rtl"}>{ar ? name.latin : name.arabic}</small>
            </button>
          ))}
        </div>

        {explorerNames.map((name, index) => (
          <div key={name.id} className="nx-panel" role="tabpanel" id={`nx-panel-${name.id}`} aria-labelledby={`nx-tab-${name.id}`} hidden={index !== active} tabIndex={0}>
            <p className="nx-brief"><small>{t.brief}</small>{explorerBriefs[name.brief].text[locale]}</p>
            <p className="nx-note">{name.note[locale]}</p>
            <dl className="nx-facts">
              <div><dt>{t.meaning}</dt><dd>{name.meaning[locale]}</dd></div>
              <div><dt>{t.personality}</dt><dd>{name.personality[locale]}</dd></div>
              <div className={name.line ? undefined : "nx-wide"}><dt>{t.direction}</dt><dd>{name.direction[locale]}</dd></div>
              {name.line && <div><dt>{t.line}</dt><dd>{name.line[locale]}</dd></div>}
              <div className="nx-wide"><dt>{t.story}</dt><dd>{name.story[locale]}</dd></div>
            </dl>
            <div className="nx-palette" role="group" aria-label={t.palette}>
              {name.palette.map((colour) => (
                <span key={colour.hex}><i style={{ background: colour.hex }} aria-hidden="true" /><small>{colour.label[locale]}<bdi dir="ltr">{colour.hex}</bdi></small></span>
              ))}
            </div>
            {/* Only the three shortlist names carry the example checks, as on the earlier version of the page. */}
            {name.brief === 0 && <p className="nx-checks"><small>{t.checks}</small>{t.checkList.map((check) => <span key={check}>{check}</span>)}</p>}
          </div>
        ))}
      </div>
      <p className="nx-foot">{t.note}</p>
    </div>
  );
}
