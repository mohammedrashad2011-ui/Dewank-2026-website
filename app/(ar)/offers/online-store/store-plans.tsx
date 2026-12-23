import { StoreOrderLink, StorePrice } from "./store-order";
import { planCopy, planOrder, type Locale } from "./store-data";

// The three packages and the table that compares them. Server rendered, so the text is in the HTML.

export function StorePlans({ locale }: { locale: Locale }) {
  const copy = planCopy[locale];
  return (
    <div className="os-plan-grid">
      {planOrder.map((key) => {
        const plan = copy.plans[key];
        const best = key === "sell";
        return (
          <article className="os-plan" key={key} id={`plan-${key}`} data-best={best ? "" : undefined}>
            <div className="os-plan-head"><h3>{plan.name}</h3>{best ? <span className="os-best">{copy.best}</span> : null}</div>
            <div><StorePrice plan={key} locale={locale} /><p className="os-once">{copy.from}. {copy.once}.</p></div>
            <p className="os-fits">{plan.fits}</p>
            <ul>{plan.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <StoreOrderLink locale={locale} plan={key} className={`button primary offer-consultation-cta${best ? "" : " os-quiet"}`} label={plan.cta} />
          </article>
        );
      })}
    </div>
  );
}

export function StoreCompareTable({ locale }: { locale: Locale }) {
  const copy = planCopy[locale];
  return (
    <table className="os-table">
      <thead><tr><th scope="col">{copy.feature}</th>{planOrder.map((key) => <th scope="col" key={key}>{copy.plans[key].name}</th>)}</tr></thead>
      <tbody>
        {copy.rows.map((row) => (
          <tr key={row.label}>
            <th scope="row">{row.label}</th>
            {row.values.map((value, index) => <td key={planOrder[index]}>{typeof value === "string" ? value : <span className={value ? "os-yes" : "os-no"} role="img" aria-label={value ? copy.yes : copy.no} />}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
