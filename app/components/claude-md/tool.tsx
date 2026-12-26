"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { emptyAnswers, fields, fileLines, fileText, languageOrder, languages, limits, lineCount, markOf, rules, tasks, tones } from "@/app/lib/claude-md.mjs";
import s from "./claude-md.module.css";

export type Locale = "ar" | "en";
type Answers = { name: string; what: string; field: string; place: string; languages: string[]; tones: string[]; avoid: string; tasks: string[]; facts: string; rules: string[] };
type Group = "languages" | "tones" | "tasks" | "rules";
type Options = Record<string, Record<Locale, string[]>>;

const copy = {
  en: {
    example: "Fill in an example", clear: "Start again",
    business: "Your business", name: "Business name", what: "What do you sell, and who buys it?", whatHint: "One sentence is enough.",
    field: "Closest field", fieldHint: "We add the things Claude should be careful about.",
    customers: "Your customers", place: "Where are they?", placeHint: "City, country or online", reads: "What do they read?",
    voice: "How should it sound?", avoid: "Words you do not want", avoidHint: "Separate them with commas",
    tasks: "What will Claude help you with?", facts: "What should Claude never guess?", factsLabel: "One fact per line", factsHint: "Working hours: 9 to 6, Monday to Friday\nDelivery: 2 to 4 working days\nReturns: within 14 days",
    warn: "Leave out passwords and customers’ details.",
    rules: "House rules", rulesHint: "Untick what does not suit you.",
    file: "Your file", fileLanguage: "File language", lines: (n: number) => `${n} lines`, copy: "Copy the text", download: "Download the file",
    copied: "Copied. You can paste it now.", saved: "The file is in your downloads. Keep the name CLAUDE.md.", blocked: "The browser did not allow copying. Select the text and copy it by hand.", needName: "Write the business name first.", show: "See your file",
    sample: { name: "Example Coffee", what: "We sell freshly roasted coffee beans to people who brew at home.", field: "store", place: "United States", languages: ["en"], tones: ["friendly", "direct"], avoid: "premium, luxury", tasks: ["posts", "replies", "products"], facts: "Delivery: 2 to 4 working days\nReturns: sealed bags within 14 days\nRoasting day: every Sunday" },
  },
  ar: {
    example: "املأ بمثال", clear: "ابدأ من جديد",
    business: "مشروعك", name: "اسم المشروع", what: "ماذا تبيع، ومن يشتريه؟", whatHint: "جملة واحدة تكفي.",
    field: "أقرب مجال", fieldHint: "نضيف لك ما يجب أن ينتبه له Claude في هذا المجال.",
    customers: "عملاؤك", place: "أين هم؟", placeHint: "مدينة أو دولة أو أونلاين", reads: "بأي لغة تكتب لهم؟",
    voice: "ما الأسلوب الذي يشبهك؟", avoid: "كلمات لا تريدها", avoidHint: "افصل بينها بفاصلة",
    tasks: "في ماذا سيساعدك Claude؟", facts: "ما الذي لا يجوز أن يخمّنه؟", factsLabel: "معلومة في كل سطر", factsHint: "ساعات العمل: من 9 إلى 6، الأحد إلى الخميس\nالتوصيل: من يومين إلى 4 أيام\nالاسترجاع: خلال 14 يومًا",
    warn: "لا تكتب كلمات مرور ولا بيانات عملاء.",
    rules: "قواعد ثابتة", rulesHint: "أزل العلامة عمّا لا يناسبك.",
    file: "ملفك", fileLanguage: "لغة الملف", lines: (n: number) => `${n} ${n % 100 > 10 ? "سطرًا" : n % 100 > 2 ? "أسطر" : "سطر"}`, copy: "انسخ النص", download: "حمّل الملف",
    copied: "تم النسخ. يمكنك لصقه الآن.", saved: "الملف في مجلد التنزيلات. اترك اسمه CLAUDE.md كما هو.", blocked: "المتصفح لم يسمح بالنسخ. حدّد النص وانسخه بنفسك.", needName: "اكتب اسم المشروع أولًا.", show: "شاهد ملفك",
    sample: { name: "قهوة المثال", what: "نبيع حبوب قهوة طازجة التحميص لمن يحضّر قهوته في البيت.", field: "store", place: "السعودية", languages: ["saudi"], tones: ["friendly", "direct"], avoid: "فاخر، الأفضل", tasks: ["posts", "replies", "products"], facts: "التوصيل: من يومين إلى 4 أيام عمل\nالاسترجاع: للأكياس المغلقة خلال 14 يومًا\nيوم التحميص: كل أحد" },
  },
};
const fileName = "CLAUDE.md";

// Only the act of taking the file is counted. What the visitor typed or picked is never sent.
function track(source: "copy" | "file", language: Locale) {
  const win = window as Window & { dataLayer?: Record<string, unknown>[] };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ event: "gift_download", gift_id: "claude-md-generator", file_source: source, cta_location: "tool", language });
}

export function ClaudeMdTool({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = copy[locale];
  const [answers, setAnswers] = useState<Answers>(emptyAnswers as Answers);
  const [language, setLanguage] = useState<Locale>(locale);
  const [touched, setTouched] = useState("");
  const [message, setMessage] = useState("");
  const sheet = useRef<HTMLDivElement>(null), nameField = useRef<HTMLInputElement>(null);
  const lines = useMemo(() => fileLines(answers, language), [answers, language]);
  const text = useMemo(() => fileText(answers, language), [answers, language]);

  const set = (change: Partial<Answers>, line: string) => { setAnswers(now => ({ ...now, ...change })); setTouched(line); setMessage(""); };
  const toggle = (group: Group, key: string, line: string) => set({ [group]: answers[group].includes(key) ? answers[group].filter(one => one !== key) : [...answers[group], key] }, line);

  // The file follows the visitor: the line that just changed comes into view inside the sheet. The page itself never moves.
  useEffect(() => {
    const box = sheet.current, line = touched && box?.querySelector<HTMLElement>(`[data-line^="${touched}"]`);
    if (!box || !line) return;
    const top = line.offsetTop - 70, still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (line.offsetTop < box.scrollTop + 20 || line.offsetTop + line.offsetHeight > box.scrollTop + box.clientHeight - 20) box.scrollTo({ top, behavior: still ? "auto" : "smooth" });
  }, [touched, lines]);

  const named = () => {
    if (answers.name.trim()) return true;
    setMessage(t.needName);
    nameField.current?.focus();
    return false;
  };
  async function copyText() {
    if (!named()) return;
    try { await navigator.clipboard.writeText(text); setMessage(t.copied); track("copy", locale); } catch { setMessage(t.blocked); }
  }
  function download() {
    if (!named()) return;
    const url = URL.createObjectURL(new Blob([text], { type: "text/markdown;charset=utf-8" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: fileName });
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
    setMessage(t.saved); track("file", locale);
  }

  const chips = (group: Group, options: Options, line: string, keys = Object.keys(options)) => <div className={s.chips}>{keys.map(key =>
    <label key={key}><input type="checkbox" checked={answers[group].includes(key)} onChange={() => toggle(group, key, line.replace("*", key))} /><span>{options[key][locale][0]}</span></label>)}</div>;
  const started = answers !== emptyAnswers;

  return <section className={s.tool} id="tool">
    <div className={s.ask}>
      {children}
      <form onSubmit={event => event.preventDefault()}>
        <div className={s.quick}>
          <button type="button" onClick={() => { setAnswers({ ...(emptyAnswers as Answers), ...t.sample }); setTouched("name"); setMessage(""); }}>{t.example}</button>
          {started ? <button type="button" onClick={() => { setAnswers(emptyAnswers as Answers); setTouched("name"); setMessage(""); }}>{t.clear}</button> : null}
        </div>

        <fieldset><legend>{t.business}</legend>
          <label className={s.field}><span>{t.name}</span><input ref={nameField} dir="auto" value={answers.name} maxLength={limits.name} autoComplete="off" onChange={event => set({ name: event.target.value }, "name")} /></label>
          <label className={s.field}><span>{t.what}</span><textarea dir={answers.what ? "auto" : undefined} rows={2} value={answers.what} maxLength={limits.what} placeholder={t.whatHint} onChange={event => set({ what: event.target.value }, "what")} /></label>
          <div role="radiogroup" aria-label={t.field} className={s.group}><b>{t.field}</b><small>{t.fieldHint}</small>
            <div className={s.chips}>{Object.entries(fields as Options).map(([key, option]) => <label key={key}><input type="radio" name="field" checked={answers.field === key} onChange={() => set({ field: key }, "careful")} /><span>{option[locale][0]}</span></label>)}</div>
          </div>
        </fieldset>

        <fieldset><legend>{t.customers}</legend>
          <label className={s.field}><span>{t.place}</span><input dir={answers.place ? "auto" : undefined} value={answers.place} maxLength={limits.place} placeholder={t.placeHint} autoComplete="off" onChange={event => set({ place: event.target.value }, "place")} /></label>
          <div role="group" aria-label={t.reads} className={s.group}><b>{t.reads}</b>{chips("languages", languages as Options, "languages", locale === "ar" ? languageOrder.ar.slice(0, 5) : languageOrder.en)}</div>
        </fieldset>

        <fieldset><legend>{t.voice}</legend>
          {chips("tones", tones as Options, "tone-*")}
          <label className={s.field}><span>{t.avoid}</span><input dir={answers.avoid ? "auto" : undefined} value={answers.avoid} maxLength={limits.avoid} placeholder={t.avoidHint} autoComplete="off" onChange={event => set({ avoid: event.target.value }, "avoid")} /></label>
        </fieldset>

        <fieldset><legend>{t.tasks}</legend>{chips("tasks", tasks as Options, "task-*")}</fieldset>

        <fieldset><legend>{t.facts}</legend>
          <label className={s.field}><span>{t.factsLabel}</span><textarea dir={answers.facts ? "auto" : undefined} rows={4} value={answers.facts} maxLength={limits.facts} placeholder={t.factsHint} onChange={event => set({ facts: event.target.value }, "facts")} /></label>
          <small>{t.warn}</small>
        </fieldset>

        <fieldset><legend>{t.rules}</legend><small>{t.rulesHint}</small>
          <div className={s.ticks}>{Object.entries(rules as Options).map(([key, option]) => <label key={key}><input type="checkbox" checked={answers.rules.includes(key)} onChange={() => toggle("rules", key, `rule-${key}`)} /><span>{option[locale][0]}</span></label>)}</div>
        </fieldset>
      </form>
      {started ? <a className={s.peek} href="#file"><span>{t.show}</span><b>{t.lines(lineCount(text))}</b></a> : null}
    </div>

    <div className={s.side}>
      <div className={s.sheet} id="file">
        <header><h2 dir="ltr">{fileName}</h2>
          <div role="radiogroup" aria-label={t.fileLanguage}>{(["ar", "en"] as const).map(key => <label key={key} lang={key}><input type="radio" name="file-language" checked={language === key} onChange={() => setLanguage(key)} /><span>{key === "ar" ? "العربية" : "English"}</span></label>)}</div>
        </header>
        {/* The typed text shows here, so session recordings must not read it. */}
        <div className={s.page} ref={sheet} lang={language} dir={language === "ar" ? "rtl" : "ltr"} role="region" aria-label={t.file} tabIndex={0} data-live={touched ? "" : undefined} data-nosnippet="" data-clarity-mask="true">
          {lines.map(({ id, kind, text: words, hint }) => <p key={id} data-line={id} data-kind={kind} data-hint={hint ? "" : undefined}><i aria-hidden="true">{markOf(kind)}</i><span dir="auto">{words}</span></p>)}
        </div>
        <footer>
          <div><button type="button" className={s.main} onClick={download}>{t.download}</button><button type="button" onClick={() => void copyText()}>{t.copy}</button><small>{t.lines(lineCount(text))}</small></div>
          <p role="status">{message}</p>
        </footer>
      </div>
    </div>
  </section>;
}
