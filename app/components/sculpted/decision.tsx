"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { SelectorData } from "./decision-data";
import s from "./decision.module.css";

type Props = { data: SelectorData; ar: boolean; alternate?: SelectorData; offer?: boolean };

export default function Decision({ data, ar, alternate, offer }: Props) {
  const modal = useRef<HTMLDialogElement>(null);
  const [selected, choose] = useState(0);
  const [english, setEnglish] = useState(false);
  const { question, choices, subject } = english && alternate ? alternate : data;
  const rtl = ar && !english;
  const [label, tip, target] = choices[selected];
  const local = target.startsWith("@");
  const path = target.startsWith("/") || target.startsWith("#") ? target : "/offers/" + target;
  const href = rtl || path.startsWith("#") ? path : "/en" + path;
  const action = target === "/contact" ? (rtl ? "أرسل موجزًا" : "Send a brief")
    : target.includes("monthly-management") ? (rtl ? "قارن خطط الإدارة" : "Compare plans")
    : target.includes("#pricing") ? (rtl ? "قارن الباقات" : "Compare packages")
    : target.startsWith("/") ? (rtl ? "استكشف الخدمة" : "Explore service")
    : (rtl ? "شاهد الباقة" : "View package");
  function showPrice() {
    const dialog = modal.current;
    const root = dialog?.closest("main");
    const plans = root?.getElementsByClassName("os-plan") as HTMLCollectionOf<HTMLElement> | undefined;
    const panel = target === "@"
      ? root?.querySelector<HTMLElement>(".offer-price-panel")
      : root?.querySelectorAll<HTMLElement>(".aipp-package")[Number(target.slice(1))] ?? plans?.[Number(target.slice(1))];
    if (!panel) return;
    dialog?.close();
    panel.classList.add(s.priceFocus);
    panel.tabIndex = -1;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ behavior: "instant", block: "start" });
  }
  const message = rtl
    ? "مرحبًا ديوانك، أود مناقشة " + subject + ". " + "‹" + question + "› — " + label + ". ما الخطوة التالية؟"
    : "Hello Dewank, I am interested in " + subject + ". " + "‹" + question + "› — " + label + ". What is the next step?";
  const content = <div className={s.body} lang={rtl ? "ar" : "en"} dir={rtl ? "rtl" : "ltr"}>
    <div>
      <div className={s.top}>
        <small>{rtl ? "دليل الاختيار" : "QUICK GUIDE"}</small>
        {alternate && <button type="button" onClick={() => setEnglish(!english)}>{english ? "العربية" : "English"}</button>}
      </div>
      <strong id="decision-question">{question}</strong>
      <div className={s.choices} role="group" aria-labelledby="decision-question">
        {choices.map(([name], index) => (
          <button type="button" key={name} aria-pressed={selected === index} onClick={() => choose(index)}>{name}</button>
        ))}
      </div>
    </div>
    <div className={s.answer}>
      <p aria-live="polite" aria-atomic="true">{tip}</p>
      <div className={s.links}>
        {local
          ? <button type="button" onClick={showPrice}>{rtl ? "شاهد السعر والتفاصيل" : "See price and details"} ↓</button>
          : <Link data-demo-tools="" href={href} onClick={() => modal.current?.close()}>{action} {rtl ? "←" : "→"}</Link>}
        {!offer && <a data-demo-tools="" href={"https://wa.me/97339066649?text=" + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">{rtl ? "ناقش اختيارك على واتساب" : "Discuss on WhatsApp"} ↗</a>}
      </div>
    </div>
  </div>;

  if (!offer) return <div className={s.guide} data-demo-tools="">{content}</div>;
  return (
    <>
      <button className={s.trigger} type="button" aria-haspopup="dialog" onClick={() => modal.current?.showModal()}>
        {ar ? "ساعدني أختار" : "Help me choose"}
      </button>
      <dialog className={s.modal} ref={modal} aria-labelledby="decision-question"
        onClick={e => { if (e.target === e.currentTarget) modal.current?.close(); }}>
        <div className={s.inner}>
          <button type="button" className={s.close} aria-label={ar ? "إغلاق" : "Close"} onClick={() => modal.current?.close()}>×</button>
          {content}
        </div>
      </dialog>
    </>
  );
}

