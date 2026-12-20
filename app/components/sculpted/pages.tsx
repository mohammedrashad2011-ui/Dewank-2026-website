"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import SculptedHome from "./home";
import { Sculpture, WhatsApp, useSlides, type Props } from "./interactive";
import { Icon } from "./symbols";
import s from "./pages.module.css";

type Guide = { href:string; title:string; description:string; category:string };
type Entry = { title:string; text:string };
const groupPatterns = [/google-ads|ad-to-whatsapp/,/crm|automation|ai-agent/,/website|seo-/,/social-media|brand/];
function topic(guide:Guide) {
  const index=groupPatterns.findIndex(pattern=>pattern.test(guide.href));
  return index===-1?1:index+2;
}
function normalize(value:string){
  return value.toLowerCase().replace(/[أإآ]/g,"ا").replace(/[\u064b-\u065f\u0640]/g,"").replace(/ى/g,"ي").replace(/ة/g,"ه");
}
function Arrow({ar}:{ar:boolean}){
  return <Icon name={ar?"ArrowUpLeft":"ArrowUpRight"}/>;
}
function NextStep({locale}: Props) {
  const ar=locale==="ar";
  return <section className={s.dark}>
    <div className={s.next}>
      <h2>{ar?"ما الذي تريد تطويره؟":"What would you like to improve?"}</h2>
      <Link className={s.pill} href={ar?"/contact":"/en/contact"}>{ar?"حدّثنا عن مشروعك":"Tell us about your project"}<Arrow ar={ar}/></Link>
    </div>
  </section>;
}

export function GrowthGuides({locale,guides,promo}:Props & {guides:Guide[];promo?:ReactNode}) {
  const ar=locale==="ar";
  const [query,search]=useState("");
  const [filter,choose]=useState(0);
  const groups=ar?["الكل","التخطيط والقياس","الإعلانات","الأتمتة","المواقع والبحث","العلامة والمحتوى"]:["All","Planning & KPIs","Advertising","Automation","Web & search","Brand & content"];
  const picks=["marketing-plan-template","google-ads-clicks-no-leads","whatsapp-crm-automation"].map(slug=>guides.find(g=>g.href.endsWith("/"+slug))).filter((g):g is Guide=>!!g);
  const {index,step,swipe}=useSlides(picks.length,ar);
  const pick=picks[index];
  const visible=guides.filter(g=>{
    const key=topic(g);
    const haystack=normalize([g.title,g.description,g.category,groups[key],g.href.split("/").pop()].join(" "));
    return (!filter||filter===key)&&normalize(query.trim()).split(/\s+/).every(word=>haystack.includes(word));
  });
  return <SculptedHome locale={locale}>
    <div className={s.page}>
      <section className={s.hero}>
        <div>
          <div className={s.tag}>{ar?"أدلة النمو":"GROWTH GUIDES"}</div>
          <h1>{ar?"سؤالك اليوم،":"Your question."}<br/><em>{ar?"خطوتك القادمة.":"Your next step."}</em></h1>
          <p>{ar?"من تخطيط ميزانية الإعلان إلى فهم سبب ضياع الاستفسارات. ابحث عن السؤال الذي يشغلك.":"Explore practical answers on planning campaigns, tracking enquiries and turning visits into bookings."}</p>
          <a className={s.pill} href="#library">{ar?"تصفّح الأدلة":"Browse guides"} ↓</a>
        </div>
        <div className={s.feature} {...swipe}>
          <div className={s.row}><span className={s.tag}>{ar?"اختيارات ديوانك":"EDITOR’S PICKS"}</span><span dir="ltr">0{index+1} / 0{picks.length}</span></div>
          <div aria-live="polite"><Link href={pick.href} className={s.pick} key={pick.href}>
            <div className={s.art}><Sculpture position={[1,0,2][index]}/></div>
            <h2>{pick.title}</h2>
          </Link></div>
          <div className={s.row}>
            <Link className={s.line} href={pick.href}>{ar?"اقرأ الدليل":"Read guide"}<Arrow ar={ar}/></Link>
            <div className={s.controls}>
              <button onClick={()=>step(-1)} aria-label={ar?"الدليل السابق":"Previous guide"}><Icon name={ar?"ArrowRight":"ArrowLeft"}/></button>
              <button onClick={()=>step(1)} aria-label={ar?"الدليل التالي":"Next guide"}><Icon name={ar?"ArrowLeft":"ArrowRight"}/></button>
            </div>
          </div>
        </div>
      </section>
      <section id="library" className={s.pale}>
        <div className={s.wrap}>
          {promo}
          <div className={s.tools}>
            <h2>{ar?"مكتبة الأدلة.":"Guide library."}</h2>
            <label className={s.search}>
              <input type="search" value={query} onChange={e=>search(e.target.value)} aria-label={ar?"ابحث في الأدلة":"Search guides"} placeholder={ar?"ابحث عن موضوع، مثل واتساب":"Search a topic, e.g. WhatsApp"}/>
              <span aria-hidden="true"/>
            </label>
          </div>
          <div className={s.filters} role="group" aria-label={ar?"الموضوع":"Topic"}>
            {groups.map((label,i)=><button key={label} aria-pressed={filter===i} onClick={()=>choose(i)}>{label}</button>)}
          </div>
          <div className={s.count} role="status">{ar?"عدد الأدلة":"Guides found"} · {visible.length}</div>
          <div className={s.cards}>
            {visible.map(g=><Link key={g.href} className={s.card} href={g.href}>
              <div className={s.row}><span className={s.tag}>{groups[topic(g)]}</span><span className={s.circle}><Arrow ar={ar}/></span></div>
              <h3>{g.title}</h3><p>{g.description}</p>
            </Link>)}
          </div>
          {!visible.length&&<div className={s.empty}><h3>{ar?"لم نجد دليلًا مطابقًا.":"No matching guides."}</h3>
            <button className={s.pill} onClick={()=>{choose(0);search("")}}>{ar?"عرض كل الأدلة":"Show all guides"}</button></div>}
        </div>
      </section>
      <NextStep locale={locale}/>
    </div>
  </SculptedHome>;
}

type AboutProps = Props & {values:Entry[]; services:(Entry & {href:string})[];faqs:{question:string;answer:string}[]};
export function About({locale,values,services,faqs}:AboutProps){
  const ar=locale==="ar";
  const [active,setActive]=useState(0);
  return <SculptedHome locale={locale}>
    <div className={s.page}>
      <section className={s.hero} id="mohamed-rashad">
        <div>
          <div className={s.tag}>{ar?"عن ديوانك":"ABOUT DEWANK"}</div>
          <h1>{ar?"نبدأ من":"It starts with"}<br/><em>{ar?"رحلة عميلك.":"your customer."}</em></h1>
          <p>{ar?"ديوانك شريكك في بناء العلامة والتسويق الرقمي. ندرس كيف يتعرّف العميل عليك، وما الذي يدفعه للتواصل، وأين يتوقف قبل الشراء.":"Dewank brings branding and digital marketing together. We trace how people find you, what makes them reach out and where they stop before buying."}</p>
          <div className={s.actions}>
            <Link href={ar?"/work":"/en/work"} className={s.pill}>{ar?"شاهد أعمالنا":"See our work"}<Arrow ar={ar}/></Link>
            <a href="#approach" className={s.line}>{ar?"كيف نعمل؟":"Our approach"} ↓</a>
          </div>
        </div>
        <figure className={s.portrait}>
          <Image src="/mohamed-rashad-brand-growth-strategist.webp" width={1122} height={1402} alt={ar?"محمد رشاد":"Mohamed Rashad"} priority unoptimized/>
          <figcaption><strong>{ar?"محمد رشاد":"Mohamed Rashad"}</strong><span>{ar?"استراتيجي التسويق ونمو العلامات":"Marketing & Brand Growth Strategist"}</span></figcaption>
        </figure>
      </section>
      <section className={s.dark}>
        <div className={s.bio} data-reveal>
          <div><strong dir="ltr">14+</strong><span>{ar?"عامًا من الخبرة":"years of experience"}</span></div>
          <div><h2>{ar?"خبرة في أسواق الخليج.":"Experience across the Gulf."}</h2>
            <p>{ar?"تمتد خبرة محمد رشاد من اختيار اسم العلامة وتحديد مكانتها في السوق إلى جذب العملاء وتنظيم متابعتهم. عمل مع شركات في السعودية والبحرين والإمارات.":"Mohamed Rashad’s work spans brand naming and positioning, customer acquisition and CRM. His experience includes businesses in Saudi Arabia, Bahrain and the UAE."}</p>
          </div>
        </div>
      </section>
      <section id="approach" className={s.split}>
        <div><div className={s.tag}>{ar?"طريقتنا":"OUR APPROACH"}</div>
          <h2>{ar?"كيف نتّخذ القرار؟":"How we make decisions."}</h2>
          <div className={s.steps}>{values.map((v,i)=><button key={v.title} aria-pressed={i===active} onClick={()=>setActive(i)}>
            <small>0{i+1}</small>{v.title}<Arrow ar={ar}/>
          </button>)}</div>
        </div>
        <div className={s.value} aria-live="polite">
          <div key={active}>
            <div className={s.art}><Sculpture position={[1,2,0][active%3]}/></div>
            <h3>{values[active].title}</h3><p>{values[active].text}</p>
          </div>
        </div>
      </section>
      <section className={s.pale} id="about-services-title">
        <div className={s.split}>
          <div><div className={s.tag}>{ar?"خبرات ديوانك":"OUR EXPERTISE"}</div>
            <h2>{ar?"أين نقدر نساعدك؟":"Where we can help."}</h2>
            <Link className={s.line} href={ar?"/services":"/en/services"}>{ar?"اختر حسب هدفك":"Choose by goal"}<Arrow ar={ar}/></Link>
          </div>
          <div>{services.map(service=><Link className={s.service} key={service.title} href={service.href}>
            <div><strong>{service.title}</strong><p>{service.text}</p></div><Arrow ar={ar}/>
          </Link>)}</div>
        </div>
      </section>
      <section className={s.split}>
        <h2 id="about-faq-title">{ar?"أسئلة عن ديوانك.":"About working with us."}</h2>
        <div>{faqs.map(f=><details name="about-questions" key={f.question}><summary>{f.question}<Icon name="Plus"/></summary><p>{f.answer}</p></details>)}</div>
      </section>
      <NextStep locale={locale}/>
    </div>
  </SculptedHome>;
}

export function Contact({locale,children,crm}:Props & {children:ReactNode;crm:boolean}){
  const ar=locale==="ar";
  const steps=ar?["نراجع هدفك والتحدي الحالي.","نتواصل لتوضيح التفاصيل الناقصة.","نحدّد معك نطاق العمل والتكلفة قبل البدء."]:["We review your goal and current challenge.","We get in touch to clarify any missing details.","We agree on scope and cost with you before starting."];
  return <SculptedHome locale={locale}>
    <div className={s.page}>
      <section className={s.contact}>
        <div className={s.channels}>
          <div className={s.tag}>{ar?"تواصل معنا":"CONTACT DEWANK"}</div>
          <h1>{ar?"حدّثنا عن":"Tell us about"}<br/><em>{ar?"مشروعك.":"your project."}</em></h1>
          <p>{ar?"ما الذي تريد تحقيقه؟ شاركنا هدفك وما جرّبته حتى الآن، وسنساعدك في تحديد الخطوة التالية.":"What do you want to achieve? Tell us about your goal and what you’ve tried so far. We’ll help you decide what to do next."}</p>
          <a className={s.mobileJump} href="#brief">{ar?"اكتب موجزك":"Write your brief"} ↓</a>
          <div className={s.direct}>
            <div className={s.art}><Sculpture position={2}/></div>
            <h2>{ar?"تفضّل محادثة مباشرة؟":"Prefer a quick chat?"}</h2>
            <WhatsApp locale={locale}/>
          </div>
          <a className={s.address} href="mailto:hello@dewank.com"><span dir="ltr">hello@dewank.com</span><Arrow ar={ar}/></a>
          <a className={s.address} href="tel:+97339066649"><span dir="ltr">+973 3906 6649</span><Arrow ar={ar}/></a>
        </div>
        <div className={s.form} id="brief">
          <h2 id="form-title">{ar?"موجز المشروع":"Project brief"}</h2>
          {!crm&&ar&&<p>سنجهّز لك رسالة بمعلوماتك. راجعها واضغط «إرسال» داخل واتساب ليصلنا طلبك.</p>}
          {children}
        </div>
      </section>
      <section className={s.pale}><div className={s.wrap}>
        <div className={s.tag}>{ar?"بعد التواصل":"WHAT HAPPENS NEXT"}</div>
        <h2>{ar?"كيف نبدأ؟":"Getting started."}</h2>
        <div className={s.timeline}>{steps.map((text,i)=><div key={text} data-reveal><strong>0{i+1}</strong><p>{text}</p></div>)}</div>
        <details><summary>{ar?"هل التواصل الأول يلزمني بالتعاقد أو الدفع؟":"Does getting in touch commit me to a contract or payment?"}<Icon name="Plus"/></summary>
          <p>{ar?"لا. نناقش احتياجك أولًا، ثم تقرّر إذا كان نطاق العمل والتكلفة مناسبين لك.":"No. We discuss what you need first. You decide whether the proposed scope and cost work for you."}</p>
        </details>
      </div></section>
    </div>
  </SculptedHome>;
}
