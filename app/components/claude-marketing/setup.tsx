"use client";

import {useState} from "react";
import {useLocalizedOfferCountry} from "@/app/(ar)/offers/use-offer-price";
import {resolveCurrentOfferPrice} from "@/app/(ar)/offers/offer-pricing";
import s from "./setup.module.css";

const tiers = [
  {
    key:"claude-insights",
    ar:["افهم أداء موقعك","قراءة فقط","موقع واحد وملكية واحدة لكل من Search Console وGA4.","٣ تقارير جاهزة عن البحث وصفحات الدخول والاستفسارات المسجّلة.","جلسة تسليم واحدة و٧ أيام دعم لإعداد الربط.","اطلب باقة الفهم"],
    en:["Understand your site","Read only","One site, one Search Console property and one GA4 property.","Three reports covering search, landing pages and recorded enquiries.","One handover session and seven days of setup support.","Request insights"]
  },
  {
    key:"claude-priorities",
    ar:["اعرف أولويات التحسين","تشخيص وترتيب","كل ما في الباقة الأولى، مع تشخيص حتى ١٠ صفحات ومسار استفسار واحد.","مراجعة حاوية Google Tag Manager واحدة وحتى ٥ أحداث، للقراءة فقط.","قائمة تحسينات مرتّبة حسب الأثر المتوقع والجهد، مع سبب كل أولوية.","اطلب تشخيص الموقع"],
    en:["Prioritise improvements","Read-only audit","Everything in the first plan, plus up to 10 pages and one enquiry journey.","Review of one Google Tag Manager container and up to five events, read only.","An ordered action list with the rationale, estimated impact and effort.","Request an audit"]
  },
  {
    key:"claude-execution",
    ar:["نفّذ التحسينات","مقترح قبل الإطلاق","الباقة الثانية مع ربط مقترح للقراءة والتنفيذ من Claude Code في حساب Google Ads وحاوية GTM واحدة.","حملة بحث واحدة كمسودة أو بحالة متوقفة، حتى مجموعتين و١٠ كلمات مفتاحية إجمالًا.","حتى ٣ تعديلات تتبّع للمراجعة فقط. النطاق مشروط باختبار كل إجراء على حساب منفصل.","تحقّق من إمكانية التنفيذ"],
    en:["Implement changes","Proposed scope","Plan two plus proposed read and write access from Claude Code to one Google Ads account and one GTM container.","One draft or paused Search campaign with up to two ad groups and 10 keywords in total.","Up to three tracking changes for review. Each action requires testing in a separate account first.","Check feasibility"]
  }
] as const;

const reports = {
  ar:[
    ["البحث","ما الكلمات التي ظهرت كثيرًا وحصلت على نقرات قليلة؟","استعلامات البحث والصفحات المرتبطة بها، مع مرات الظهور والنقرات ونسبة النقر.","Search Console"],
    ["صفحات الدخول","من أين وصل الزوار إلى أهم صفحات الموقع؟","صفحات بدء الزيارة، وعدد الجلسات ومصادرها، للمقارنة بين القنوات.","GA4"],
    ["الاستفسارات","أي الصفحات شهدت نقرات واتساب أو إرسال نموذج؟","الأحداث المسجّلة حسب الصفحة. إذا كان التتبّع ناقصًا نوضّح الفجوة، ولا نعتبر النقر بيعًا.","GA4"]
  ],
  en:[
    ["Search","Which searches had high visibility but few clicks?","See search queries and their pages alongside impressions, clicks and click-through rate.","Search Console"],
    ["Landing pages","Where did visitors to my top pages come from?","Compare landing pages by sessions and traffic source across channels.","GA4"],
    ["Enquiries","Which pages recorded WhatsApp clicks or form submissions?","See recorded events by page. We flag missing tracking and keep clicks separate from actual sales.","GA4"]
  ]
};

export function Setup({ar}:{ar:boolean}) {
  const lang=ar?"ar":"en";
  const [report,select]=useState(0);
  const country=useLocalizedOfferCountry(900);
  const money=(key:typeof tiers[number]["key"])=>{
    const q=resolveCurrentOfferPrice(key,country);
    return new Intl.NumberFormat(lang,{numberingSystem:"latn"}).format(q.amount)+" "+(ar?q.currencyLabel:q.currency);
  };
  const current=reports[lang][report];
  return <>
    <section className={s.hero}>
      <div>
        <div className={s.kicker}>{ar?"إعداد وتسليم لمرة واحدة":"One-time setup and handover"}</div>
        <h1>{ar?<>اعرف أين يضيع زوّارك<br/>وماذا تصلح أولًا</>:<>See where visitors drop off<br/>and what to fix first</>}</h1>
        <p>{ar?<>نربط بيانات Search Console وGA4 لموقعك بـ <bdi>Claude Code</bdi>، فتسأل عن أداء موقعك بالعربي وتحصل على إجابة واضحة بدل جداول لا تفهمها.</>:<>We connect your Search Console and GA4 data to <bdi>Claude Code</bdi>, so you can ask about your site in plain language and get a clear answer instead of tables.</>}</p>
        <div className={s.start}>
          <a className={s.cta} href="#plans">{ar?"قارن الباقات":"Compare plans"} <span>↓</span></a>
          <span>{ar?"يبدأ من":"From"} <bdi>{money("claude-insights")}</bdi></span>
        </div>
      </div>
      <div className={s.console}>
        <div className={s.top}><b dir="ltr">✳ Claude Code</b><span>{ar?"مثال توضيحي":"Illustrative example"}</span></div>
        <div className={s.switch} role="group" aria-label={ar?"استكشف التقارير الثلاثة":"Explore the three reports"}>
          {reports[lang].map(([name],i)=><button key={name} type="button" aria-pressed={i===report} onClick={()=>select(i)}>{name}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className={s.sample} key={report}>
            <strong>{current[1]}</strong><small>{ar?"ما يعرضه التقرير":"What the report shows"} · <bdi>{current[3]}</bdi></small>
            <p>{current[2]}</p>
          </div>
        </div>
      </div>
    </section>
    <section className={s.plans} id="plans" aria-labelledby="plan-title">
      <h2 id="plan-title">{ar?"إلى أي مرحلة تريد أن تصل؟":"How far do you want to go?"}</h2>
      <div className={s.steps}>
        {(ar?["أفهم","أحدّد الأولوية","أنفّذ"]:["Understand","Prioritise","Act"]).map((step,i)=>
          <a key={step} href={"#"+tiers[i].key}>{step}{i===2?<sup>*</sup>:<span aria-hidden="true">{ar?"←":"→"}</span>}</a>)}
      </div>
      <p className={s.note}>{ar?"* التنفيذ نطاق مقترح قبل الإطلاق، ولا يُطلب أو يُدفع ثمنه قبل التحقق من الإمكانية.":"* Implementation is a proposed scope. Check feasibility before ordering or paying for this tier."}</p>
      <div className={s.grid}>
        {tiers.map(({key,...copy},i)=>{
          const [name,mode,...lines]=copy[lang];
          const message=ar
            ? "مرحبًا ديوانك، "+(i===2?"أرغب في التحقق من إمكانية التنفيذ فقط، دون تفويض بالتفعيل أو الإنفاق أو النشر.":"أرغب في طلب إعداد Claude Code.")+"\n"+name+(i===2?"":" — "+money(key))+"\nرابط الموقع: "
            : "Hi Dewank, "+(i===2?"I want a feasibility check only. I do not authorise activation, spending or publishing.":"I would like a Claude Code setup.")+"\n"+name+(i===2?"":" — "+money(key))+"\nWebsite: ";
          return <article key={key} id={key} className={s.card}>
            <div className={s.mode}><b dir="ltr">0{i+1}</b><span>{mode}</span></div>
            <h3>{name}</h3>
            {i===1&&<span className={s.badge}>{ar?"الموصى بها":"Recommended"}</span>}
            <small>{i===2?(ar?"بعد فحص الإمكانية":"After a feasibility check"):(ar?"دفعة واحدة من":"One payment from")}</small>
            <strong className={s.price}>{i===2?(ar?"السعر حسب النطاق":"Priced to scope"):<bdi>{money(key)}</bdi>}</strong>
            <ul>{lines.slice(0,3).map(line=><li key={line}>{line}</li>)}</ul>
            <a className={s.cta} data-tier={key} href={"https://wa.me/97339066649?text="+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">{lines[3]} <span aria-hidden="true">↗</span></a>
          </article>;
        })}
      </div>
      <div className={s.guard}>
        <strong>{ar?"القرار لك قبل أي إجراء مباشر":"You control what goes live"}</strong>
        <p>{ar?"نطاق Google Ads وGTM مقترح حتى نختبر فعليًا الصلاحية وكل إجراء مطلوب على حساب اختبار منفصل. لا تفعيل لحملة، ولا صرف لميزانية، ولا نشر لتعديلات GTM دون موافقتك الصريحة على كل إجراء.":"Google Ads and GTM work remains provisional until we test the permission and each requested action in a separate test account. Activating a campaign, spending any budget or publishing a GTM change each requires your explicit approval."}</p>
      </div>
    </section>
  </>;
}
