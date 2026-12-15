"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import OffersDecisionPanel from "../offers-decision-panel";
import { resolveCurrentOfferPrice } from "../../(ar)/offers/offer-pricing";
import { useLocalizedOfferCountry } from "../../(ar)/offers/use-offer-price";
import { PromotionalSaving } from "../../(ar)/offers/promotional-price";
import { hubCopy, hubFilterIds, hubOffers, hubVideo, type HubOffer, type HubLocale } from "../../(ar)/offers/offers-hub-data";
import { OfferIcon } from "../../(ar)/offers/offers-hub-icons";
import SculptedHome from "./home";
import { Sculpture } from "./interactive";
import { Icon } from "./symbols";
import s from "./catalog.module.css";

const shortFilters = {
  ar: ["الكل", "المحتوى", "الإعلانات", "المواقع وSEO", "التحويل", "الهوية", "الأتمتة"],
  en: ["All", "Content", "Ads", "Web & SEO", "Conversion", "Branding", "Automation"],
};

const catalog: HubOffer[] = [
  { ...hubVideo, slug: "ai-video-production", priceKey: "video-edit" },
  ...hubOffers,
];

type CatalogView = { filter: typeof hubFilterIds[number]; order: string; compare: boolean; picked: string[]; onlyPicked: boolean };
const initialView: CatalogView = { filter: "all", order: "default", compare: false, picked: [], onlyPicked: false };

type Question = { name: string; acceptedAnswer: { text: string } };

export default function OffersCatalog({ locale, questions }: { locale: HubLocale; questions: Question[] }) {
  const ar = locale === "ar";
  const t = hubCopy[locale];
  const prefix = ar ? "" : "/en";
  const [view, setView] = useState(initialView);
  const { filter, order, compare, picked, onlyPicked } = view;
  function togglePick(slug: string) {
    const next = picked.includes(slug) ? picked.filter(id => id !== slug) : [...picked, slug];
    updateView({ picked: next, onlyPicked: onlyPicked && next.length >= 2 });
  }
  // Keep the controls on this list entry without creating extra Back steps or changing the URL.
  function updateView(change: Partial<CatalogView>) {
    const next = { ...view, ...change };
    history.replaceState({ ...history.state, dewankCatalog: next }, "");
    setView(next);
  }
  const country = useLocalizedOfferCountry(900);
  const choices = catalog.map(item => ({ id: item.slug, title: item[locale].title, filter: item.filter }));
  const items = catalog.filter(item => onlyPicked ? picked.includes(item.slug) : filter === "all" || item.filter.split(" ").includes(filter))
    .map(item => ({ item, quote: resolveCurrentOfferPrice(item.priceKey, country) }));
  if (order !== "default") items.sort((a,b) => (a.quote.amount - b.quote.amount) * (order === "up" ? 1 : -1));
  const format = new Intl.NumberFormat(locale, { numberingSystem: "latn", maximumFractionDigits: 0 });
  const arrow = <Icon name={ar ? "ArrowUpLeft" : "ArrowUpRight"} />;
  useLayoutEffect(() => {
    const restore = () => {
      const saved = history.state?.dewankCatalog;
      if (saved && hubFilterIds.includes(saved.filter)) setView({ ...initialView, ...saved });
      else if (location.hash === "#offers-summary") setView({ ...initialView, compare: true });
    };
    restore();
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, []);

  return <SculptedHome locale={locale}>
    <div className={s.catalog}>
      <section className={s.intro}>
        <div>
          <span className={s.kicker}>{t.eyebrow}</span>
          <h1>{ar ? "باقات تسويق" : "Marketing packages"}<span>{ar ? "حسب هدفك" : "for your goals"}</span></h1>
          <p>{ar ? "قارن ما تستلمه ومدة التنفيذ وسعر البداية قبل أن تختار" : "Compare deliverables, timing and starting prices before you choose."}</p>
          <div className={s.actions}>
            <a href="#offers-explore">{t.browse} <span aria-hidden="true">↓</span></a>
            <a href="#offers-help">{ar ? "ساعدني أختار" : "Help me choose"}{arrow}</a>
          </div>
        </div>
        <div className={s.art} aria-hidden="true"><Sculpture position={0} /></div>
      </section>
      <section id="offers-explore" className={s.explore} aria-label={t.filterLabel}>
        <div id="offers-summary" className={s.tools}>
          <div className={s.toolbar}>
            <h2 aria-live="polite">{ar ? "العروض" : "Offers"} <span>({items.length})</span></h2>
            <div>
              <select aria-label={ar ? "ترتيب العروض" : "Sort offers"} value={order} onChange={e => updateView({ order: e.target.value })}>
                <option value="default">{ar ? "ترتيب الباقات" : "Sort offers"}</option>
                <option value="up">{ar ? "الأقل سعرًا" : "Lowest price"}</option>
                <option value="down">{ar ? "الأعلى سعرًا" : "Highest price"}</option>
              </select>
              <button type="button" aria-pressed={compare} aria-controls="offer-list" onClick={() => updateView({ compare: !compare, onlyPicked: false })}>
                {compare ? (ar ? "عرض البطاقات" : "Show cards") : (ar ? "قارن الباقات" : "Compare")}
              </button>
            </div>
          </div>
          <div className={s.filters} role="radiogroup" aria-label={t.filterGroup}>
            {hubFilterIds.map((id, index) => <label key={id}>
              <input type="radio" name="offers-filter" id={"offers-" + id} value={id} checked={!onlyPicked && filter === id} onChange={() => updateView({ filter: id, onlyPicked: false })} />
              <span>{shortFilters[locale][index]}</span>
            </label>)}
          </div>
        </div>
        {compare && <div className={s.pickBar} data-demo-tools="">
          <span role="status">{picked.length < 2 ? (ar ? "حدّد باقتين أو أكثر للمقارنة" : "Pick two or more packages to compare") : (ar ? "الباقات المحددة" : "Selected packages")} · {picked.length}</span>
          <button type="button" disabled={picked.length < 2} aria-pressed={onlyPicked} onClick={() => updateView({ onlyPicked: !onlyPicked })}>
            {onlyPicked ? (ar ? "رجوع للقائمة" : "Back to list") : (ar ? "قارن المحدد" : "Compare selected")}
          </button>
          {picked.length > 0 && <button type="button" onClick={() => updateView({ picked: [], onlyPicked: false })}>{ar ? "مسح الاختيار" : "Clear selection"}</button>}
        </div>}
        <div id="offer-list" className={compare ? s.compare : s.grid} aria-label={t.gridLabel}>
          {items.map(({item, quote}) => {
            const text = item[locale];
            const video = item.slug === "ai-video-production";
            return <article key={item.slug} className={s.card + " offer-card"} data-filter={item.filter} data-category={text.category} data-video={video} data-feature={video && !compare && filter === "all" && order === "default"}>
              {video && !compare && filter === "all" && order === "default" &&
                <Image className={s.poster} src="/videos/dewank-showreel-2026-poster-540.webp" alt={hubVideo[locale].posterAlt} width={540} height={960} unoptimized />}
              <div className={s.meta}><span><OfferIcon name={item.icon} />{text.category}</span><span>{text.time}</span></div>
              <h3>{compare && <input className={s.pick} type="checkbox" aria-label={(ar ? "قارن " : "Compare ") + text.title} checked={picked.includes(item.slug)} onChange={() => togglePick(item.slug)} />}<Link className="offer-card-hit" href={prefix + item.path} prefetch={false}>{text.title}</Link></h3>
              <p>{compare ? text.hook : text.text}</p>
              {item.slug === "30-day-content-package" && <Link className={s.alternate} href={(ar ? "/services/social-media-content" : "/en/social-media-content") + "#monthly-management"}>
                {ar ? "تحتاج إدارة الحساب؟ قارن باقات الإدارة" : "Need publishing? Compare management plans"}
              </Link>}
              <div className={s.bottom}>
                <div><small>{text.label}</small>
                  <strong>{format.format(quote.amount)} <bdi>{ar ? quote.currencyLabel : quote.currency}</bdi></strong>
                  <PromotionalSaving quote={quote} locale={locale} />
                </div>
                <span className={s.go} aria-hidden="true">{arrow}</span>
              </div>
            </article>;
          })}
        </div>
        <div className={s.help} id="offers-help">
          <OffersDecisionPanel locale={locale} offers={choices} />
          <a className={s.direct} href={"https://wa.me/97339066649?text=" + encodeURIComponent(ar ? "مرحبًا ديوانك، أحتاج مساعدة في اختيار الباقة المناسبة لنشاطي" : "Hello Dewank, could you help me choose a package for my business?")} target="_blank" rel="noopener noreferrer">{t.recommend}{arrow}</a>
        </div>
      </section>
      <section className={s.proof}>
        <h2>{t.proofTitle}</h2>
        {t.proof.map(([quote, credit]) => <figure key={credit}><blockquote>{ar ? "«" + quote + "»" : "“" + quote + "”"}</blockquote><figcaption>{credit}</figcaption></figure>)}
      </section>
      <section className={s.questions} id="offers-faq">
        <h2>{t.faqTitle}</h2>
        <div>{questions.map(q => <details key={q.name} name="offers-faq"><summary>{q.name}</summary><p>{q.acceptedAnswer.text}</p></details>)}</div>
      </section>
    </div>
  </SculptedHome>;
}
