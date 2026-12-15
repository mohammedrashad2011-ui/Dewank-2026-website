"use client";

import { type ReactNode, useState } from "react";
import "./web-services.css";

type Props = { ar: boolean; children: ReactNode };

export function SiteSample({ ar, children }: Props) {
  const [phone, setPhone] = useState(false);
  const [theme, setTheme] = useState(0);
  const devices = ar ? ["كمبيوتر","موبايل"] : ["Desktop","Mobile"];
  const themes = ar ? ["برتقالي","أخضر","بنفسجي"] : ["Orange","Green","Violet"];
  return <div className="site-sample" data-phone={phone} data-theme={theme}>
    <div className="sample-tools" data-demo-tools="">
      <div>{devices.map((label, i)=><button key={label} type="button" aria-pressed={phone === Boolean(i)} onClick={()=>setPhone(Boolean(i))}>
        <svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" strokeWidth="1.7" fill="none" aria-hidden="true">
          {i ? <><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 19h4"/></> :
            <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/></>}
        </svg>{label}
      </button>)}</div>
      <div>{themes.map((label,i)=><button type="button" key={label} aria-label={label} title={label} aria-pressed={theme===i}
        data-theme={i} onClick={()=>setTheme(i)} />)}</div>
    </div>
    <div className="sample-canvas">{children}</div>
  </div>;
}

const examples = [
  ["SEO", "نتيجة البحث", "Search result", "اختيار شركة سيو: الخدمات والتكلفة وطريقة قياس الأداء", "Choosing an SEO agency: services, costs and reporting"],
  ["GEO", "سياق للإجابات التوليدية", "Context for AI answers", "عند مقارنة شركتين، راجع دراسة حالة توضّح نقطة البداية، وفترة التنفيذ، ومصدر بيانات النتائج.", "Compare agencies using a case study that states the starting point, time period and source of the results."],
  ["AEO", "إجابة مباشرة", "Direct answer", "اختر شركة تفحص موقعك أولًا، وتحدّد أولويات التنفيذ، وتربط الزيارات بطلبات العملاء.", "Choose an agency that audits your site first, prioritises fixes and connects visits to enquiries."],
];

export function SearchSample({ ar, children }: Props) {
  const [index, select] = useState(0);
  const current = examples[index];
  return <div className="search-sample">
    {children}
    <div className="search-interaction" data-demo-tools="">
      <div className="sample-tabs">{examples.map(([label],i)=><button type="button" key={label} onClick={()=>select(i)} aria-pressed={index===i}>{label}</button>)}</div>
      <div className="sample-result" aria-live="polite">
        <small>{ar ? "مثال توضيحي" : "Illustration"} · {current[ar?1:2]}</small>
        <p key={index}>{current[ar?3:4]}</p>
      </div>
    </div>
  </div>;
}
