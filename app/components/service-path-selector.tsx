"use client";

import Link from "next/link";
import { useState } from "react";

type Locale = "ar" | "en";

export const paths = {
  ar: [
    { goal: "تمييز علامتي", service: "استراتيجية العلامة والهوية", reason: "نحدد ما يميزك عن المنافسين ونترجمه إلى رسالة وهوية بصرية يتذكرها عملاؤك.", href: "/branding", offer: "/offers/brand-naming", offerLabel: "عرض التسمية" },
    { goal: "جذب عملاء جدد", service: "إدارة الحملات الإعلانية", reason: "نستهدف العملاء المحتملين ونقيس تكلفة كل استفسار من حملاتك.", href: "/paid-ads", offer: "/offers/google-ads-launch", offerLabel: "عرض إطلاق Google Ads" },
    { goal: "زيادة استفسارات الموقع", service: "تحسين تحويل زوار الموقع", reason: "نراجع ما يراه الزائر قبل التواصل ونحدد أين يتوقف وما الذي يحتاج إلى تعديل.", href: "/conversion-rate-optimization", offer: "/conversion-rate-optimization#pricing", offerLabel: "باقات تدقيق التحويل" },
    { goal: "النشر بانتظام", service: "صناعة محتوى السوشيال ميديا", reason: "نحوّل أسئلة عملائك إلى خطة شهرية ومنشورات جاهزة للنشر.", href: "/services/social-media-content", offer: "/offers/30-day-content-package", offerLabel: "باقة محتوى شهر" },
    { goal: "تسريع الرد والمتابعة", service: "أتمتة واتساب وربطه بنظام CRM", reason: "ننظّم الردود ونوزّع المحادثات على فريقك ليتابع كل استفسار في وقته.", href: "/whatsapp-automation", offer: "/offers/whatsapp-automation-starter", offerLabel: "عرض واتساب التأسيسي" },
  ],
  en: [
    { goal: "Stand out from competitors", service: "Brand strategy and identity", reason: "We turn what sets you apart into a clear message and a visual identity customers can recognise.", href: "/en/branding", offer: "/en/offers/brand-naming", offerLabel: "Naming offer" },
    { goal: "Attract new customers", service: "Paid advertising", reason: "We target potential customers and track the cost of each enquiry from your campaigns.", href: "/en/paid-advertising", offer: "/en/offers/google-ads-launch", offerLabel: "Google Ads launch offer" },
    { goal: "Get more website enquiries", service: "Conversion optimisation", reason: "We review the steps visitors take before contacting you and suggest fixes where they drop off.", href: "/en/conversion-rate-optimization", offer: "/en/conversion-rate-optimization#pricing", offerLabel: "Conversion audit packages" },
    { goal: "Post consistently", service: "Social media content", reason: "We turn customer questions into a monthly plan and ready-to-publish posts.", href: "/en/social-media-content", offer: "/en/offers/30-day-content-package", offerLabel: "30-day content offer" },
    { goal: "Respond faster", service: "WhatsApp and CRM automation", reason: "We automate initial replies and route conversations to the right person for follow-up.", href: "/en/whatsapp-crm-automation", offer: "/en/offers/whatsapp-automation-starter", offerLabel: "WhatsApp starter offer" },
  ],
};

export default function ServicePathSelector({ locale, contactHref }: { locale: Locale; contactHref: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  const item = selected === null ? null : paths[locale][selected];
  const ar = locale === "ar";
  const message = item && (ar
    ? `مرحبًا ديوانك، هدفي هو ${item.goal}. أود معرفة تفاصيل خدمة ${item.service}. نشاطي هو: `
    : `Hello Dewank, my goal is to ${item.goal.toLowerCase()}. I'd like to discuss ${item.service}. My business is: `);

  return (
    <div className="service-path-selector" dir={ar ? "rtl" : "ltr"}>
      <div className="service-path-options" role="group" aria-labelledby="primary-paths-title">
        {paths[locale].map((path, index) => (
          <button type="button" key={path.goal} aria-pressed={selected === index} onClick={() => setSelected(index)}>{path.goal}</button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {item && (
          <div className="service-path-result" key={item.goal}>
            <strong>{item.service}</strong>
            <p>{item.reason}</p>
          </div>
        )}
      </div>
      <div className="service-path-actions">
        {item ? (
          <>
            <Link href={item.href}>{ar ? "تفاصيل الخدمة" : "Service details"}</Link>
            <Link href={item.offer}>{item.offerLabel}</Link>
          </>
        ) : <span>{ar ? "حائر بين أكثر من هدف؟" : "Unsure where to start?"}</span>}
        <a href={message ? `https://wa.me/97339066649?text=${encodeURIComponent(message)}` : contactHref} target="_blank" rel="noopener noreferrer">
          {ar ? "تحدث معنا على واتساب" : "Chat on WhatsApp"} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
