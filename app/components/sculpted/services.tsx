"use client";
import Link from "next/link";
import { useState } from "react";
import SculptedHome from "./home";
import { paths } from "../service-path-selector";
import { Sculpture, WhatsApp } from "./interactive";
import { Icon } from "./symbols";
import s from "./services.module.css";

type Service = { no:string; tone:string; href:string; text:string };
type Props = { locale:"ar"|"en"; items:Service[]; questions:readonly (readonly string[])[]; guides:{href:string;title:string}[] };

export default function Services({locale,items,questions,guides}:Props) {
  const ar=locale==="ar";
  const [focus,setFocus]=useState(1);
  const [group,setGroup]=useState("all");
  const current=paths[locale][focus];
  const goals=ar?["تمييز علامتي","جذب عملاء","زيادة التحويل","تنظيم المحتوى","تسريع الردود"]:["Build my brand","Get more leads","Convert visitors","Plan content","Reply faster"];
  const names=ar?["استراتيجية العلامة والهوية البصرية","تسمية العلامة وفحص التوافر","إدارة المحتوى والسوشيال ميديا","استراتيجية التسويق الرقمي","إعلانات جوجل وميتا","تصميم المواقع وتحسين التحويل","صفحات الهبوط والبيع","إنشاء المتاجر الإلكترونية","تحسين الظهور في محركات البحث والذكاء الاصطناعي","التحليلات وتتبّع التحويلات","أتمتة واتساب وإدارة العملاء","أتمتة الأعمال بالذكاء الاصطناعي","السيرة الذاتية والهوية المهنية"]:["Brand strategy","Visual identity","Brand naming","Social media and content","Digital marketing strategy","Google and Meta ads","Website design and conversion","Landing and sales pages","Online store design","Search and AI visibility","Analytics and conversion tracking","WhatsApp and CRM","AI automation"];
  const groups=ar?["الكل","العلامة","التسويق","المواقع والقياس","الأتمتة","المسار المهني"]:["All","Brand","Marketing","Web and analytics","Automation"];
  const keys=["all","brand","growth","web","automation","career"];
  const entries=items.map((item,i)=>({...item,name:names[i],category:item.tone.includes("career")?"career":item.tone}));
  const [query, setQuery] = useState("");
  const normalize = (value:string) => value.toLowerCase().normalize("NFKD").replace(/[\u064b-\u065f\u0640]/g, "").replace(/ى/g, "ي").replace(/ة/g, "ه").trim();
  const terms = normalize(query).split(/\s+/);
  const visible = entries.filter(item => {
    const search = normalize([item.name, item.text, item.href.replaceAll("-", " ")].join(" "));
    return (group === "all" || group === item.category) && terms.every(term => search.includes(term));
  });
  const arrow=<Icon name={ar?"ArrowUpLeft":"ArrowUpRight"}/>;
  const message=ar?"مرحبًا ديوانك، هدفي هو "+current.goal+" وأرغب في مناقشة "+current.service+".":"Hello Dewank, I want to "+current.goal.toLowerCase()+". Can we discuss "+current.service+"?";
  return <SculptedHome locale={locale}>
    <div className={s.page}>
      <section className={s.hero} id="services-explore">
        <div className={s.copy}>
          <div className={s.tag}>{ar?"خدمات ديوانك":"DEWANK SERVICES"}</div>
          <h1>{ar?"ما الذي تريد":"What do you"}<br/><em>{ar?"تحقيقه؟":"want to achieve?"}</em></h1>
          <p>{ar?"اختر هدفك لنقترح عليك خدمة تبدأ بها.":"Pick a goal to see where we’d start."}</p>
          <div className={s.serviceSearch} data-demo-tools="">
            <input type="search" value={query} onChange={e => {setQuery(e.target.value); setGroup("all");}}
              aria-label={ar?"ابحث في الخدمات":"Search services"} placeholder={ar?"ابحث عن خدمة مثل واتساب أو SEO":"Search for a service, e.g. WhatsApp or SEO"}/>
            <span role="status">{ar?"النتائج":"Results"} · {visible.length}</span>
            {(query || group!=="all") && <button type="button" onClick={()=>{setQuery("");setGroup("all");}}>{ar?"عرض الكل":"Reset"}</button>}
          </div>
          <div className={s.chips} role="group" aria-label={ar?"هدفك":"Your goal"}>
            {goals.map((g,i)=><button key={g} aria-pressed={i===focus} onClick={()=>setFocus(i)}>{i===focus&&<Icon name="Check"/>}{g}</button>)}
          </div>
          <a className={s.jump} href="#directory">{ar?"تصفّح كل الخدمات":"Browse all services"} ↓</a>
        </div>
        <div className={s.panel} aria-live="polite">
          <div className={s.row}><span className={s.tag}>{ar?"نقترح لك":"OUR PICK"}</span><span dir="ltr">0{focus+1} / 05</span></div>
          <div key={focus} className={s.recommend}>
            <div className={s.art}>{focus===0?<span className={s.ribbon}/>:<Sculpture position={[1,0,1,0,2][focus]}/>}</div>
            <h2>{current.service}</h2>
            <p>{current.reason}</p>
          </div>
          <div className={s.buttons}><Link href={current.href}>{ar?"تفاصيل الخدمة":"Explore service"}{arrow}</Link><Link href={current.offer}>{current.offerLabel}</Link></div>
        </div>
      </section>
      <section className={s.directory} id="directory">
        <div className={s.wrap}>
          <div className={s.tag}>{ar?"دليل الخدمات":"SERVICE DIRECTORY"}</div>
          <h2>{ar?"خدماتنا بالتفصيل.":"Explore our services."}</h2>
          <div className={s.chips} role="group" aria-label={ar?"نوع الخدمة":"Category"}>
            {groups.map((g,i)=><button key={g} aria-pressed={group===keys[i]} onClick={()=>setGroup(keys[i])}>{g}<small>{i?entries.filter(x=>x.category===keys[i]).length:entries.length}</small></button>)}
          </div>
          {!visible.length && <p>{ar?"جرّب كلمة أقصر أو اعرض كل الخدمات.":"Try a shorter term or reset the filters."}</p>}
          <div className={s.list} key={group}>{visible.map(item=><details key={item.no} name="service">
            <summary><small>{item.no}</small><strong>{item.name}</strong><span>{groups[keys.indexOf(item.category)]}</span><Icon name="Plus"/></summary>
            <div><p>{item.text}</p><Link href={item.href}>{ar?"عرض التفاصيل":"View details"}{arrow}</Link></div>
          </details>)}</div>
        </div>
      </section>
      <section className={s.help}>
        <div><div className={s.tag}>{ar?"أدلة ديوانك":"DEWANK GUIDES"}</div><h2>{ar?"قبل أن تختار.":"Before you decide."}</h2>
          {guides.map(g=><Link key={g.href} href={g.href}>{g.title}{arrow}</Link>)}
        </div>
        <div><div className={s.tag}>{ar?"أسئلة شائعة":"FAQ"}</div><h2>{ar?"أسئلة عملائنا.":"Common questions."}</h2>
          {questions.map(([q,a])=><details key={q} name="faq"><summary>{q}<Icon name="Plus"/></summary><p>{a}</p></details>)}
        </div>
      </section>
      <section id="project-goal" className={s.end}><div className={s.wrap}>
        <div className={s.goalCopy}>
        <div className={s.tag}>{ar?"هدفك":"YOUR GOAL"} &nbsp; / &nbsp; {goals[focus]}</div>
        <h2>{ar?"نتكلّم عن مشروعك؟":"Let’s discuss your project."}</h2>
        <WhatsApp locale={locale} message={message}/>
        </div>
        <div className={s.goalMotion} data-reveal aria-hidden="true">
          <span className={s.orbit}/><span className={s.goalMark}/>
        </div>
      </div></section>
    </div>
  </SculptedHome>;
}
