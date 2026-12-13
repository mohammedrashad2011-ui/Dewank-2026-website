"use client";

import Image from "next/image";
import { useRef, useState, type TouchEvent } from "react";
import { feedback } from "../home-testimonials";
import { Icon } from "./symbols";
import s from "./home.module.css";

export type Props = { locale: "ar" | "en" };
const projects = [["Reachway Ad","reachwayad"],["Clinika","clinika"],["Arab Sun","arab-sun"]];

export function useSlides(count: number, rtl: boolean, initial = 0) {
  const [index, select] = useState(initial);
  const start = useRef<[number, number] | null>(null);
  const step = (delta: number) => select(i => (i + delta + count) % count);
  const swipe = {
    onTouchStart(e: TouchEvent) {
      const finger = e.touches[0];
      start.current = e.touches.length === 1 ? [finger.clientX, finger.clientY] : null;
    },
    onTouchEnd(e: TouchEvent) {
      if (!start.current) return;
      const finger = e.changedTouches[0];
      const dx = finger.clientX - start.current[0];
      const dy = finger.clientY - start.current[1];
      start.current = null;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) step((dx < 0) !== rtl ? 1 : -1);
    },
  };
  return { index, select, step, swipe };
}

export function Controls({ locale, step, gallery }: Props & { step: (n: number) => void; gallery?: boolean }) {
  const ar = locale === "ar";
  return <div className={s.controls}>
    <button aria-label={gallery ? (ar ? "المشروع السابق" : "Previous project") : feedback[locale].previous}
      onClick={() => step(-1)}><Icon name={ar ? "ArrowRight" : "ArrowLeft"} /></button>
    <button aria-label={gallery ? (ar ? "المشروع التالي" : "Next project") : feedback[locale].next}
      onClick={() => step(1)}><Icon name={ar ? "ArrowLeft" : "ArrowRight"} /></button>
  </div>;
}

export function WhatsApp({ locale, goal }: Props & { goal?: string }) {
  const ar = locale === "ar";
  const message = goal
    ? (ar ? "مرحبًا ديوانك، أود مناقشة خطة لتحقيق هدفي وهو " : "Hello Dewank, I’d like to discuss a plan for ") + goal
    : (ar ? "مرحبًا ديوانك، أود الحديث معكم عن مشروعي." : "Hello Dewank, I’d like to discuss my project.");
  return <a className={s.chat} href={"https://wa.me/97339066649?text=" + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">
    <Icon name="WhatsApp" />
    {goal ? (ar ? "ناقش الخطة على واتساب" : "Discuss on WhatsApp") : (ar ? "تحدث معنا على واتساب" : "Chat on WhatsApp")}
  </a>;
}

export function Sculpture({ position }: { position: number }) {
  return <span className={s.object}>
    <Image src="/sculpted/objects.webp" alt="" width={2172} height={724} unoptimized
      style={{ transform: "translateX(-" + position * 100 / 3 + "%)" }} />
  </span>;
}

export function Hero({ locale }: Props) {
  const ar = locale === "ar";
  const { index, select, swipe } = useSlides(3, ar, 1);
  const slides = ar ? [
    ["نطلق حملتك.", "نصل لجمهورك.", "ونفتح بابًا", "لعملاء جدد.", "إعلان موجّه وصفحة هبوط تدعو العميل للتواصل.", "الإعلانات"],
    ["نبني علامتك.", "نجذب عملاءك.", "ونحوّل الاهتمام", "إلى مبيعات.", "الهوية والإعلانات والمواقع والأتمتة في مكان واحد.", "ديوانك"],
    ["نربط رسائلك.", "ننظّم متابعتك.", "ونسهّل الحجز", "على عملائك.", "ردود واتساب وتذكيرات تلقائية لكل موعد.", "الأتمتة"],
  ] : [
    ["Launch your ads.", "Find your audience.", "Give them a", "reason to call.", "Pair a targeted ad with a page built for enquiries.", "Advertising"],
    ["Build your brand.", "Attract customers.", "Turn interest", "into sales.", "Branding, ads, websites and automation in one place.", "Dewank"],
    ["Connect chats.", "Track enquiries.", "Make booking", "feel effortless.", "Automated WhatsApp replies and appointment reminders.", "Automation"],
  ];
  const slide = slides[index];
  return <section className={s.hero}>
    <div>
      <div aria-live="polite" aria-atomic="true">
        <div className={s.enter} key={index}>
          <h1>{slide.slice(0, 4).map(line => <span key={line}>{line}</span>)}</h1>
          <p>{slide[4]}</p>
        </div>
      </div>
      <div className={s.actions}>
        <WhatsApp locale={locale} />
        <a className={s.link} href="#work">{ar ? "شاهد أعمالنا" : "View our work"}<Icon name={ar ? "ArrowLeft" : "ArrowRight"} /></a>
      </div>
    </div>
    <div className={s.stage}>
      <div className={s.art} {...swipe} onPointerMove={event => {
        if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const el = event.currentTarget;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--x", ((event.clientX - rect.left) / rect.width - 0.5) * 22 + "deg");
        el.style.setProperty("--y", (0.5 - (event.clientY - rect.top) / rect.height) * 20 + "deg");
      }} onPointerLeave={event => {
        event.currentTarget.style.removeProperty("--x");
        event.currentTarget.style.removeProperty("--y");
      }}>
        <div><div key={index} className={s.spin}>{index === 1
          ? <Image src="/sculpted/ribbon.webp" width={1254} height={1254} alt="" unoptimized preload />
          : <Sculpture position={index} />}</div></div>
      </div>
      <div className={s.dots}>{slides.map((item, i) =>
        <button key={item[5]} onClick={() => select(i)} aria-label={item[5]} aria-pressed={i === index} />)}</div>
    </div>
  </section>;
}

export function Projects({ locale }: Props) {
  const ar = locale === "ar";
  const dialog = useRef<HTMLDialogElement>(null);
  const { index, select, step, swipe } = useSlides(projects.length, ar);
  const [name, slug] = projects[index];
  return <>
    <div className={s.cards}>
      {projects.map(([title, file], i) =>
        <button className={s.project} data-reveal key={file} aria-haspopup="dialog" onClick={() => {
          select(i);
          dialog.current?.showModal();
        }}>
          <span><Image src={"/work/" + file + "-remastered-800.webp"} width={800} height={600} unoptimized alt="" /></span>
          <strong><bdi>{title}</bdi><Icon name={ar ? "ArrowUpLeft" : "ArrowUpRight"} /></strong>
        </button>)}
    </div>
    <dialog className={s.gallery} ref={dialog} aria-labelledby="project-name"
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={e => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") step((e.key === "ArrowLeft") === ar ? 1 : -1);
      }}>
      <div {...swipe}>
        <button className={s.close} aria-label={ar ? "إغلاق" : "Close"} onClick={() => dialog.current?.close()}><Icon name="X" /></button>
        <Image key={slug} className={s.enter} src={"/work/" + slug + "-remastered.webp"} alt={name} width={1400} height={1050} unoptimized />
        <div className={s.row}><strong id="project-name" aria-live="polite">{name}</strong><Controls locale={locale} gallery step={step} /></div>
      </div>
    </dialog>
  </>;
}

export function Finder({ locale }: Props) {
  const ar = locale === "ar";
  const [goal, choose] = useState(1);
  const options = ar ? [
    ["هوية أوضح", "نقترح البدء بهوية بصرية.", "نحدّد ما يميّز علامتك ونترجمه إلى شعار وألوان وخطوط تناسب جمهورك."],
    ["عملاء أكثر", "نقترح حملة وصفحة هبوط.", "نجذب المهتمين بإعلان موجّه، ثم نعرض عليهم خدمتك ونفتح لهم محادثة على واتساب."],
    ["متابعة أسرع", "نقترح أتمتة واتساب.", "نرتّب الردود ونربط المحادثات ببيانات العملاء ليعرف فريقك متى يتابع كل طلب."],
  ] : [
    ["Branding", "Start with a visual identity.", "Turn what makes your brand different into a logo, colours and typography your audience will recognise."],
    ["More leads", "Start with ads and a landing page.", "Reach the right people with an ad and give them a direct way to start a WhatsApp chat."],
    ["Faster replies", "Start with WhatsApp automation.", "Connect replies to your customer records so the team knows when to follow up on each enquiry."],
  ];
  return <section className={s.soft}><div className={s.block} data-reveal>
    <div className={s.label}>{ar ? "اختر نقطة البداية" : "WHERE TO START"}</div>
    <h2 id="goal">{ar ? "ما هدفك الآن؟" : "What’s your goal?"}</h2>
    <div className={s.options} role="group" aria-labelledby="goal">
      {options.map(([label], i) => <button key={label} aria-pressed={i === goal} onClick={() => choose(i)}>
        {i === goal && <Icon name="Check" />}{label}</button>)}
    </div>
    <div className={s.plan}>
      <div aria-live="polite"><div key={goal} className={s.enter}>
        <h3>{options[goal][1]}</h3><p>{options[goal][2]}</p>
      </div></div>
      <WhatsApp locale={locale} goal={options[goal][0]} />
    </div>
  </div></section>;
}
