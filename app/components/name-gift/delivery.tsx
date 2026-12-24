"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Shapes } from "@/app/lib/name-gift/public";
import { Art } from "./art";
import { giftHref } from "./studio";
import type { Locale } from "./copy";
import { track } from "./track";
import s from "./name-gift.module.css";

type Paid = { name: string; style: string; spelling: string; arabic: string; link: string; order: string; emailed: boolean; first: boolean };
type State = { at: "checking" } | { at: "paid"; paid: Paid } | { at: "failed"; code: string; order?: string };

const copy = {
  en: {
    checking: "Checking your payment", wait: "This takes a few seconds. Please keep this page open.",
    paid: (name: string) => `The files for ${name} are ready`, thanks: "Thank you. Your payment went through and the files are waiting below. Preparing the ZIP takes a few seconds after you click.",
    download: "Download the files", emailed: "We also sent the link to the email you paid with.", keep: "Save the files on your own device: the link stops working after 30 days.", order: "Order number:",
    help: "A problem with a file? Write to", retry: "Check again", back: "Back to the name", home: "Try another name",
    errors: {
      not_approved: ["You have not paid yet", "The payment was not finished, so nothing was charged. Go back and try again."],
      declined: ["The payment did not go through", "Your bank or card declined it, so nothing was charged. Go back and try another card or another way to pay."],
      refused: ["The payment was not accepted", "Nothing was charged. Go back and try again. If it happens twice, write to us and we will help."],
      pending: ["We are confirming your payment", "Some payments take longer, so please do not pay again. Check again in a minute, or open this page later from the same browser."],
      refunded: ["This order was refunded", "The money went back to you, so the files are no longer available."],
      missing: ["There is no order here", "Open this page from the browser you paid with, or use the link in our email."],
      other: ["We could not check the payment", "If you paid, your order is safe. Check again in a minute, or write to us with your order number."],
    },
  },
  ar: {
    checking: "نتأكد من الدفع", wait: "ثوانٍ قليلة. اترك هذه الصفحة مفتوحة.",
    paid: (name: string) => `ملفات ${name} جاهزة`, thanks: "شكرًا لك. تم الدفع والملفات في انتظارك. تجهيز ملف ZIP يأخذ ثوانٍ بعد الضغط.",
    download: "حمّل الملفات", emailed: "أرسلنا الرابط أيضًا إلى البريد الذي دفعت به.", keep: "احتفظ بالملفات نفسها على جهازك، فالرابط يتوقف بعد 30 يومًا.", order: "رقم الطلب:",
    help: "مشكلة في ملف؟ اكتب إلى", retry: "تحقق مرة أخرى", back: "العودة إلى الاسم", home: "جرّب اسمًا آخر",
    errors: {
      not_approved: ["لم يكتمل الدفع", "لم تنتهِ عملية الدفع، ولم يُخصم شيء. ارجع وحاول مرة أخرى."],
      declined: ["لم تتم عملية الدفع", "رفض البنك أو البطاقة العملية، ولم يُخصم شيء. ارجع وجرّب بطاقة أو وسيلة دفع أخرى."],
      refused: ["لم تُقبل عملية الدفع", "لم يُخصم شيء. ارجع وحاول مرة أخرى، وإن تكرر الأمر فراسلنا وسنساعدك."],
      pending: ["نؤكد عملية الدفع", "بعض المدفوعات تأخذ وقتًا أطول، فلا تدفع مرة أخرى. تحقق بعد دقيقة، أو افتح هذه الصفحة لاحقًا من المتصفح نفسه."],
      refunded: ["تم رد مبلغ هذا الطلب", "عاد المبلغ إليك، لذلك لم تعد الملفات متاحة."],
      missing: ["لا يوجد طلب هنا", "افتح هذه الصفحة من المتصفح الذي دفعت منه، أو استخدم الرابط الذي وصلك بالبريد."],
      other: ["لم نتمكن من التحقق من الدفع", "إن كنت قد دفعت فطلبك محفوظ. تحقق بعد دقيقة، أو راسلنا برقم الطلب."],
    },
  },
};
const KEY = "dewank-name-gift-order";
/** A reload shows the same order again. The sale is counted once. */
function firstTime(order: string) {
  try {
    if (sessionStorage.getItem(`${KEY}-counted`) === order) return false;
    sessionStorage.setItem(`${KEY}-counted`, order);
  } catch { /* storage can be blocked */ }
  return true;
}

export function Delivery({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [state, setState] = useState<State>({ at: "checking" });
  const [attempt, setAttempt] = useState(0);
  const [shapes, setShapes] = useState<Shapes | null>(null);

  useEffect(() => {
    let live = true;
    // The payment page comes back with the order in the address (PayPal: token, XPay: session). It is kept for a reload and removed from the address bar.
    const params = new URLSearchParams(window.location.search);
    let order = params.get("session") ?? params.get("token");
    try { if (order) sessionStorage.setItem(KEY, order); else order = sessionStorage.getItem(KEY); } catch { /* storage can be blocked */ }
    if (window.location.search) window.history.replaceState(null, "", window.location.pathname);
    void (async () => {
      if (!order) return { at: "failed", code: "missing" } as State;
      try {
        const response = await fetch("/api/name-gift/capture", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ order, locale }) });
        const answer = await response.json() as Paid & { error?: string };
        if (!response.ok) return { at: "failed", code: answer.error === "unknown_order" ? "missing" : answer.error ?? "other", order } as State;
        return { at: "paid", paid: answer } as State;
      } catch { return { at: "failed", code: "other", order } as State; }
    })().then(next => {
      if (!live) return;
      setState(next);
      // The drawing is a nicety: the download works without it.
      if (next.at === "paid") fetch(`/name-outlines/${next.paid.name}`).then(response => response.json()).then(drawn => { if (live) setShapes(drawn); }, () => undefined);
      if (next.at === "paid" && next.paid.first && firstTime(next.paid.order)) track("product_purchase", { product_id: "arabic-name-gift", value: 15, currency: "USD", language: locale });
    });
    return () => { live = false; };
  }, [attempt, locale]);

  const help = <small>{t.help} <a href="mailto:hello@dewank.com">hello@dewank.com</a></small>;
  if (state.at === "checking") return <section className={`${s.wrap} ${s.done}`} aria-live="polite" aria-busy="true"><h1>{t.checking}</h1><p>{t.wait}</p></section>;
  if (state.at === "paid") return <section className={`${s.wrap} ${s.done} ${s.received}`} aria-live="polite">
    <div>
    <h1>{t.paid(state.paid.spelling)}</h1><p>{t.thanks}</p>
    <div className={s.actions}><a className={s.cta} href={state.paid.link} download onClick={() => track("product_file_download", { product_id: "arabic-name-gift", language: locale })}>{t.download}</a><Link href={giftHref(locale)}>{t.home}</Link></div>
    <p>{state.paid.emailed ? `${t.emailed} ` : ""}{t.keep}</p>
    <small>{t.order} <bdi>{state.paid.order}</bdi></small>{help}
    </div>
    <div className={s.thumb}>{shapes?.[state.paid.style] ? <Art shape={shapes[state.paid.style]} theme="clay" label={state.paid.spelling} /> : null}</div>
  </section>;
  const [title, text] = t.errors[state.code as keyof typeof t.errors] ?? t.errors.other;
  const again = state.code === "pending" || !(state.code in t.errors);
  return <section className={`${s.wrap} ${s.done}`} aria-live="polite">
    <h1>{title}</h1><p>{text}</p>
    <div className={s.actions}>{again ? <button type="button" className={s.pay} onClick={() => { setState({ at: "checking" }); setAttempt(attempt + 1); }}>{t.retry}</button> : null}<Link className={again ? undefined : s.cta} href={`${giftHref(locale)}#order`}>{t.back}</Link></div>
    {again && state.order ? <small>{t.order} <bdi>{state.order}</bdi></small> : null}{help}
  </section>;
}
