import { compareCopy, type Locale } from "./studio-data";

// Explicit roles: on phones the rows become a two-column grid, and changing `display` drops the table semantics.
export function StudioCompare({ locale }: { locale: Locale }) {
  const t = compareCopy[locale];
  const id = `aipp-vs-title${locale === "en" ? "-en" : ""}`;
  return (
    <section className="aipp-section aipp-vs" aria-labelledby={id}>
      <h2 id={id}>{t.title}</h2>
      <p className="aipp-vs-intro">{t.intro}</p>
      <table role="table" aria-labelledby={id}>
        <thead role="rowgroup"><tr role="row">{t.head.map((cell) => <th key={cell} role="columnheader" scope="col">{cell}</th>)}</tr></thead>
        <tbody role="rowgroup">
          {t.rows.map(([label, remote, studio]) => (
            <tr key={label} role="row"><th role="rowheader" scope="row">{label}</th><td role="cell">{remote}</td><td role="cell">{studio}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
