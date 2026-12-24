import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SculptedHome from "@/app/components/sculpted/home";
import { Icon } from "@/app/components/sculpted/symbols";
import base from "@/app/components/sculpted/pages.module.css";
import { Footer, Header } from "@/app/components/site-shell";
import { giftCards } from "@/app/lib/gift-cards";
import { createMetadata, jsonLd, organizationId, siteUrl } from "@/app/lib/seo";
import s from "./gifts.module.css";

const title = "هدايا ديوانك: أدلة وموارد مجانية لمشروعك | ديوانك";
const description = "أدلة وموارد مجانية من ديوانك لأصحاب المشاريع في الخليج، في التسويق والذكاء الاصطناعي. تحميل مباشر بدون تسجيل.";

export const metadata: Metadata = createMetadata({
  title,
  description,
  path: "/gifts",
  keywords: ["أدلة مجانية", "موارد مجانية للمشاريع", "دليل الذكاء الاصطناعي PDF", "هدايا ديوانك"],
});

export default function GiftsPage() {
  const url = `${siteUrl}/gifts`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": `${url}#page`, name: "هدايا ديوانك", description, url, inLanguage: "ar", isPartOf: { "@id": `${siteUrl}/#website` }, publisher: { "@id": organizationId }, hasPart: giftCards.map((gift) => ({ "@type": "CreativeWork", name: gift.title, url: `${siteUrl}${gift.path}` })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl }, { "@type": "ListItem", position: 2, name: "هدايا ديوانك", item: url }] },
  ] };

  return <>
    <Header />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <SculptedHome locale="ar">
      <div className={`${base.page} ${s.gifts}`}>
        <section className={s.intro}>
          <h1>هدايا <em>ديوانك</em></h1>
          <p>أدلة وأدوات مجانية لتطوير مشروعك. استخدمها مباشرة، بدون تسجيل.</p>
        </section>
        <section className={s.shelf} aria-label="الموارد المجانية">
          {giftCards.map((gift, index) => <Link className={s.gift} href={gift.path} key={gift.id}>
            <span className={s.stand}><Image className={s.sheet} src={gift.cover.src} width={gift.cover.width} height={gift.cover.height} alt={gift.cover.alt} priority={index === 0} unoptimized /></span>
            <span className={s.about}>
              <small>{gift.meta}</small>
              <h2>{gift.title}</h2>
              <span className={s.summary}>{gift.summary}</span>
              <span className={base.pill}>{gift.open} <Icon name="ArrowLeft" /></span>
            </span>
          </Link>)}
        </section>
      </div>
    </SculptedHome>
    <Footer />
  </>;
}
