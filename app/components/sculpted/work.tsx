"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SculptedHome from "./home";
import { identityPortfolio } from "../../lib/identity-portfolio";
import { Controls, useSlides, WhatsApp } from "./interactive";
import { Icon } from "./symbols";
import s from "./work.module.css";

type Props = {
  locale: "ar" | "en";
  concepts: { name:string; type:string; challenge:string; decision:string; scope:string; target?:string; impact?:string }[];
  testimonials: { name:string; quote:string; country:string }[];
};
const groups = [["glowmore","clinika","dar-al-safa"],["arab-sun","vivantura"],["reachwayad","ikhtiyar"],["poppy-kidz-books"]];
const order = ["glowmore","reachwayad","arab-sun","clinika","ikhtiyar","poppy-kidz-books","dar-al-safa","vivantura"];

export default function Work({locale,concepts,testimonials}:Props) {
  const ar=locale==="ar";
  const path=(route:string)=>(ar?"":"/en")+route;
  const items=identityPortfolio(locale).sort((a,b)=>order.indexOf(a.key)-order.indexOf(b.key));
  const filters=ar?["الكل","الجمال والصحة","السفر","الخدمات","النشر"]:["All","Beauty & health","Travel","Services","Publishing"];
  const [filter,choose]=useState(0);
  const projects=items.filter(p=>!filter||groups[filter-1].includes(p.key));
  const hero=useSlides(items.length,ar);
  const [whole,setWhole]=useState(false);
  const slides=whole?items:projects;
  const gallery=useSlides(slides.length,ar);
  const reviews=useSlides(testimonials.length,ar);
  const dialog=useRef<HTMLDialogElement>(null);
  const current=items[hero.index], active=slides[gallery.index]||slides[0], review=testimonials[reviews.index];
  const arrow=<Icon name={ar?"ArrowUpLeft":"ArrowUpRight"}/>;
  const number=(n:number)=>String(n).padStart(2,"0");
  function open(index:number){
    gallery.select(index);
    dialog.current?.showModal();
  }
  const [metric,setMetric]=useState(0);
  const details=ar?[
    ["من الاستفسار إلى الحجز","سجّلنا الاستفسارات الواردة من الحملات في نظام إدارة العملاء، وربطنا كل محادثة بخطوة المتابعة التالية."],
    ["من الحجز إلى الحضور","بعد تحديد الموعد، يحصل العميل على تأكيد وتذكير عبر واتساب. الزيادة هنا بالنقاط المئوية في معدّل الحضور."],
    ["وقت فريق الاستقبال","انتقلت رسائل التأكيد والتذكير المتكررة إلى النظام الآلي، ما خفّف المتابعة اليدوية على فريق الاستقبال."]
  ]:[
    ["Enquiry to booking","We logged campaign enquiries in the CRM and linked each WhatsApp conversation to a follow-up step."],
    ["Booking to attendance","Clients received a WhatsApp confirmation and a reminder for their appointment. This change is measured in percentage points."],
    ["Reception workload","Automating routine confirmations and reminders reduced the manual follow-up required from reception."]
  ];
  const topics=ar?["تصميم الشعار","أبحاث السوق","تسمية العلامة"]:["Logo design","Market research","Brand naming"];
  const facts=ar?[
    ["+30%","تحسّن في تحويل الاستفسارات إلى حجوزات"],
    ["+25","نقطة زيادة في معدّل الحضور"],
    ["−40%","انخفاض في ضغط العمل على الاستقبال"]
  ]:[
    ["+30%","Improvement in enquiry-to-booking conversion"],
    ["+25","Percentage points in attendance rate"],
    ["−40%","Reduction in reception workload"]
  ];
  return <SculptedHome locale={locale}>
    <div className={s.page}>
      <section className={s.hero}>
        <div className={s.intro}>
          <div className={s.tag}>{ar?"أعمال ديوانك":"DEWANK PORTFOLIO"}</div>
          <h1>{ar?"أعمالنا":"Our work,"}<br/><em>{ar?"عن قرب.":"up close."}</em></h1>
          <p>{ar?"من اختيار اسم العلامة ورسم هويتها، إلى تحويل أول رسالة من العميل إلى حجز مؤكّد.":"From the name on a jewellery box to the WhatsApp conversation that becomes a confirmed booking."}</p>
          <div className={s.actions}>
            <a className={s.primary} href="#brand-identities">{ar?"استكشف الهويات":"View identities"} ↓</a>
            <a className={s.line} href="#case-studies">{ar?"دراسات الحالة":"Case studies"} ↓</a>
          </div>
        </div>
        <div className={s.show}>
          <button {...hero.swipe} className={s.cover} aria-haspopup="dialog" aria-label={(ar?"تكبير ":"Enlarge ")+current.name} onClick={()=>{setWhole(true);open(hero.index)}}>
            <Image key={current.key} src={current.image} width={current.width} height={current.height} alt={current.name} unoptimized priority />

          </button>
          <div className={s.caption}>
            <span dir="ltr">{number(hero.index+1)} / {number(items.length)}</span>
            <strong aria-live="polite"><bdi>{current.name}</bdi></strong>
            <button className={s.expand} aria-label={ar?"عرض الصورة كاملة":"Full image"} onClick={()=>{setWhole(true);open(hero.index)}}><Icon name="Plus"/></button>
            <Controls locale={locale} gallery step={hero.step}/>
          </div>
          <div className={s.track}><span style={{width:((hero.index+1)*100/items.length)+"%"}}/></div>
        </div>
      </section>

      <section className={s.pale} id="brand-identities"><div className={s.wrap}>
        <div className={s.tag}>{ar?"معرض الأعمال":"THE GALLERY"}</div>
        <h2 id="identity-work-title">{ar?"هويات بصرية.":"Visual identities."}</h2>
        <div className={s.filters} role="group" aria-labelledby="identity-work-title">
          {filters.map((label,i)=><button key={label} aria-pressed={filter===i} onClick={()=>{choose(i);gallery.select(0)}}>{label}<small>{i?groups[i-1].length:items.length}</small></button>)}
        </div>
        <div className={s.grid} key={filter}>
          {projects.map((item,i)=><button className={s.card} key={item.key} aria-haspopup="dialog" onClick={()=>{setWhole(false);open(i)}}>
            <span className={s.frame} style={{aspectRatio:item.ratio}}>
              <Image unoptimized src={item.imageSmall} width={item.width} height={item.height} alt="" />

            </span>
            <span className={s.meta}><strong><bdi>{item.name}</bdi></strong><span>{item.sector}</span><Icon name="Plus"/></span>
          </button>)}
        </div>
        <dialog className={s.dialog} ref={dialog} aria-labelledby="project-title"
          onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}
          onKeyDown={e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft")gallery.step((e.key==="ArrowLeft")===ar?1:-1)}}>
          <div className={s.viewer}>
            <button className={s.close} aria-label={ar?"إغلاق":"Close"} onClick={()=>dialog.current?.close()}><Icon name="X"/></button>
            <div className={s.board} {...gallery.swipe}><Image key={active.key} src={active.image} alt={active.name} width={active.width} height={active.height} unoptimized/></div>
            <div className={s.info}>
              <div aria-live="polite"><strong id="project-title">{active.name}</strong><p>{active.summary}</p></div>
              {slides.length>1&&<Controls locale={locale} gallery step={gallery.step}/>}
              <WhatsApp locale={locale} message={ar?"مرحبًا ديوانك، شاهدت مشروع "+active.name+" وأود مناقشة هوية مشروعي.":"Hello Dewank, I saw "+active.name+" and would like to discuss my brand."}/>
            </div>
            <div data-demo-tools="" className={s.related}>
              <Link data-demo-tools="" href={path("/branding")}>{ar?"خدمة بناء الهوية":"Brand identity service"} {arrow}</Link>
              <Link data-demo-tools="" href={path("/offers/visual-identity")}>{ar?"باقة الهوية البصرية":"Visual identity package"} {arrow}</Link>
            </div>
          </div>
        </dialog>
      </div></section>

      <section id="case-studies" className={s.studio}><div className={s.wrap}>
        <div className={s.tag}>{ar?"دراسة حالة  /  عيادة تجميل في البحرين":"CASE STUDY  /  BEAUTY CLINIC IN BAHRAIN"}</div>
        <h2>{ar?"من محادثة إلى موعد.":"From chat to appointment."}</h2>
        <p>{ar?"كانت الاستفسارات تصل من الحملات، لكن فريق الاستقبال يتابع كل محادثة يدويًا. ربطنا واتساب بنظام إدارة العملاء لتنظيم الاستفسارات وتأكيد الحجوزات وإرسال التذكيرات تلقائيًا.":"Campaigns brought enquiries, but the reception team had to follow up by hand. We connected WhatsApp to the clinic’s CRM to qualify enquiries, confirm bookings and automate reminders."}</p>
        <div className={s.stats} role="group" aria-label={ar?"اختر نتيجة لمعرفة تفاصيلها":"Select a result for details"}>{facts.map(([num,label],i)=><button type="button" key={num} aria-pressed={i===metric} onClick={()=>setMetric(i)}><strong dir="ltr">{num}</strong><span>{label}</span></button>)}</div>
        <div data-demo-tools="" className={s.insight} aria-live="polite"><b>{details[metric][0]}</b><p>{details[metric][1]}</p></div>
        <small>{ar?"النتائج تقريبية وتخصّ هذا المشروع فقط.":"Figures are approximate and specific to this project."}</small>
        <div className={s.actions}><Link className={s.line} href={ar?"/whatsapp-automation":"/en/whatsapp-crm-automation"}>{ar?"استكشف أتمتة واتساب":"Explore WhatsApp automation"}{arrow}</Link>
        <Link data-demo-tools="" className={s.line} href={path("/offers/whatsapp-automation-starter")}>{ar?"باقة بدء أتمتة واتساب":"WhatsApp starter package"}{arrow}</Link></div>
      </div></section>

      <section className={s.bithan} aria-labelledby="bithan-work-title">
        <Link className={s.poster} href={path("/work/bithan")}><Image src={path("/work/bithan/hero.svg")} alt="BITHAN Fine Jewelry" width={1126} height={1591} unoptimized /></Link>
        <div data-reveal>
          <div className={s.tag}>{ar?"دراسة حالة  /  مجوهرات":"CASE STUDY  /  FINE JEWELLERY"}</div>
          <h2 id="bithan-work-title">BITHAN</h2>
          <p>{ar?"بدأنا بتحديد مكان العلامة في سوق المجوهرات، ثم بحثنا في الأسماء ومعانيها وتوافرها. وبعد اختيار الاسم، صمّمنا الشعار والهوية وتطبيقاتها.":"We defined the brand’s place in fine jewellery, explored naming directions and checked the shortlist. Once the client chose BITHAN, we developed the mark, visual identity and applications."}</p>
          <Link className={s.primary} href={path("/work/bithan")}>{ar?"شاهد مراحل المشروع":"See the full project"}{arrow}</Link>
          <Link className={s.line} data-demo-tools="" href={path("/offers/name-identity")}>{ar?"باقة الاسم والهوية":"Name and identity package"}{arrow}</Link>
        </div>
      </section>

      <section id="concept-work" className={s.pale}><div className={s.wrap}>
        <div className={s.tag}>{ar?"مشاريع تصوّرية":"CONCEPT PROJECTS"}</div>
        <h2>{ar?"كيف نفكّر؟":"How we think."}</h2>
        <p>{ar?"ثلاثة تمارين تصميمية توضّح كيف نختار اتجاه العلامة. هذه المشاريع غير منفّذة لعملاء.":"Three independent design exercises that explore brand decisions. These are fictional briefs."}</p>
        <div className={s.concepts}>{concepts.map(c=><details name="concepts" key={c.name}>
          <summary><strong>{c.name}</strong><span>{c.type}</span><Icon name="Plus"/></summary>
          <div>{[c.challenge,c.decision,c.scope,c.impact||c.target].map((text,i)=><div key={i}><b>{(ar?["التحدّي","القرار","النطاق","الهدف"]:["Challenge","Decision","Scope","Intended outcome"])[i]}</b><p>{text}</p></div>)}</div>
        </details>)}</div>
      </div></section>
      <section className={s.wrap} id="testimonials-title">
        <div className={s.tag}>{ar?"من تجارب عملائنا":"CLIENT VOICES"}</div>
        <div data-demo-tools="" className={s.topics} role="group" aria-label={ar?"آراء حسب نوع المشروع":"Reviews by project type"}>
          {topics.map((topic,i)=><button type="button" key={topic} aria-pressed={reviews.index===i} onClick={()=>reviews.select(i)}>{topic}</button>)}
        </div>
        <figure key={review.name} aria-live="polite" {...reviews.swipe}>
          <blockquote>{ar?"«"+review.quote+"»":"“"+review.quote+"”"}</blockquote>
          <figcaption>{review.name} · {review.country}{ar&&<small>الرأي مترجم إلى العربية.</small>}</figcaption>
        </figure>
        <div className={s.controls}><Controls locale={locale} step={reviews.step}/></div>
      </section>
      <section className={s.studio}><div className={s.final}>
        <h2>{ar?"ما مشروعك القادم؟":"What’s your next project?"}</h2>
        <div className={s.actions}><WhatsApp locale={locale}/><Link className={s.line} href={path("/contact")}>{ar?"أرسل موجزًا":"Send a brief"}{arrow}</Link></div>
      </div></section>
    </div>
  </SculptedHome>;
}
