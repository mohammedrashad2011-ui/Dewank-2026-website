import Link from "next/link";
import { notFound } from "next/navigation";
import SculptedHome from "@/app/components/sculpted/home";
import { showSeller } from "@/app/lib/name-gift/seller";
import type { Locale } from "./copy";
import { policyText } from "./policy-text";
import s from "./name-gift.module.css";

export function PolicyPage({ locale, page }: { locale: Locale; page: "terms" | "refunds" }) {
  if (!showSeller) notFound();
  const t = policyText[locale], { h1, lead, updated, parts } = t[page];
  return <SculptedHome locale={locale}><div className={s.gift}>
    <section className={`${s.wrap} ${s.policy}`}>
      <nav className={s.crumb} aria-label={locale === "ar" ? "مسار الصفحة" : "Breadcrumb"}><Link href={locale === "ar" ? "/products" : "/en/products"}>{t.shelf}</Link></nav>
      <h1>{h1}</h1>
      <p className={s.big}>{lead}</p>
      <p><small>{updated}</small></p>
      {parts.map(([title, ...lines]) => <div key={title}><h2>{title}</h2><div>{lines.map((line, i) => <p key={i}>{line}</p>)}</div></div>)}
    </section>
  </div></SculptedHome>;
}
