"use client";

import { useState } from "react";
import "./market.css";

export function ContentJourney({ar, labels}: {ar:boolean; labels:string[]}) {
  const [step, setStep] = useState(0);
  const tips = ar ? [
    "حدّد من تخاطب، وما المشكلة التي يحلّها عرضك له.",
    "اعرض تجربة عميل أو نموذج عمل يوضح ما سيتسلّمه.",
    "اجعل الخطوة التالية واضحة، مثل حجز موعد أو طلب عرض سعر.",
    "تابع أيّ محتوى قاد إلى استفسارات مناسبة، ثم طوّر خطتك.",
  ] : [
    "Define who you want to reach and the problem your offer solves.",
    "Show a project or a customer story that makes the offer tangible.",
    "Give people a clear next step, like booking a call or requesting a quote.",
    "See which content led to relevant enquiries and use that to plan the next round.",
  ];
  return <div className="journey-demo">
    <div className="journey-art" data-market-controls="" aria-hidden="true">
      <svg viewBox="0 0 480 260" fill="none" stroke="currentColor">
        {[0,1,2,3,4,5].map(i=><ellipse key={i} cx="240" cy="130" rx={220-i*10} ry={88+i*6} transform={`rotate(${-16+i*3},240,130)`}/>)}
      </svg>
      <div key={step} data-step={step}/>
      <bdi>0{step+1} / 04</bdi>
    </div>
    <div className="journey-tabs">
      {labels.map((label,i)=><button type="button" key={label} aria-pressed={step===i} onClick={()=>setStep(i)}>{label}</button>)}
    </div>
    <p data-market-controls="" aria-live="polite">{tips[step]}</p>
  </div>;
}

const fields = {
  spend:["الإنفاق الإعلاني","Ad spend"],
  leads:["العملاء المحتملون","Leads"],
  clicks:["النقرات","Clicks"],
  revenue:["إيرادات الإعلانات","Attributed revenue"]
} as const;
type Field = keyof typeof fields;
function numeric(value:string) {
  const raw = value.trim().replace(/[٠-٩]/g, n=>String(n.charCodeAt(0)-1632)).replace(/٫/g,".");
  const cleaned = /^\d{1,3}([,٬]\d{3})+(\.\d+)?$/.test(raw) ? raw.replace(/[,٬]/g,"") : raw.replace(",",".");
  return /^\d+(\.\d+)?$/.test(cleaned) ? Number(cleaned) : NaN;
}

export function AdMetrics({ar,labels}:{ar:boolean;labels:string[]}) {
  const [metric,select] = useState(0);
  const [values,update] = useState({spend:"",leads:"",clicks:"",revenue:""});
  const pairs: Field[][] = [["spend","leads"],["leads","clicks"],["revenue","spend"]];
  const [a,b] = pairs[metric];
  const x = numeric(values[a]), y = numeric(values[b]);
  const lang = ar ? 0 : 1;
  const bad = pairs[metric].some(key=>values[key] && (!Number.isFinite(numeric(values[key])) ||
    ((key==="leads" || key==="clicks") && !Number.isInteger(numeric(values[key]))))) || y===0;
  const valid = !bad && Number.isFinite(x) && y>0;
  const result = valid ? new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(x/y*(metric===1?100:1)) + ["","%","×"][metric] : "—";
  return <div className="ad-demo">
    <div className="metric-tabs">
      {labels.map((label,i)=><button type="button" key={label} onClick={()=>select(i)} aria-pressed={i===metric}>
        <small>{["CPL","CVR","ROAS"][i]}</small><b>{label}</b>
      </button>)}
    </div>
    <div data-market-controls="" className="metric-form">
      <div className="metric-fields">
        {pairs[metric].map(key=><label key={key}>{fields[key][lang]}
          <input type="text" dir="ltr" inputMode={key==="clicks"||key==="leads"?"numeric":"decimal"} autoComplete="off" maxLength={12}
            placeholder="—" value={values[key]} onChange={e=>update({...values,[key]:e.target.value})} />
        </label>)}
      </div>
      <div className="metric-result">
        <span>{fields[a][lang]} ÷ {fields[b][lang]}{metric===1?" × 100":""}</span>
        <output dir="ltr">{result}</output>
      </div>
      <div className="metric-note">
        <span role="status">{bad ? (ar?"تحقّق من الأرقام وأدخل قيمة أكبر من صفر في الحقل الثاني.":"Check the values. The divisor must be greater than zero.") :
          metric===2 ? (ar?"استخدم نفس العملة للإيرادات والإنفاق.":"Use the same currency for revenue and spend.") :
          (ar?"أدخل أرقام حملتك لنفس الفترة.":"Enter campaign figures for the same period.")}</span>
        <button type="button" onClick={()=>update({spend:"",leads:"",clicks:"",revenue:""})}>{ar?"مسح":"Clear"}</button>
      </div>
    </div>
  </div>;
}

