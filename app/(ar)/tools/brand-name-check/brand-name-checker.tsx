"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { checkBrandName, domainLabel, findKnownBrandMatch, withoutGenericWords, type BrandMatch, type CheckId, type CheckResult, type NameCheck } from "@/app/lib/brand-name-check";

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
const bandText = { good: "بداية جيدة", fair: "يحتاج تحسينًا", weak: "ضعيف نسبيًا" } as const;

function pushEvent(payload: Record<string, unknown>) {
  const win = window as Window & { dataLayer?: Record<string, unknown>[] };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push(payload);
}

function Improvements({ result }: { result: NameCheck }) {
  const tips: string[] = [];
  const stripped = withoutGenericWords(result.name);
  if (stripped) tips.push(`جرّب «${stripped}» بدل الاسم الحالي، فإزالة الكلمات الوصفية تجعل الاسم أخف وأكثر تميزًا.`);
  for (const r of result.results) {
    if (r.status === "pass") continue;
    if (r.id === "length" || r.id === "words") tips.push("اختصر إلى كلمة أو كلمتين.");
    if (r.id === "pronunciation") tips.push("بدّل حرفًا أو أكثر من الحروف صعبة النطق، أو جرّب اسمًا أقصر.");
    if (r.id === "spelling") tips.push("اختر اسمًا يُكتب بشكل واحد عند سماعه، وتجنب تكرار الحروف المتشابهة في الإملاء.");
    if (r.id === "symbols") tips.push("احذف الأرقام والرموز والشرطات.");
    if (r.id === "script") tips.push("اختر لغة واحدة للكتابة، ثم ثبّت الشكل اللاتيني للشعار والدومين.");
    if (r.id === "repetition") tips.push("غيّر الحرف أو الكلمة المتكررة.");
    if (r.id === "generic" && !stripped) tips.push("أضف كلمة مميزة تعبّر عن مشروعك بدل الاعتماد على الوصف العام.");
  }
  const unique = [...new Set(tips)].slice(0, 4);
  if (unique.length === 0) return null;
  return (
    <div className="bnc-improve">
      <b>كيف تحسّنه؟</b>
      <ul>{unique.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

export function BrandNameChecker() {
  const inputId = useId();
  const latinId = useId();
  const [value, setValue] = useState("");
  const [latin, setLatin] = useState("");
  const [result, setResult] = useState<NameCheck | null>(null);
  const [latinResult, setLatinResult] = useState<NameCheck | null>(null);
  const [match, setMatch] = useState<BrandMatch | null>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = checkBrandName(value);
    setResult(next);
    setLatinResult(latin.trim() ? checkBrandName(latin) : null);
    setMatch(next.empty ? null : findKnownBrandMatch(value, latin));
    // The typed name is never sent anywhere. Only the band and score are pushed.
    if (!next.empty) pushEvent({ event: "brand_name_check_run", score_band: next.band, score: next.score, language: "ar", page_path: "/tools/brand-name-check" });
  }

  return (
    <div className="bnc-tool">
      <form className="bnc-form" onSubmit={submit} noValidate>
        <label htmlFor={inputId}>اكتب الاسم الذي تفكر فيه</label>
        <div className="bnc-row">
          <input id={inputId} value={value} onChange={(e) => setValue(e.target.value)} maxLength={40} autoComplete="off" placeholder="مثال: نسيم" aria-describedby={`${inputId}-hint`} />
          <button type="submit" className="button primary">افحص الاسم</button>
        </div>
        <label htmlFor={latinId} className="bnc-optional">كتابته بالحروف اللاتينية (اختياري)</label>
        <input id={latinId} className="bnc-latin" value={latin} onChange={(e) => setLatin(e.target.value)} maxLength={40} autoComplete="off" dir="ltr" placeholder="Nasim" />
        <p id={`${inputId}-hint`} className="bnc-hint">يعمل الفحص داخل المتصفح. لا يُرسل الاسم إلى أي جهة ولا يُحفظ.</p>
      </form>

      <div className="bnc-result" aria-live="polite">
        {result?.empty ? <p className="bnc-empty">اكتب اسمًا من حرفين على الأقل ثم اضغط افحص.</p> : null}
        {result && !result.empty ? (
          <>
            <div className={`bnc-score bnc-${result.band}`}>
              <strong aria-label={`الدرجة ${result.score} من 100`}>{result.score}<small>/100</small></strong>
              <div><b>{bandText[result.band]}</b><span>تقييم شكلي لبناء الاسم «{result.name}»</span></div>
            </div>
            {result.capped ? <p className="bnc-cap">الدرجة محدودة لأن في الاسم مشكلة أساسية في معيار من المعايير الحاسمة (الطول أو الرموز أو الكلمات العامة).</p> : null}
            <ul className="bnc-list">
              {result.results.map((r) => (
                <li key={r.id} className={`bnc-${r.status}`}>
                  <span className="bnc-mark" aria-hidden="true">{mark[r.status]}</span>
                  <div><b>{labels[r.id]} <em>{statusText[r.status]}</em></b><p>{message(r)}</p></div>
                </li>
              ))}
            </ul>
            {match ? (
              <div className="bnc-warning" role="note">
                <b>تنبيه تشابه</b>
                <p>{match.kind === "same" ? "الاسم مطابق لعلامة معروفة" : match.kind === "close" ? "الاسم قريب جدًا من علامة معروفة" : "الاسم يتضمن اسم علامة معروفة أو يتضمنه"}: <bdi dir="ltr">{match.brand}</bdi>. هذا يرفع احتمال الرفض أو النزاع، فتحقق منه قبل أن تعتمده. القائمة المرجعية قصيرة، وغياب التنبيه لا يعني عدم وجود تشابه.</p>
              </div>
            ) : null}
            <Improvements result={result} />
            {latinResult && !latinResult.empty ? (
              <div className="bnc-latinbox">
                <b>شكل الاسم باللاتينية</b>
                <p><bdi dir="ltr" className="bnc-domain">{domainLabel(latin) || "—"}</bdi> · {domainLabel(latin).length} حرفًا. {domainLabel(latin).length > 15 ? "الدومين طويل نسبيًا." : "طول مناسب للدومين وحسابات التواصل."}</p>
                {latinResult.results.filter((r) => r.status !== "pass" && ["pronunciation", "spelling", "length", "repetition"].includes(r.id)).map((r) => <p key={r.id}>• {message(r)}</p>)}
              </div>
            ) : null}
            <div className="bnc-limits">
              <b>ما الذي لم يُفحص؟</b>
              <p>هذا فحص لشكل الاسم فقط. لا يعني أن الاسم متاح أو مقبول أو قابل للتسجيل. الحجز يقرره المركز السعودي للأعمال التابع لوزارة التجارة، وتسجيل العلامة يقرره بحث الهيئة السعودية للملكية الفكرية. تحقق من الجهتين قبل أن تعتمد الاسم.</p>
            </div>
            <details className="bnc-transfer">
              <summary>ماذا لو كان الاسم الذي أعجبك مسجلًا باسم شخص آخر؟</summary>
              <p>يمكن للمالك الجديد طلب نقل ملكية علامة تجارية مسجلة عبر خدمة نقل الملكية لدى الهيئة السعودية للملكية الفكرية، وتتم المعالجة عادة خلال 1 إلى 5 أيام عمل بعد اكتمال الطلب. المطلوب يختلف حسب صفة المالك الجديد، لكن الأساس عقد تنازل من المالك الحالي يتضمن اسم العلامة ورقم التسجيل وتاريخه وفئته وبيانات الطرفين، ومصدّق من الغرفة التجارية. إذا كانت العلامة محل نزاع يُعلَّق النقل حتى يُحسم قانونيًا، ويمكن نقل علامة مرهونة. للرسوم والتفاصيل المحدثة راجع الهيئة مباشرة، ولا يغني هذا الشرح عن استشارة قانونية.</p>
            </details>
            <div className="bnc-cta">
              <h3>تريد أسماء مدروسة بدل التجربة وحدك؟</h3>
              <p>نقترح لك قائمة قصيرة بأسماء مفحوصة مبدئيًا للمعنى والتشابه وتوفر الدومين وحسابات التواصل.</p>
              <Link className="button primary" href="/offers/brand-naming" onClick={() => pushEvent({ event: "brand_name_check_cta_click", score_band: result.band, language: "ar", page_path: "/tools/brand-name-check" })}>شاهد باقة اختيار الاسم <span>←</span></Link>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
