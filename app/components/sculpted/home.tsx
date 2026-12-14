"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { resolveCurrentOfferPrice } from "../../(ar)/offers/offer-pricing";
import { useLocalizedOfferCountry } from "../../(ar)/offers/use-offer-price";
import { feedback } from "../home-testimonials";
import { Icon } from "./symbols";
import { Hero, BrandStrip, ServiceStroke, Projects, Finder, WhatsApp, Sculpture, Controls, useSlides, type Props } from "./interactive";
import s from "./home.module.css";

function Packages({ locale }: Props) {
  const country = useLocalizedOfferCountry(6500);
  const ar = locale === "ar";
  const packs = [
    ["google-ads-launch", ar ? "إطلاق حملة جوجل" : "Google Ads launch", ar ? "إعداد حملة بحث وتتبع التحويلات." : "Search campaign and conversion tracking."],
    ["small-business-website", ar ? "تصميم موقع" : "Business website", ar ? "موقع من خمس صفحات كحد أقصى." : "A launch-ready site with up to five pages."],
    ["whatsapp-automation-starter", ar ? "أتمتة واتساب" : "WhatsApp automation", ar ? "رد آلي يجمع بيانات العميل ويؤهله." : "Automated replies and lead qualification."],
  ] as const;
  return <div className={s.cards}>
    {packs.map(([key, title, text], i) => {
      const quote = resolveCurrentOfferPrice(key, country);
      const amount = new Intl.NumberFormat("en").format(quote.amount);
      return <Link key={key} className={s.pack} data-reveal href={(ar ? "" : "/en") + "/offers/" + key}
        onClick={() => {
          (window as Window & { dataLayer?: Array<Record<string, unknown>> }).dataLayer?.push({
            event: "home_offer_select", offer_key: key, offer_rank: i + 1,
          });
        }}>
        <Sculpture position={i} />
        <h3>{title}</h3>
        <p>{text}</p>
        <div className={s.row}>
          <span>{ar ? "من " + amount + " " + quote.currencyLabel : "From " + quote.currency + " " + amount}</span>
          <span className={s.circle}><Icon name={ar ? "ArrowUpLeft" : "ArrowUpRight"} /></span>
        </div>
      </Link>;
    })}
  </div>;
}

function Reviews({ locale }: Props) {
  const ar = locale === "ar";
  const { quotes } = feedback[locale];
  const { index, step, swipe } = useSlides(quotes.length, ar);
  const item = quotes[index];
  return <section className={s.review} data-reveal>
    <h2 className={s.label}>{ar ? "من تجارب عملائنا" : "CLIENT VOICES"}</h2>
    <div aria-live="polite" {...swipe}>
      <figure key={index} className={s.enter}>
        <blockquote>{ar ? "«" + item.quote + "»" : "“" + item.quote + ".”"}</blockquote>
        <figcaption><strong>{item.name}</strong><p>{item.kind} &nbsp;/&nbsp; {item.country}</p>
          {ar && <small>الرأي مترجم إلى العربية.</small>}
        </figcaption>
      </figure>
    </div>
    <Controls locale={locale} step={step} />
  </section>;
}

function Questions({ locale }: Props) {
  const ar = locale === "ar";
  const questions = ar ? [
    ["هل أحتاج إلى أكثر من خدمة؟", "لا. نبدأ بالخدمة التي تعالج أهم مشكلة لديك، ونقيس أثرها قبل أن نقترح أي خطوة إضافية."],
    ["كيف أعرف الباقة المناسبة؟", "حدّد هدفك وميزانيتك وما جرّبته حتى الآن. نراجعها معك ونوضح ما تشمله كل باقة قبل أن تختار."],
    ["متى أحتاج إلى الأتمتة؟", "عندما تتكرر الأسئلة أو تضيع طلبات بين المحادثات. نبدأ بخطوة واحدة مثل تأكيد الحجز أو تذكير العميل بالموعد."],
  ] : [
    ["Do I need more than one service?", "No. We start with one service that tackles your most pressing problem and measure its impact before suggesting more."],
    ["Which package should I choose?", "Tell us your goal, budget and what you’ve tried. We’ll walk you through what each package covers before you decide."],
    ["When should I automate?", "When questions repeat or enquiries get lost in chats. Start with one task such as booking confirmations or appointment reminders."],
  ];
  const schema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: questions.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
  };
  return <section className={s.faq} data-reveal>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <div>
      <div className={s.label}>{ar ? "أسئلة شائعة" : "FAQ"}</div>
      <h2>{ar ? "قبل أن نبدأ" : "Before we start"}</h2>
    </div>
    <div>{questions.map(([question, answer], i) =>
      <details key={question} name="home-faq" open={i === 0}>
        <summary>{question}<Icon name="Plus" /><Icon name="Minus" /></summary>
        <p className={s.enter}>{answer}</p>
      </details>)}</div>
  </section>;
}

function useEntrance() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    const host = root.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const light = !!device.connection?.saveData || (device.deviceMemory ?? 8) <= 2 || (device.hardwareConcurrency || 8) <= 2;
    host.toggleAttribute("data-light", light);
    if (light) return;
    let frame = 0;
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduced.matches) continue;
        target.setAttribute("data-shown", "");
        if (target.classList.contains(s.contactArt)) continue;
        target.animate([{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }],
          { duration: 560, easing: "cubic-bezier(.2,.7,.2,1)", delay, fill: "backwards" });
        delay += 65;
        const number = target.querySelector("[data-count]");
        if (number) {
          const start = performance.now();
          const update = (now: number) => {
            const t = Math.min(1, Math.max(0, (now - start) / 1000));
            number.textContent = String(Math.round(30 * (1 - (1 - t) ** 3)));
            if (t < 1) frame = requestAnimationFrame(update);
          };
          frame = requestAnimationFrame(update);
        }
      }
    });
    root.current.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
    const cleanups: Array<() => void> = [];
    host.querySelectorAll<HTMLElement>("." + s.chat + ", ." + s.circle).forEach(button => {
      const reset = () => button.style.removeProperty("translate");
      const attract = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || reduced.matches) return;
        const box = button.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - .5;
        const y = (event.clientY - box.top) / box.height - .5;
        button.style.translate = (x * 12) + "px " + (y * 8) + "px";
      };
      button.addEventListener("pointermove", attract);
      button.addEventListener("pointerleave", reset);
      cleanups.push(() => {
        button.removeEventListener("pointermove", attract);
        button.removeEventListener("pointerleave", reset);
        reset();
      });
    });
    const navigate = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reduced.matches) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || !link.href || link.target || link.origin !== location.origin || link.pathname === location.pathname) return;
      const sweep = document.createElement("div");
      sweep.className = s.sweep;
      sweep.setAttribute("aria-hidden", "true");
      document.body.append(sweep);
      const direction = host.dir === "rtl" ? -1 : 1;
      const effect = sweep.animate([
        { transform: "translateX(" + -100 * direction + "%)" },
        { transform: "translateX(0)", offset: .45 },
        { transform: "translateX(" + 100 * direction + "%)" },
      ], { duration: 540, easing: "ease-in-out" });
      effect.onfinish = effect.oncancel = () => sweep.remove();
    };
    host.addEventListener("click", navigate, true);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      host.removeEventListener("click", navigate, true);
      cleanups.forEach(dispose => dispose());
    };
  }, []);
  return root;
}

export default function SculptedHome({ locale, children }: Props & { children?: ReactNode }) {
  const root = useEntrance();
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = bar.current;
    if (!header) return;
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (y > header.offsetHeight && Math.abs(y - last) < 10) return;
      header.toggleAttribute("data-hidden", y > header.offsetHeight && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const menu = useRef<HTMLDialogElement>(null);
  const ar = locale === "ar";
  const path = (slug: string) => (ar ? "" : "/en") + "/" + slug;
  const language = children ? (ar ? "/en/offers" : "/offers") : (ar ? "/en" : "/");
  const arrow = <Icon name={ar ? "ArrowLeft" : "ArrowRight"} />;
  const logo = <a href={children ? (ar ? "/" : "/en") : "#top"} className={s.logo} aria-label={ar ? "ديوانك" : "Dewank"}>
    <Image alt="" src="/brand/mark/dewank-mark-240.webp" width={51} height={51} unoptimized />
    {ar ? <span className={s.wordmark} aria-hidden="true" /> : "Dewank"}
  </a>;
  const services = ar ? [
    ["branding", "العلامة والمحتوى", "التسمية والهوية البصرية وإدارة المحتوى"],
    ["paid-ads", "التسويق والإعلانات", "الحملات المدفوعة وتحسين الظهور في البحث"],
    ["website-design", "المواقع والتحويل", "تصميم المواقع وصفحات الهبوط وتحسينها"],
    ["whatsapp-automation", "الذكاء الاصطناعي والأتمتة", "أتمتة واتساب وربط المحادثات بنظام العملاء"],
  ] : [
    ["branding", "Brand and content", "Naming, visual identity and social content"],
    ["paid-advertising", "Marketing and ads", "Paid campaigns and search visibility"],
    ["website-design", "Web and conversion", "Websites, landing pages and conversion reviews"],
    ["whatsapp-crm-automation", "AI and automation", "WhatsApp workflows and CRM integration"],
  ];
  const nav = [
    [path("services"), ar ? "الخدمات" : "Services"], [path("work"), ar ? "أعمالنا" : "Our work"],
    [path("offers"), ar ? "العروض" : "Offers"], [path("guides"), ar ? "أدلة النمو" : "Guides"],
    [path("about"), ar ? "عن ديوانك" : "About"],
  ];
  const links = nav.map(([href, label]) => <Link href={href} key={href} onClick={() => menu.current?.close()}>{label}</Link>);
  const contact = <Link href={path("contact")}>{ar ? "تواصل معنا" : "Contact us"}</Link>;
  return <div className={s.home} id="top" ref={root} dir={ar ? "rtl" : "ltr"}>
    <header className={s.bar} ref={bar}>
      {logo}
      <nav>{links}</nav>
      <Link className={s.mobileOffer} href={path("offers")}>{ar ? "العروض" : "Offers"}</Link>
      <div>
        <Link href={language} lang={ar ? "en" : "ar"}>{ar ? "EN" : "العربية"}</Link>
        {contact}
        <button aria-label={ar ? "القائمة" : "Menu"} aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><Icon name="Menu" /></button>
      </div>
      <dialog className={s.menu} aria-label={ar ? "القائمة" : "Menu"} ref={menu}
        onClick={e => { if (e.target === e.currentTarget) menu.current?.close(); }}>
        <nav>
          <button className={s.close} aria-label={ar ? "إغلاق" : "Close"} onClick={() => menu.current?.close()}><Icon name="X" /></button>
          {links}{contact}
        </nav>
      </dialog>
    </header>
    <main id={children ? "main-content" : undefined}>
      {children ?? <>
      <Hero locale={locale} />
      <BrandStrip locale={locale} />
      <section className={s.work} id="work">
        <div className={s.label}>{ar ? "من أعمالنا" : "SELECTED WORK"}</div>
        <h2>{ar ? "هويات من توقيع ديوانك" : "Brands we’ve shaped"}</h2>
        <Link className={s.feature} href={path("work/bithan")} data-reveal>
          <div>
            <span>{ar ? "قطر · مجوهرات راقية" : "Qatar · Fine jewellery"}</span>
            <h3 dir="ltr">BITHAN</h3>
            <p>{ar ? "من اختيار الاسم إلى رسم الشعار وبناء الهوية" : "From choosing a name to sketching the mark and shaping the identity"}</p>
            <span className={s.link}>{ar ? "اكتشف القصة" : "Explore the story"}{arrow}</span>
          </div>
          <Image src={path("work/bithan/hero.svg")} width={1126} height={1591} alt="" unoptimized />
        </Link>
        <Projects locale={locale} />
        <Link className={s.link} href={path("work")}>{ar ? "كل المشاريع" : "All projects"}{arrow}</Link>
      </section>
      <section className={s.dark}>
        <div className={s.study} data-reveal>
          <div>
            <div className={s.label}>{ar ? "دراسة حالة   /   عيادة تجميل في البحرين" : "CASE STUDY   /   BAHRAIN CLINIC"}</div>
            <h2>{ar ? "من رسائل متفرقة" : "From scattered chats"}<br />{ar ? "إلى مواعيد مؤكدة" : "to confirmed visits"}</h2>
            <p>{ar ? <>كانت متابعة الاستفسارات تتم يدويًا. ربطنا واتساب بنظام العملاء، ونظّمنا الحجز والتذكير وإعادة التواصل.</> : "The team followed up manually. We connected WhatsApp to the clinic’s CRM and automated booking reminders and follow-ups."}</p>
          </div>
          <div className={s.stat}>
            <strong dir="ltr">+<span data-count>30</span>%</strong>
            <p>{ar ? "تحسّن تقريبي في تحويل الاستفسارات إلى حجوزات في هذا المشروع." : "Approximate increase in enquiry-to-booking conversion for this project."}</p>
            <small>{ar ? "وانخفض ضغط العمل على الاستقبال بنحو ٤٠٪" : "Reception workload also dropped by about 40%"}</small>
          </div>
          <Link href={path("work#case-studies")} className={s.link}>{ar ? "اقرأ دراسة الحالة" : "Read the case study"}{arrow}</Link>
        </div>
      </section>
      <Finder locale={locale} />
      <section className={s.block} id="services">
        <div className={s.label}>{ar ? "خدمات ديوانك" : "OUR SERVICES"}</div>
        <h2>{ar ? "كيف نساعدك؟" : "How we can help"}</h2>
        {services.map(([slug, title, text], index) =>
          <Link key={slug} className={s.service} href={path(slug)} data-reveal>
            <ServiceStroke index={index} />
            <h3>{title}</h3><p>{text}</p><Icon name={ar ? "ArrowUpLeft" : "ArrowUpRight"} />
          </Link>)}
      </section>
      <section className={s.soft} id="offers">
        <div className={s.block}>
          <div className={s.label}>{ar ? "باقات مختارة" : "FEATURED PACKAGES"}</div>
          <h2>{ar ? "اختر باقتك" : "Pick a package"}</h2>
          <Packages locale={locale} />
          <Link href={path("offers")} className={s.link}>{ar ? "كل العروض" : "All offers"}{arrow}</Link>
        </div>
      </section>
      <Reviews locale={locale} />
      <Questions locale={locale} />
      <section className={s.dark}>
        <div className={s.contact}>
          <div className={s.contactArt} data-reveal aria-hidden="true">
            <Image src="/sculpted/ribbon.webp" width={1254} height={1254} alt="" unoptimized />
            <svg viewBox="0 0 240 240" fill="none">
              <path d="M58 188V52H114A68 68 0 1 1 114 188H58" pathLength={1} stroke="currentColor" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <Image src="/brand/mark/dewank-mark-240.webp" width={240} height={240} alt="" unoptimized />
          </div>
          <h2 data-reveal>{ar ? "حدّثنا عن" : "Tell us about"}<br /><span>{ar ? "مشروعك" : "your project"}</span></h2>
          <div className={s.actions}>
            <WhatsApp locale={locale} />
            <Link className={s.link} href={path("contact")}>{ar ? "أرسل موجزًا" : "Send a brief"}{arrow}</Link>
          </div>
        </div>
      </section>
      </>}
    </main>
    <footer className={s.dark}>
      <div className={s.footer}>
        <div>{logo}<a href="mailto:hello@dewank.com">hello@dewank.com</a><a dir="ltr" href="tel:+97339066649">+973 3906 6649</a></div>
        <div><strong>{nav[0][1]}</strong>{services.map(([slug, title], i) =>
          <Link href={path(slug)} key={slug}>{[title, title, ar ? "تصميم المواقع" : "Website design", ar ? "أتمتة واتساب" : "WhatsApp automation"][i]}</Link>)}</div>
        <div><strong>{ar ? "استكشف" : "Explore"}</strong>{links.slice(1)}</div>
        <div><strong>{ar ? "تابعنا" : "Follow us"}</strong>
          <a href="https://www.instagram.com/dewank_marketing">Instagram</a>
          <a href="https://www.linkedin.com/company/dewank/">LinkedIn</a>
        </div>
        <a href="#top" className={s.circle} aria-label={ar ? "العودة للأعلى" : "Back to top"}><Icon name="ArrowUp" /></a>
      </div>
      <div className={s.legal}>
        <span dir="ltr">© 2026 Dewank</span>
        <Link href={path("privacy")}>{ar ? "سياسة الخصوصية" : "Privacy policy"}</Link>
        <button data-dewank-consent-open="">{ar ? "إعدادات ملفات الارتباط" : "Cookie settings"}</button>
        <Link href={language} lang={ar ? "en" : "ar"}>{ar ? "English" : "العربية"}</Link>
      </div>
    </footer>
  </div>;
}
