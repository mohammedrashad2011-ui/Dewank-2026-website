"use client";

import { useState, type ReactNode } from "react";

const steps = {
  ar: [
    ["الرسالة", "«أبغى أحجز موعد بكرة بعد العصر»", "يفهم المساعد طلب الحجز ويسأل عن الفرع المناسب."],
    ["التسجيل", "تحديث ملف العميل", "يبحث النظام برقم الجوال ويضيف طلب الموعد إلى الملف نفسه."],
    ["المتابعة", "تحويل الطلب إلى فريق الحجز", "إذا لم يتوفر الموعد، يستلم الموظف المحادثة ويقترح بديلًا."],
    ["التقرير", "هل تأكّد الحجز؟", "يظهر الحجز المؤكد في التقرير، وتبقى الطلبات المعلّقة في قائمة المتابعة."],
  ],
  en: [
    ["Message", "“Can I book tomorrow afternoon?”", "The assistant recognises a booking request and asks which branch the customer prefers."],
    ["CRM", "Update the customer record", "The system looks up the phone number and adds the request to the same record."],
    ["Follow-up", "Hand over to the booking team", "If the slot is unavailable, a team member picks up the conversation and suggests an alternative."],
    ["Report", "Was the booking confirmed?", "Confirmed bookings appear in the report. Open requests stay on the follow-up list."],
  ],
};

export function BookingExample({ ar, children }: { ar: boolean; children: ReactNode }) {
  const [index, select] = useState(0);
  const options = ar ? steps.ar : steps.en;
  const label = ar ? "مثال تفاعلي لحجز موعد" : "Interactive booking example";
  return (
    <div className="booking-example" data-step={index}>
      {children}
      <div data-demo-tools="">
        <div className="booking-options" role="group" aria-label={label}>
          {options.map(([name], i) => (
            <button type="button" key={name} aria-pressed={i === index} onClick={() => select(i)}>{name}</button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="booking-result" key={index}>
            <small>{label} · 0{index + 1}</small>
            <strong>{options[index][1]}</strong>
            <p>{options[index][2]}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

