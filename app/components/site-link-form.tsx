"use client";

import { useMemo, useRef, useState } from "react";
import { beforeEnding, useMessageOnClick } from "../(ar)/offers/use-message-on-click";

// The address of the visitor's current website, sent with any WhatsApp button on the page. Nothing is stored or fetched.
type Copy = { label: string; placeholder: string; send: string; plain: string; hint: string; endings: readonly string[]; sentence: (link: string) => string; arrow: string };
const copy: Readonly<Record<"ar" | "en", Copy>> = {
  ar: { label: "رابط موقعك الحالي", placeholder: "www.example.com", send: "أرسل الرابط على واتساب", plain: "ناقش مشروعك على واتساب", hint: "ليس لديك موقع بعد؟ اضغط الزر واكتب لنا نشاطك.", endings: ["النشاط هو: ", "نشاطي هو: "], sentence: (link) => `رابط موقعي الحالي: ${link} .`, arrow: "←" },
  en: { label: "Your current website", placeholder: "www.example.com", send: "Send the link on WhatsApp", plain: "Discuss your project on WhatsApp", hint: "No website yet? Press the button and tell us about your business.", endings: ["My business is: "], sentence: (link) => `My current website: ${link} .`, arrow: "→" },
};

export function SiteLinkForm({ locale, href }: { locale: "ar" | "en"; href: string }) {
  const t = copy[locale];
  const [value, setValue] = useState("");
  const send = useRef<HTMLAnchorElement>(null);
  const link = value.trim().replace(/\s+/g, "");
  useMessageOnClick(useMemo(() => {
    if (!link) return null;
    return (message: string) => {
      const ending = t.endings.find((text) => message.endsWith(text));
      return ending ? beforeEnding(message, ending, t.sentence(link)) : message;
    };
  }, [link, t]));

  return (
    <div className="slf">
      <label htmlFor="slf-link">{t.label}</label>
      <div>
        <input id="slf-link" type="text" inputMode="url" dir="ltr" value={value} maxLength={120} placeholder={t.placeholder} autoComplete="url" autoCapitalize="none" enterKeyHint="send" spellCheck={false} data-clarity-mask="true"
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => { if (event.key === "Enter" && link) send.current?.click(); }} />
        <a ref={send} className="button primary" href={href} target="_blank" rel="noopener noreferrer">{link ? t.send : t.plain} <span aria-hidden="true">{t.arrow}</span></a>
      </div>
      <p>{t.hint}</p>
    </div>
  );
}
