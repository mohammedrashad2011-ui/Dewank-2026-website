"use client";

import "./article-reader.css";
import {useEffect,useRef,useState} from "react";

export default function ArticleReader({ar}:{ar:boolean}){
  const bar=useRef<HTMLDivElement>(null);
  const list=useRef<HTMLSelectElement>(null);
  const [large,setLarge]=useState(false);
  useEffect(()=>{
    const host=bar.current,select=list.current;
    const article=host?.closest("article");
    if(!host||!select||!article)return;
    const headings=Array.from(article.querySelectorAll<HTMLElement>(".article-body h2"));
    const links=Array.from(article.querySelectorAll<HTMLAnchorElement>('.article-side a[href^="#"]'));
    const tables=Array.from(article.querySelectorAll<HTMLElement>(".article-table"));
    headings.forEach((h,i)=>{
      select.add(new Option(h.innerText.trim(),String(i)));
    });
    const prior=new Map<HTMLElement,string|null>();
    let raf=0;
    function read(){
      raf=0;
      if(!host||!select||!article)return;
      const rect=article.getBoundingClientRect();
      const ratio=Math.min(1,Math.max(0,-rect.top/Math.max(1,rect.height-innerHeight)));
      host.style.setProperty("--read",String(ratio));
      const index=headings.reduce((last,h,i)=>h.getBoundingClientRect().top<=innerHeight*.32?i:last,-1);
      if(document.activeElement!==select)select.value=index<0?"":String(index);
      const id=headings[index]?.closest("[id]")?.id;
      for(const link of links){
        if(id && link.hash==="#"+id)link.setAttribute("aria-current","location");
        else link.removeAttribute("aria-current");
      }
    }
    function update(){if(!raf)raf=requestAnimationFrame(read)}
    function jump(){
      if(!select?.value)return;
      const target=headings[Number(select.value)];
      if(!target)return;
      if(!prior.has(target))prior.set(target,target.getAttribute("tabindex"));
      target.tabIndex=-1;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:"start"});
    }
    function resize(){
      for(const table of tables){
        const overflow=table.scrollWidth>table.clientWidth+1;
        if(overflow){
          table.tabIndex=0;
          table.setAttribute("role","region");
          table.setAttribute("aria-label",ar?"جدول قابل للتمرير أفقيًا":"Horizontally scrollable table");
        }else{
          table.removeAttribute("tabindex");table.removeAttribute("role");table.removeAttribute("aria-label");
        }
      }
      update();
    }
    const observer=new ResizeObserver(resize);
    observer.observe(article);
    select.addEventListener("change",jump);
    window.addEventListener("scroll",update,{passive:true});
    resize();
    return ()=>{
      observer.disconnect();
      window.removeEventListener("scroll",update);
      cancelAnimationFrame(raf);
      select.removeEventListener("change",jump);
      select.length=1;
      prior.forEach((value,h)=>value===null?h.removeAttribute("tabindex"):h.setAttribute("tabindex",value));
    };
  },[ar]);
  return <div ref={bar} className="guide-reader" data-demo-tools="" data-large={large}>
    <div>
      <label><span>{ar?"فهرس الدليل":"Contents"}</span>
        <select ref={list} aria-label={ar?"فهرس الدليل، انتقل إلى قسم":"Contents, jump to section"} defaultValue="">
          <option value="" disabled>{ar?"انتقل إلى قسم":"Jump to section"}</option>
        </select>
      </label>
      <button type="button" aria-pressed={large} onClick={()=>setLarge(!large)}>
        {large?(ar?"حجم عادي":"Normal text"):(ar?"تكبير الخط":"Larger text")}
      </button>
    </div>
  </div>;
}
