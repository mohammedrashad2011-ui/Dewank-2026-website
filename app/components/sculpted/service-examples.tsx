"use client";

import { useState, type ReactNode } from "react";

const metrics = [
  { name: "الزيارات", values: [800, 500], tip: "البحث جلب زيارات أكثر. كم زائرًا بدأ محادثة فعلية؟" },
  { name: "المحادثات", values: [24, 32], tip: "التواصل الاجتماعي جلب محادثات أكثر. كم منها يناسب الخدمة؟" },
  { name: "الطلبات المؤهلة", values: [12, 8], tip: "البحث جلب طلبات مؤهلة أكثر. قارن التكلفة لكل طلب قبل توزيع الميزانية." },
];

export function ChannelExample() {
  const [index, select] = useState(0);
  const metric = metrics[index];
  return (
    <div className="service-sample" data-demo-tools="">
      <small>مثال توضيحي بأرقام افتراضية</small>
      <strong>أي قناة تجلب طلبات أفضل؟</strong>
      <div className="sample-choices" role="group" aria-label="اختر المؤشر">
        {metrics.map((m,i) => <button type="button" key={m.name} aria-pressed={i===index} onClick={()=>select(i)}>{m.name}</button>)}
      </div>
      <div className="metric-card" aria-live="polite" aria-atomic="true">
        {["البحث", "التواصل الاجتماعي"].map((source,i) => (
          <div key={source}>
            <span>{source}<b>{metric.values[i]}</b></span>
            <div className="metric-track"><i style={{width: (metric.values[i]/Math.max(...metric.values))*100+"%"}} /></div>
          </div>
        ))}
        <p>{metric.tip}</p>
      </div>
    </div>
  );
}

const sections = [
  ["الملخص", "حدّد الدور المستهدف ومجال خبرتك في أول سطرين."],
  ["الخبرة", "اربط مسؤولياتك بمشروع نفّذته والنتيجة التي حققتها."],
  ["الأثر", "أضف نتيجة يمكنك إثباتها، وحدّد الفترة التي تحققت فيها."],
];

export function ResumeExample({ children }: { children: ReactNode }) {
  const [index, select] = useState(0);
  return (
    <div className="service-sample" data-highlight={index}>
      <div className="sample-choices" data-demo-tools="" role="group" aria-label="استكشف أقسام السيرة">
        {sections.map(([name],i)=><button type="button" key={name} aria-pressed={i===index} onClick={()=>select(i)}>{name}</button>)}
      </div>
      {children}
      <p className="resume-tip" data-demo-tools="" aria-live="polite">{sections[index][1]}</p>
    </div>
  );
}

