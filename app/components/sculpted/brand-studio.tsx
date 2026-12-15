"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { identityPortfolio, type IdentityLocale } from "../../lib/identity-portfolio";
import { Controls, useSlides } from "./interactive";
import "./brand-studio.css";

type Props = { locale: IdentityLocale };

export function IdentityGallery({ locale }: Props) {
  const ar = locale === "ar";
  const items = identityPortfolio(locale);
  const slides = useSlides(items.length, ar);
  const dialog = useRef<HTMLDialogElement>(null);
  const item = items[slides.index];
  const label = ar ? "من أعمال ديوانك" : "Selected identities";
  const controls = <div className="identity-tools">
    <div aria-live="polite" aria-atomic="true">
      <strong><bdi>{item.name}</bdi></strong>
      <span>{item.sector}</span>
    </div>
    <Controls locale={locale} step={slides.step} gallery />
  </div>;
  return <div className="identity-show" data-brand-tools="" role="region" aria-label={label}
    onKeyDown={e=>{
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        slides.step((e.key === "ArrowLeft") === ar ? 1 : -1);
      }
    }}>
    <div className="identity-label"><span>{label}</span><bdi>0{slides.index+1} / 0{items.length}</bdi></div>
    <button className="identity-board" type="button" {...slides.swipe} aria-haspopup="dialog"
      aria-label={(ar ? "تكبير الهوية " : "Expand identity ") + item.name} onClick={()=>dialog.current?.showModal()}>
      <Image key={item.key} src={item.imageSmall} alt={item.name} width={800} height={Math.round(800*item.height/item.width)} unoptimized priority />
      <span aria-hidden="true">⤢</span>
    </button>
    {controls}
    <dialog ref={dialog} aria-label={label} onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close()}}>
      <div>
        <button type="button" aria-label={ar ? "إغلاق" : "Close"} onClick={()=>dialog.current?.close()}>×</button>
        <div {...slides.swipe}>
          <Image src={item.image} width={item.width} height={item.height} alt={item.summary} unoptimized />
        </div>
        {controls}
      </div>
    </dialog>
  </div>;
}

export function NameStudio({ locale }: Props) {
  const ar = locale === "ar";
  const [name, setName] = useState("");
  const [tone, setTone] = useState(0);
  const tones = ar ? ["عاجي", "برتقالي", "أسود"] : ["Ivory", "Orange", "Black"];
  const sample = name.trim() || (ar ? "مدار" : "Mira");
  return <div className="name-studio" data-brand-tools="">
    <div className="name-print" data-tone={tone}>
      <svg viewBox="0 0 240 240" aria-hidden="true">
        {Array.from({length:18},(_,i)=><ellipse key={i} cx="120" cy="120" rx="114" ry="52" transform={`rotate(${i*10},120,120)`} />)}
      </svg>
      <bdi key={tone} style={{fontSize:Math.min(17,145 / Math.max(1,sample.length))+"cqw"}}>{sample}</bdi>
      <small>{ar ? "معاينة بصرية فقط" : "Visual preview only"}</small>
    </div>
    <div className="name-edit">
      <input dir="auto" aria-label={ar ? "اكتب اسم علامتك" : "Enter your brand name"} maxLength={24}
        placeholder={ar ? "جرّب اسمك هنا" : "Try a name here"} value={name} autoComplete="off"
        onChange={e=>setName(e.target.value)} />
      {tones.map((label,i)=><button type="button" key={i} aria-pressed={tone===i} aria-label={label}
        title={label} data-tone={i} onClick={()=>setTone(i)} />)}
    </div>
  </div>;
}
