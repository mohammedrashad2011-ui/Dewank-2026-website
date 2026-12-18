"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { whatsappUrl } from "@/app/lib/whatsapp";
import { InlineOfferPrice } from "../../offers/inline-offer-price";
import { evaluateName, nameCheckWhatsappMessage, sectors, verdictLabels, withoutGenericWords, type CheckId, type CheckResult, type Evaluation, type Finding, type SectorId } from "@/app/lib/brand-name-check";

const labels: Record<CheckId, string> = {
  length: "الطول",
  words: "عدد الكلمات",
  pronunciation: "سهولة النطق",
  spelling: "وضوح الإملاء عند سماعه",
  symbols: "خلوّه من الأرقام والرموز",
  generic: "تميّزه عن الكلمات العامة",
  script: "لغة واحدة",
  repetition: "عدم التكرار",
};

function message({ id, status, detail }: CheckResult) {
  const ok = status === "pass";
  switch (id) {
    case "length":
      return ok ? `${detail} حرفًا، طول يسهل تذكره وكتابته.` : status === "warn" ? `${detail} حرفًا. الاسم طويل نسبيًا، والأقصر أسهل في التذكر وفي الدومين.` : `${detail} حرفًا. الطول خارج المدى المريح، بين 3 و14 حرفًا غالبًا.`;
    case "words":
      return ok ? "كلمة أو كلمتان، وهذا الأسهل للتذكر." : status === "warn" ? "ثلاث كلمات. اختصر إن أمكن." : "أربع كلمات أو أكثر. الاسم أقرب لجملة منه لاسم.";
    case "pronunciation":
      return ok ? "لا توجد مجموعات حروف صعبة النطق." : "فيه حروف أو تتابع حروف قد يصعب نطقه على جمهور أوسع، وخاصة غير الناطقين بالعربية.";
    case "spelling":
      return ok ? "إملاؤه واضح عند ذكره شفهيًا." : "فيه حروف يتشابه إملاؤها عند السماع (مثل ة/ه أو ى/ي أو أ/إ)، فقد يُكتب بأكثر من شكل.";
    case "symbols":
      return ok ? "لا أرقام ولا رموز." : status === "warn" ? "فيه رقم أو شرطة. هذا يصعّب البحث عن الاسم وكتابته." : "فيه رموز لا يمكن كتابتها بسهولة في دومين أو حساب تواصل.";
    case "generic":
      return ok ? "الاسم لا يعتمد على كلمات وصفية عامة." : status === "warn" ? "فيه كلمة وصفية عامة. اجعل الجزء المميز هو الأساس." : "الاسم كله كلمات وصفية عامة، ويصعب تمييزه أو حمايته.";
    case "script":
      return ok ? "مكتوب بلغة واحدة، فيسهل توحيده على الشعار والدومين." : "يجمع العربية واللاتينية. اختر كتابة موحدة للشعار والدومين.";
    case "repetition":
      return ok ? "لا تكرار ملحوظ." : "فيه حرف يتكرر ثلاث مرات أو كلمة مكررة، وهذا يضعف الشكل.";
  }
}

const mark = { pass: "✓", warn: "!", fail: "✕" } as const;
const statusText = { pass: "جيد", warn: "ملاحظة", fail: "مشكلة" } as const;
const sevMark = { ok: "✓", low: "i", medium: "!", high: "✕" } as const;
const sevText = { ok: "جيد", low: "للعلم", medium: "ملاحظة", high: "مشكلة" } as const;
const verdictText = verdictLabels;
const easeText = { good: "سهل", fair: "متوسط", weak: "صعب" } as const;

function pushEvent(payload: Record<string, unknown>) {
  const win = window as Window & { dataLayer?: Record<string, unknown>[] };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push(payload);
}

function FindingList({ items }: { items: Finding[] }) {
  return (
    <ul className="bnc-list">
      {items.map((f) => (
        <li key={f.id} className={`bnc-sev-${f.severity}`}>
          <span className="bnc-mark" aria-hidden="true">{sevMark[f.severity]}</span>
          <div><b><em>{sevText[f.severity]}</em></b><p>{f.text}</p></div>
        </li>
      ))}
    </ul>
  );
}

function tipsFor(result: Evaluation) {
  const tips: string[] = [];
  const stripped = withoutGenericWords(result.ease.name);
  if (stripped) tips.push(`جرّب «${stripped}» بدل الاسم الحالي، فإزالة الكلمات الوصفية تجعل الاسم أخف وأكثر تميزًا.`);
  if (result.match) tips.push("ابتعد عن الاسم المعروف المشابه، واختر كلمة جديدة أو مركبة لا يحملها أحد في مجالك.");
  if (result.distinctiveness.some((f) => f.id === "descriptive" && f.severity !== "ok") && !stripped) tips.push("أضف كلمة مميزة تعبّر عن مشروعك بدل الاعتماد على الكلمات التي تصف نشاطك.");
  for (const r of result.ease.results) {
    if (r.status === "pass") continue;
    if (r.id === "length" || r.id === "words") tips.push("اختصر إلى كلمة أو كلمتين.");
    if (r.id === "pronunciation") tips.push("بدّل حرفًا أو أكثر من الحروف صعبة النطق، أو جرّب اسمًا أقصر.");
    if (r.id === "spelling") tips.push("اختر اسمًا يُكتب بشكل واحد عند سماعه، وتجنب تكرار الحروف المتشابهة في الإملاء.");
    if (r.id === "symbols") tips.push("احذف الأرقام والرموز والشرطات.");
    if (r.id === "script") tips.push("اختر لغة واحدة للكتابة، ثم ثبّت الشكل اللاتيني للشعار والدومين.");
    if (r.id === "repetition") tips.push("غيّر الحرف أو الكلمة المتكررة.");
  }
  return [...new Set(tips)].slice(0, 4);
}

export function BrandNameChecker() {
  const inputId = useId();
  const latinId = useId();
  const sectorId = useId();
  const [value, setValue] = useState("");
  const [latin, setLatin] = useState("");
  const [sector, setSector] = useState<SectorId>("none");
  const [result, setResult] = useState<Evaluation | null>(null);
  const [busy, setBusy] = useState(false);
  // Names tried in this visit, kept in memory only. Cleared when the page closes.
  const [tried, setTried] = useState<Array<{ name: string; verdict: Evaluation["verdict"]; band: Evaluation["ease"]["band"] }>>([]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    let pool: string[] = [];
    try {
      // Bundled public name list, loaded on first use only. If it fails, the shorter built-in list is still used.
      pool = (await import("@/app/lib/known-brands.json")).default as string[];
    } catch {
      pool = [];
    }
    const next = evaluateName({ name: value, latin, sector }, pool);
    setResult(next);
    setBusy(false);
    if (!next.ease.empty) setTried((list) => [{ name: next.ease.name, verdict: next.verdict, band: next.ease.band }, ...list.filter((x) => x.name !== next.ease.name)].slice(0, 5));
    // The typed name is never sent anywhere. Only the verdict, sector and ease band are pushed.
    if (!next.ease.empty) pushEvent({ event: "brand_name_check_run", verdict: next.verdict, sector, score_band: next.ease.band, language: "ar", page_path: "/tools/brand-name-check" });
  }

  const tips = result && !result.ease.empty ? tipsFor(result) : [];

  return (
    <div className="bnc-tool">
      <form className="bnc-form" onSubmit={submit} noValidate>
        <label htmlFor={inputId}>اكتب الاسم الذي تفكر فيه</label>
        <div className="bnc-row">
          <input id={inputId} value={value} onChange={(e) => setValue(e.target.value)} maxLength={40} autoComplete="off" placeholder="مثال: نسيم" aria-describedby={`${inputId}-hint`} />
          <button type="submit" className="button primary" disabled={busy}>{busy ? "جارٍ الفحص…" : "افحص الاسم"}</button>
        </div>
        <div className="bnc-extras">
          <div>
            <label htmlFor={sectorId} className="bnc-optional">قطاع مشروعك (اختياري)</label>
            <select id={sectorId} className="bnc-select" value={sector} onChange={(e) => setSector(e.target.value as SectorId)}>
              {sectors.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={latinId} className="bnc-optional">كتابته بالحروف اللاتينية (اختياري)</label>
            <input id={latinId} className="bnc-latin" value={latin} onChange={(e) => setLatin(e.target.value)} maxLength={40} autoComplete="off" dir="ltr" placeholder="Nasim" />
          </div>
        </div>
        <p id={`${inputId}-hint`} className="bnc-hint">يعمل الفحص داخل المتصفح. لا يُرسل الاسم إلى أي جهة ولا يُحفظ.</p>
      </form>

      <div className="bnc-result" aria-live="polite">
        {result?.ease.empty ? <p className="bnc-empty">اكتب اسمًا من حرفين على الأقل ثم اضغط افحص.</p> : null}
        {result && !result.ease.empty ? (
          <>
            <div className={`bnc-verdict bnc-v-${result.verdict}`}>
              <small>الخلاصة عن «{result.ease.name}»</small>
              <strong>{verdictText[result.verdict]}</strong>
              <p>{result.reason}</p>
            </div>

            <section className="bnc-card" aria-labelledby={`${inputId}-d`}>
              <h3 id={`${inputId}-d`}>التميّز <span>هل يمكن تمييزه وحمايته؟</span></h3>
              <FindingList items={result.distinctiveness} />
            </section>

            <section className="bnc-card" aria-labelledby={`${inputId}-r`}>
              <h3 id={`${inputId}-r`}>الجاهزية <span>الدومين والحسابات والكتابة</span></h3>
              {result.readiness.length ? <FindingList items={result.readiness} /> : <p className="bnc-none">لا ملاحظات إضافية.</p>}
            </section>

            <section className="bnc-card" aria-labelledby={`${inputId}-e`}>
              <h3 id={`${inputId}-e`}>سهولة الاسم <span>{easeText[result.ease.band]} · تقيس سهولة التذكر والنطق فقط، لا التميّز ولا التوفر</span></h3>
              {result.ease.capped ? <p className="bnc-cap">الدرجة محدودة لأن في الاسم مشكلة أساسية في معيار حاسم (الطول أو الرموز أو الكلمات العامة).</p> : null}
              <details>
                <summary>عرض المعايير الثمانية</summary>
                <ul className="bnc-list">
                  {result.ease.results.map((r) => (
                    <li key={r.id} className={`bnc-${r.status}`}>
                      <span className="bnc-mark" aria-hidden="true">{mark[r.status]}</span>
                      <div><b>{labels[r.id]} <em>{statusText[r.status]}</em></b><p>{message(r)}</p></div>
                    </li>
                  ))}
                </ul>
              </details>
            </section>

            {tips.length ? (
              <div className="bnc-improve">
                <b>كيف تحسّنه؟</b>
                <ul>{tips.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ) : null}

            <div className="bnc-limits">
              <b>حدود هذا الفلتر</b>
              <p>هذا فلتر آلي لتصفية أفكارك على جهازك، وليس بحثًا قانونيًا. نقارن الاسم بنحو 5 آلاف اسم معروف من بيانات عامة، ولا تغطي القائمة كل العلامات، ولا تعني الخلاصة أن الاسم متاح أو مقبول أو قابل للتسجيل. الحجز يقرره المركز السعودي للأعمال التابع لوزارة التجارة، وتسجيل العلامة يقرره بحث الهيئة السعودية للملكية الفكرية. تحقق من الجهتين قبل أن تعتمد الاسم.</p>
            </div>
            <details className="bnc-transfer">
              <summary>ماذا لو كان الاسم الذي أعجبك مسجلًا باسم شخص آخر؟</summary>
              <p>يمكن للمالك الجديد طلب نقل ملكية علامة تجارية مسجلة عبر خدمة نقل الملكية لدى الهيئة السعودية للملكية الفكرية، وتتم المعالجة عادة خلال 1 إلى 5 أيام عمل بعد اكتمال الطلب. المطلوب يختلف حسب صفة المالك الجديد، لكن الأساس عقد تنازل من المالك الحالي يتضمن اسم العلامة ورقم التسجيل وتاريخه وفئته وبيانات الطرفين، ومصدّق من الغرفة التجارية. إذا كانت العلامة محل نزاع يُعلَّق النقل حتى يُحسم قانونيًا، ويمكن نقل علامة مرهونة. للرسوم والتفاصيل المحدثة راجع الهيئة مباشرة، ولا يغني هذا الشرح عن استشارة قانونية.</p>
            </details>
            {tried.length > 1 ? (
              <section className="bnc-card" aria-labelledby={`${inputId}-c`}>
                <h3 id={`${inputId}-c`}>الأسماء التي جربتها <span>للمقارنة في هذه الزيارة فقط، ولا تُحفظ</span></h3>
                <div className="bnc-compare"><table><thead><tr><th>الاسم</th><th>الخلاصة</th><th>سهولة الاسم</th></tr></thead><tbody>
                  {tried.map((x) => <tr key={x.name} className={`bnc-v-${x.verdict}`}><td>{x.name}</td><td>{verdictText[x.verdict]}</td><td>{easeText[x.band]}</td></tr>)}
                </tbody></table></div>
              </section>
            ) : null}
            <div className="bnc-cta">
              <h3>{result.verdict === "risk" ? "هذا الاسم يحتاج بديلًا. نقترح لك أسماء أقوى." : result.verdict === "revise" ? "الاسم قريب. نطوّره أو نقترح بدائل أقوى." : "اسم واعد. قبل أن تعتمده نختار معك الأفضل."}</h3>
              <p>الفلتر الآلي يصفّي الأفكار. باقة اختيار الاسم تضيف بحثًا بشريًا: 10–15 اسمًا مدروسًا، وأفضل 3 ترشيحات، وفحصًا مبدئيًا للمعنى والنطق والتشابه والدومين وحسابات التواصل. تبدأ من <InlineOfferPrice offerKey="brand-naming" />.</p>
              <div className="bnc-cta-row">
                <a className="button primary" href={whatsappUrl(nameCheckWhatsappMessage({ name: result.ease.name, verdict: result.verdict, sector, tried: tried.map((x) => x.name) }))} onClick={() => pushEvent({ event: "brand_name_check_whatsapp_click", verdict: result.verdict, sector, names_tried: tried.length, language: "ar", page_path: "/tools/brand-name-check" })}>اسأل عن باقة الاسم على واتساب <span>←</span></a>
                <Link className="bnc-secondary" href="/offers/brand-naming" onClick={() => pushEvent({ event: "brand_name_check_cta_click", verdict: result.verdict, language: "ar", page_path: "/tools/brand-name-check" })}>شاهد تفاصيل الباقة والسعر</Link>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
