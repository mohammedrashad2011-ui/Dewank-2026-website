"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Sample = { file: string; sector: string; alt: string };
type Props = { items: Sample[]; ar: boolean; title: string; hero?: boolean };

export default function SocialShowcase({ items, ar, title, hero }: Props) {
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const start = useRef(0);
  const current = items[index];
  function open(i: number) {
    setIndex(i);
    modal.current?.showModal();
  }
  function move(step: number) {
    if (modal.current?.open) setIndex(i => (i + step + items.length) % items.length);
    else if (strip.current) {
      const row = strip.current;
      const distance = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
      const limit = row.scrollWidth - row.clientWidth;
      const position = Math.abs(row.scrollLeft);
      const next = step > 0 && position >= limit - 1 ? 0 : step < 0 && position < 1 ? limit : position + step * Math.abs(distance);
      row.scrollTo({ left: ar ? -next : next, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }
  const controls = <div className="show-controls" data-social-jump="">
    {[-1,1].map(step=><button type="button" key={step} onClick={()=>move(step)}
      aria-label={step === 1 ? (ar ? "النموذج التالي" : "Next design") : (ar ? "النموذج السابق" : "Previous design")}>
      <svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8" aria-hidden="true">
        <path d={step === (ar ? -1 : 1) ? "M3 12h18m-8-8 8 8-8 8" : "M21 12H3m8-8-8 8 8 8"}/>
      </svg>
    </button>)}
  </div>;
  return <>
    {hero ? <div className="show-deck" data-social-jump="">
      {[3,0,1].map(i=><button type="button" key={i} onClick={()=>open(i)} aria-haspopup="dialog"
        aria-label={(ar ? "تكبير تصميم " : "Enlarge design · ") + items[i].sector}>
        <Image src={items[i].file} alt="" width={1122} height={1402} sizes="(max-width:800px) 48vw, 26vw" loading="eager" fetchPriority={i===1?"high":"auto"}/>
      </button>)}
    </div> : <>
      {controls}
      <div className="sm-samples" role="region" aria-label={title} ref={strip} tabIndex={0}>
        {items.map(({file,alt,sector},i)=><figure key={file}>
          <button type="button" aria-haspopup="dialog" onClick={()=>open(i)}>
            <Image src={file} alt={alt} width={1122} height={1402} sizes="(max-width:640px) 70vw, 300px"/>
          </button>
          <figcaption>{sector}</figcaption>
        </figure>)}
      </div>
    </>}
    <dialog data-social-jump="" className="show-modal" aria-label={title} ref={modal}
      onClick={e=>{if(e.target===e.currentTarget) modal.current?.close()}}
      onKeyDown={e=>{if (e.key==="ArrowRight" || e.key==="ArrowLeft") move((e.key==="ArrowRight") !== ar ? 1 : -1)}}>
      <div>
        <button type="button" className="show-close" aria-label={ar ? "إغلاق" : "Close"} onClick={()=>modal.current?.close()}>×</button>
        <Image src={current.file} alt={current.alt} width={1122} height={1402} sizes="(max-width:640px) 94vw, 670px"
          onTouchStart={e=>{start.current=e.touches[0].clientX}}
          onTouchEnd={e=>{const delta=e.changedTouches[0].clientX-start.current;if(Math.abs(delta)>48)move((delta>0)===ar?1:-1)}}/>
        <div><span aria-live="polite">{current.sector} · <bdi>{index+1} / {items.length}</bdi></span>{controls}</div>
      </div>
    </dialog>
  </>;
}