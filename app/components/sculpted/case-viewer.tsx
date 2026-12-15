"use client";

import {useEffect, useRef, useState} from "react";
import Image from "next/image";
import Link from "next/link";
import s from "./case-viewer.module.css";

const boards = [
  ["sketch", "الرسم الأولي", "Original sketch"],
  ["evolution", "تطوّر الرمز", "Mark evolution"],
  ["logo-suite", "نظام الشعار", "Logo suite"],
  ["palette", "لوحة الألوان", "Colour palette"],
  ["flat-variants", "نسخ الشعار", "Logo variants"],
  ["applications", "التطبيقات", "Applications"],
  ["delivery-logos", "التسليم النهائي", "Final assets"],
];

export function CaseViewer({ar}:{ar:boolean}) {
  const ref=useRef<HTMLDialogElement>(null);
  const [page,setPage]=useState(0);
  const [open,setOpen]=useState(false);
  const [zoom,setZoom]=useState(false);
  const [file,arabic,english]=boards[page];
  const title=ar?arabic:english;
  const src=(!ar && !["flat-variants","delivery-logos"].includes(file)?"/en":"")+"/work/bithan/"+file+".svg";
  useEffect(()=>{
    const root=ref.current?.closest(".bithan-case-content");
    if(!root)return;
    const nav=root.querySelector<HTMLElement>(".bithan-jump");
    const links=Array.from(root.querySelectorAll<HTMLAnchorElement>(".bithan-jump a"));
    const targets=links.map(link=>document.getElementById(link.hash.slice(1)));
    let current=-1, frame=0;
    function update(){
      frame=0;
      let index=0;
      targets.forEach((target,i)=>{if(target && target.getBoundingClientRect().top<=window.innerHeight*.35)index=i});
      if(index===current || !nav)return;
      const initial=current<0;
      links[current]?.removeAttribute("aria-current");
      current=index;
      const active=links[index];
      active.setAttribute("aria-current","location");
      // Never move the chapter rail under a pointer during hydration or keyboard navigation.
      if(initial || nav.matches(":focus-within, :hover"))return;
      const box=active.getBoundingClientRect();
      const area=nav.getBoundingClientRect();
      if(box.left<area.left || box.right>area.right)
        nav.scrollBy({left:box.left-area.left+(box.width-area.width)/2});
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(update)}
    function launch(e:Event){
      const button=e.target instanceof Element?e.target.closest("button[data-board]"):null;
      if(!button)return;
      const index=boards.findIndex(([name])=>name===button.getAttribute("data-board"));
      if(index<0)return;
      setPage(index);setOpen(true);ref.current?.showModal();
    }
    update();
    root.addEventListener("click",launch);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    return ()=>{
      root.removeEventListener("click",launch);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      cancelAnimationFrame(frame);
    };
  },[]);
  function move(step:number) {
    setZoom(false);
    setPage(value=>(value+step+boards.length)%boards.length);
  }
  return <div className={s.launch} data-demo-tools="">
    <button type="button" aria-haspopup="dialog" onClick={()=>{setOpen(true);ref.current?.showModal()}}>
      {ar?"تصفّح لوحات المشروع":"Browse project boards"} <span dir="ltr">01 — 07</span>
    </button>
    <dialog ref={ref} className={s.modal} aria-label={ar?"لوحات مشروع بيثان":"BITHAN project boards"}
      onClose={()=>{setOpen(false);setZoom(false);setPage(0)}}
      onKeyDown={event=>{
        if (!zoom && ["ArrowLeft","ArrowRight"].includes(event.key)){
          event.preventDefault();
          move((event.key==="ArrowLeft")===ar?1:-1);
        }
      }}>
      <div className={s.shell}>
        <div className={s.toolbar}>
          <b dir="ltr">BITHAN</b>
          <button type="button" onClick={()=>setZoom(!zoom)} aria-pressed={zoom}>{zoom?(ar?"ملاءمة":"Fit"):(ar?"تكبير +":"Zoom +")}</button>
          <button type="button" aria-label={ar?"إغلاق":"Close"} onClick={()=>ref.current?.close()}>×</button>
        </div>
        {open && <div key={src+zoom} className={s.art} data-zoom={zoom} tabIndex={zoom?0:undefined}>
          <Image src={src} alt={title+" · BITHAN"} width={1126} height={1591} unoptimized loading="eager"/>
        </div>}
        <div className={s.toolbar}>
          <button type="button" onClick={()=>move(-1)} aria-label={ar?"اللوحة السابقة":"Previous board"}>{ar?"→":"←"}</button>
          <div aria-live="polite"><small dir="ltr">0{page+1} / 07</small>{title}</div>
          <button type="button" onClick={()=>move(1)} aria-label={ar?"اللوحة التالية":"Next board"}>{ar?"←":"→"}</button>
        </div>
      </div>
    </dialog>
  </div>;
}

export function CasePaths({ar}:{ar:boolean}){
  const prefix=ar?"":"/en";
  return <nav data-demo-tools="" className={s.paths} aria-label={ar?"خدمات وباقات مرتبطة بالمشروع":"Related services and packages"}>
    <strong>{ar?"في أي مرحلة وصلت علامتك؟":"Where is your brand today?"}</strong>
    {[
      [ar?"أبحث عن اسم":"I need a name",ar?"خدمة التسمية":"Naming service",ar?"/services/brand-naming":"/brand-naming"],
      [ar?"أبدأ من الصفر":"Starting from scratch",ar?"باقة الاسم والهوية":"Name and identity package","/offers/name-identity"],
      [ar?"عندي اسم معتمد":"I have a name",ar?"باقة الهوية البصرية":"Visual identity package","/offers/visual-identity"]
    ].map(([label,text,href])=><Link key={href} data-demo-tools="" href={prefix+href}><span>{label}</span>{text} {ar?"←":"→"}</Link>)}
  </nav>;
}

export function Swatch({hex,ar}:{hex:string;ar:boolean}){
  const [result,setResult]=useState("");
  const timer=useRef<number|undefined>(undefined);
  useEffect(()=>()=>window.clearTimeout(timer.current),[]);
  async function copy(){
    try{
      await navigator.clipboard.writeText(hex);
      setResult(ar?"تم النسخ":"Copied");
    }catch{setResult(hex)}
    window.clearTimeout(timer.current);
    timer.current=window.setTimeout(()=>setResult(""),2200);
  }
  return <button type="button" className="bithan-swatch" data-demo-tools="" style={{background:hex}}
    onClick={copy} aria-label={(result||(ar?"نسخ HEX":"Copy HEX"))+" "+hex}>
    <span aria-live="polite">{result||(ar?"نسخ HEX":"Copy HEX")}</span>
  </button>
}

