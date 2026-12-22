import { guideCopy, shots, type Locale } from "./studio-data";

// Simple line drawings of one bottle from each angle. Decorative: the caption says the same thing.
const drawings: Record<string, React.ReactNode> = {
  front: <><rect x="30" y="36" width="36" height="46" rx="4" /><rect x="39" y="20" width="18" height="16" rx="2" /><rect x="37" y="48" width="22" height="22" rx="1.5" /></>,
  angle: <><path d="M26 40l26-5 18 8v35l-18 8-26-6z" /><path d="M52 35v50M52 47l18-4" opacity=".55" /><path d="M36 37V23l12-3 9 4v12" /><path d="M31 51l15-2.500v21L31 67z" /></>,
  side: <><rect x="38" y="36" width="20" height="46" rx="3" /><rect x="41" y="20" width="14" height="16" rx="2" /></>,
  back: <><rect x="30" y="36" width="36" height="46" rx="4" /><rect x="39" y="20" width="18" height="16" rx="2" /><path d="M37 50h22M37 57h22M37 64h15M37 71h18" /></>,
  top: <><rect x="24" y="30" width="48" height="40" rx="6" /><rect x="36" y="38" width="24" height="24" rx="3" /></>,
  label: <><rect x="20" y="22" width="56" height="54" rx="3" /><path d="M32 38h32M38 48h20M34 58h28M40 66h16" /></>,
};

export function ShotGuide({ locale }: { locale: Locale }) {
  const t = guideCopy[locale];
  const id = `aipp-guide-title${locale === "en" ? "-en" : ""}`;
  return (
    <section className="aipp-section aipp-guide" aria-labelledby={id}>
      <div className="aipp-guide-head">
        <h2 id={id}>{t.title}</h2>
        <p>{t.intro}</p>
      </div>
      <ol className="aipp-shots">
        {shots.map((shot) => (
          <li key={shot.id}>
            <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path className="aipp-shot-corners" d="M8 22V8h14M74 8h14v14M88 74v14H74M22 88H8V74" />
              {drawings[shot.id]}
            </svg>
            <strong>{shot.name[locale]}</strong>
            <span>{shot.tip[locale]}</span>
          </li>
        ))}
      </ol>
      <div className="aipp-tips">
        <h3>{t.tipsTitle}</h3>
        <ul>{t.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
      </div>
    </section>
  );
}
