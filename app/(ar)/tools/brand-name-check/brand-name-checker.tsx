"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { checkBrandName, type CheckId, type CheckResult, type NameCheck } from "@/app/lib/brand-name-check";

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

export function BrandNameChecker() {
  const inputId = useId();
  const [value, setValue] = useState("");
  const [result, setResult] = useState<NameCheck | null>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = checkBrandName(value);
    setResult(next);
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
            <div className="bnc-limits">
              <b>ما الذي لم يُفحص؟</b>
              <p>هذا فحص لشكل الاسم فقط. لا يعني أن الاسم متاح أو مقبول أو قابل للتسجيل. تحقق رسميًا قبل أن تعتمده:</p>
              <p className="bnc-official">
                <a href="https://mc.gov.sa/ar/eservices/Pages/ServiceDetails.aspx?sID=1" target="_blank" rel="noopener noreferrer">حجز الاسم التجاري (وزارة التجارة)</a>
                <a href="https://www.saip.gov.sa/ar/services/trademarks" target="_blank" rel="noopener noreferrer">العلامات التجارية (الهيئة السعودية للملكية الفكرية)</a>
              </p>
            </div>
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
