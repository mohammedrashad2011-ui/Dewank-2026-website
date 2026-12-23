// Server-only visuals for the Brand Naming offer: what the delivered files look like, the BITHAN path from name to
// identity, and the letters around the final call to action.
type Locale = "ar" | "en";

const docs = {
  ar: {
    label: "نموذج توضيحي لشكل التسليم",
    list: { title: "القائمة الأولى", count: "10–15 اسمًا", head: ["الاسم", "المعنى ومنطق الاختيار"], more: "بقية الأسماء بالشرح نفسه" },
    report: { title: "تقرير الترشيحات", count: "أفضل 3", criteria: ["التميز", "الوضوح", "قابلية التوسع", "سهولة الاستخدام"], extra: ["3 شعارات لفظية", "توجه أولي للعلامة"] },
    rows: [["سَمار", "من السَّمَر وجلسات المساء"], ["وَهَج", "ضوء ودفء في كلمة قصيرة"], ["نَجد", "جذر محلي واضح"]],
  },
  en: {
    label: "Illustrative sample of the delivery format",
    list: { title: "First list", count: "10–15 names", head: ["Name", "Meaning and reasoning"], more: "The remaining names, explained the same way" },
    report: { title: "Recommendation report", count: "Top 3", criteria: ["Distinctiveness", "Clarity", "Scalability", "Ease of use"], extra: ["3 taglines", "Initial brand direction"] },
    rows: [["Samar", "From samar, evening company"], ["Wahaj", "Light and warmth in a short word"], ["Najd", "A clear local root"]],
  },
} as const;
// Example marks only: they show how the comparison reads, for the three illustrative names above.
const marks = [[3, 3, 2], [3, 2, 3], [2, 3, 3], [3, 2, 3]];

export function DeliverySample({ locale }: { locale: Locale }) {
  const t = docs[locale];
  return (
    <figure className="dv">
      <figcaption>{t.label}</figcaption>
      <div className="dv-sheet dv-list">
        <p className="dv-head"><b>{t.list.title}</b><span>{t.list.count}</span></p>
        <p className="dv-cols"><span>{t.list.head[0]}</span><span>{t.list.head[1]}</span></p>
        <ol>{t.rows.map(([name, reason]) => <li key={name}><b>{name}</b><span>{reason}</span></li>)}</ol>
        <div className="dv-more" aria-hidden="true"><i /><i /><i /><i /></div>
        <p className="dv-note">{t.list.more}</p>
      </div>
      <div className="dv-sheet dv-report">
        <p className="dv-head"><b>{t.report.title}</b><span>{t.report.count}</span></p>
        <div className="dv-grid" aria-hidden="true">
          <span />{t.rows.map(([name]) => <b key={name}>{name}</b>)}
          {t.report.criteria.map((criterion, row) => [
            <span key={criterion}>{criterion}</span>,
            ...marks[row].map((score, column) => <i key={`${row}-${column}`}>{[1, 2, 3].map((dot) => <em key={dot} data-on={dot <= score || undefined} />)}</i>),
          ])}
        </div>
        <p className="dv-extra">{t.report.extra.map((item) => <span key={item}>{item}</span>)}</p>
      </div>
    </figure>
  );
}

const path = {
  ar: [["sketch", "الرسم الأول للاسم", "الرسم اليدوي الأصلي لاسم بثان"], ["logo", "الشعار المعتمد", "شعار BITHAN المعتمد بالأزرق الياقوتي على خلفية سوداء"], ["box", "علبة المجوهرات", "علبة مجوهرات سوداء تحمل شعار BITHAN"], ["bag", "حقيبة التسوق", "حقيبة تسوق سوداء تحمل شعار BITHAN"]],
  en: [["sketch", "The first drawing of the name", "The original hand drawing of the name Bithan"], ["logo", "The approved logo", "The approved BITHAN logo in sapphire blue on black"], ["box", "Jewellery box", "A black jewellery box with the BITHAN logo"], ["bag", "Shopping bag", "A black shopping bag with the BITHAN logo"]],
} as const;
const sizes: Record<string, [number, number]> = { sketch: [744, 488], logo: [760, 800], box: [496, 510], bag: [496, 510] };

// Crops of the approved boards published in the BITHAN case study.
export function BithanPath({ locale }: { locale: Locale }) {
  return (
    <div className="bp">
      {path[locale].map(([id, caption, alt]) => (
        <figure key={id} className={`bp-${id}`}>
          <picture>
            <source type="image/avif" srcSet={`/offers/naming/bithan-${id}.avif`} />
            <img src={`/offers/naming/bithan-${id}.webp`} width={sizes[id][0]} height={sizes[id][1]} alt={alt} loading="lazy" decoding="async" />
          </picture>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const closing = { ar: ["noon", "ain", "kaf", "meem"], en: ["A", "G", "K", "D"] } as const;
export function ClosingLetters({ locale }: { locale: Locale }) {
  return (
    <div className="cl" aria-hidden="true">
      {closing[locale].map((id) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={id} src={`/offers/naming/hero-${id}-420.webp`} width={420} height={420} alt="" loading="lazy" decoding="async" />
      ))}
    </div>
  );
}
