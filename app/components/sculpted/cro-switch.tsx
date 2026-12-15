"use client";

import { useState, type ReactNode } from "react";

export function CroSwitch({ ar, children }: { ar: boolean; children: ReactNode }) {
  const [after, setAfter] = useState(false);
  return (
    <div className="cro-example" data-after={after}>
      <div className="cro-switch" role="group" data-demo-tools="" aria-label={ar ? "قارن الصفحة التوضيحية" : "Compare the sample page"}>
        <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>{ar ? "قبل التحسين" : "Before"}</button>
        <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>{ar ? "بعد التحسين" : "After"}</button>
      </div>
      <span className="sr-only" data-demo-tools="" aria-live="polite">
        {after
          ? ar ? "أصبح الإجراء واضحًا، احجز استشارة" : "The next step is explicit. Book a consultation."
          : ar ? "الإجراء مبهم، المزيد" : "The action is vague. Learn more."}
      </span>
      {children}
    </div>
  );
}

export function CroJump({ ar }: { ar: boolean }) {
  const links = [
    ["process", "خطوات العمل", "Process"],
    ["audit", "نطاق التدقيق", "Audit scope"],
    ["pricing", "الباقات", "Packages"],
    ["cro-questions", "الأسئلة الشائعة", "FAQs"],
  ];
  return (
    <nav className="shell cro-jump" data-demo-tools="" aria-label={ar ? "أقسام الخدمة" : "Service sections"}>
      {links.map(([id, arabic, english]) =>
        <a key={id} href={"#" + id} data-demo-tools="">{ar ? arabic : english} <span aria-hidden="true">↓</span></a>
      )}
    </nav>
  );
}

