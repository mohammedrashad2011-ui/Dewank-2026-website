"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { englishEquivalent, arabicEquivalent } from "../language-routes";
import { BidiText } from "../bidi-text";
import { ContactIcons } from "./contact-icons";
import { Icon } from "./symbols";
import s from "./home.module.css";

export default function SiteFrame({ locale, children }: { locale: "ar" | "en"; children: ReactNode }) {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const header = bar.current;
    if (!header) return;
    header.removeAttribute("data-hidden");
    let last = window.scrollY;
    let pending = 0;
    const update = () => {
      pending = 0;
      const y = Math.max(0, window.scrollY);
      if (y > header.offsetHeight && Math.abs(y - last) < 10) return;
      header.toggleAttribute("data-hidden", y > header.offsetHeight && y > last);
      last = y;
    };
    const onScroll = () => { if (!pending) pending = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);
  // Pause continuous decorative motion outside the viewport.
  useEffect(() => {
    const main = document.getElementById("page-body");
    if (!main || !("IntersectionObserver" in window)) return;
    const panels = main.querySelectorAll(".wd-cinema, .wd-hero, .bn2-hero, .sa-hero, .bn2-video, .offer-visual-proof");
    if (!panels.length) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.toggleAttribute("data-motion-paused", !entry.isIntersecting);
    }, {rootMargin:"80px"});
    panels.forEach(panel=>observer.observe(panel));
    return () => {
      observer.disconnect();
      panels.forEach(panel=>panel.removeAttribute("data-motion-paused"));
    };
  }, [pathname]);
  const menu = useRef<HTMLDialogElement>(null);
  const ar = locale === "ar";
  const path = (slug: string) => (ar ? "" : "/en") + "/" + slug;
  const equivalent = ar ? englishEquivalent(pathname) : arabicEquivalent(pathname);
  // In the absence of a translation, offer the nearest English index explicitly.
  // These navigation destinations are independent of hreflang.
  const fallback = ar && equivalent === "/en" && pathname !== "/"
    ? pathname.startsWith("/guides/") ? "Guides"
      : pathname.startsWith("/about/") ? "About"
      : "Services"
    : null;
  const language = fallback ? "/en/" + fallback.toLowerCase() : equivalent;
  const services = ar ? [
    ["branding", "البراند والهوية"], ["services/social-media-content", "إدارة السوشيال والمحتوى"],
    ["digital-marketing", "التسويق الرقمي"], ["paid-ads", "إعلانات Meta وGoogle"],
    ["seo-aeo", "تحسين SEO وAEO"], ["website-design", "تصميم المواقع"],
    ["whatsapp-automation", "أتمتة واتساب وCRM"], ["ai-automation", "حلول الذكاء الاصطناعي"],
  ] : [
    ["branding", "Brand and identity"], ["social-media-content", "Social media"],
    ["digital-marketing", "Digital marketing"], ["paid-advertising", "Paid ads"],
    ["seo-geo-aeo", "SEO, GEO and AEO"], ["website-design", "Website design"],
    ["whatsapp-crm-automation", "WhatsApp and CRM"], ["ai-automation", "AI automation"],
  ];
  const logo = <a href={pathname === (ar ? "/" : "/en") ? "#top" : (ar ? "/" : "/en")} className={s.logo} aria-label={ar ? "ديوانك" : "Dewank"}>
    <Image alt="" src="/brand/mark/dewank-mark-240.webp" width={51} height={51} unoptimized />
    {ar ? <span className={s.wordmark} aria-hidden="true" /> : "Dewank"}
  </a>;
  const nav = [
    [path("services"), ar ? "الخدمات" : "Services"], [path("work"), ar ? "أعمالنا" : "Our work"],
    [path("offers"), ar ? "العروض" : "Offers"], [path("guides"), ar ? "أدلة النمو" : "Guides"],
    [path("about"), ar ? "عن ديوانك" : "About"],
  ];
  const links = nav.map(([href, label]) => <Link prefetch={false} href={href} key={href} aria-current={pathname === href ? "page" : undefined} onClick={() => menu.current?.close()}>{label}</Link>);
  const contact = <Link prefetch={false} href={path("contact")} onClick={() => menu.current?.close()}>{ar ? "تواصل معنا" : "Contact us"}</Link>;
  return <>
    <div id="top" />
    <div className={[s.home, s.frameHeader].join(" ")} dir={ar ? "rtl" : "ltr"} ref={bar}>
      <a className={s.skip} href="#page-body">{ar ? "تخطَّ إلى المحتوى" : "Skip to content"}</a>
      <header className={s.bar}>
        {logo}
        <nav aria-label={ar ? "القائمة الرئيسية" : "Main navigation"}>{links}</nav>
        <Link prefetch={false} className={s.mobileOffer} href={path("offers")}>{ar ? "العروض" : "Offers"}</Link>
        <div>
          <Link prefetch={false} href={language} lang={ar ? "en" : "ar"} className={fallback ? s.languageIndex : undefined}>
            {ar ? "EN" : "العربية"}{fallback && <small>{fallback}</small>}
          </Link>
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
    </div>
    <div id="page-body" tabIndex={-1}>{children}</div>
    <div className={s.home} dir={ar ? "rtl" : "ltr"}>
      <footer className={s.dark}>
        <div className={s.footer}>
          <div>{logo}<ContactIcons ar={ar} /><a dir="ltr" href="tel:+97339066649">+973 3906 6649</a></div>
          <div><strong>{nav[0][1]}</strong>{services.map(([slug, title]) =>
            <Link prefetch={false} href={path(slug)} key={slug}>{ar ? <BidiText text={title} /> : title}</Link>)}</div>
          <div><strong>{ar ? "استكشف" : "Explore"}</strong>{links}{contact}
            {ar ? <Link prefetch={false} href="/ats-cv">السيرة الذاتية <bdi>ATS</bdi></Link> : <Link prefetch={false} href="/en/brand-naming">Brand naming</Link>}</div>
          <div className={s.shelf}><strong>{ar ? "هدايا ومنتجات" : "Products"}</strong>
            {ar ? <><Link prefetch={false} href="/gifts">هدايا ديوانك</Link><Link prefetch={false} href="/products">منتجات ديوانك</Link></> : <><Link prefetch={false} href="/en/products">Dewank Products</Link><Link prefetch={false} href="/en/names-in-arabic">Names in Arabic</Link></>}</div>
          <a href="#top" className={s.circle} aria-label={ar ? "العودة للأعلى" : "Back to top"}><Icon name="ArrowUp" /></a>
        </div>
        <div className={s.legal}>
          <span dir="ltr">© 2026 Dewank</span>
          <Link prefetch={false} href={path("privacy")}>{ar ? "سياسة الخصوصية" : "Privacy policy"}</Link>
          <button data-dewank-consent-open="">{ar ? "إعدادات ملفات الارتباط" : "Cookie settings"}</button>
          <Link prefetch={false} href={language} lang={ar ? "en" : "ar"}>{fallback ? "English · " + fallback : ar ? "English" : "العربية"}</Link>
        </div>
      </footer>
    </div>
  </>;
}
