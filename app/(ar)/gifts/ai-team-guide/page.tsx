import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SculptedHome from "@/app/components/sculpted/home";
import base from "@/app/components/sculpted/pages.module.css";
import { Footer, Header } from "@/app/components/site-shell";
import { aiTeamGuide as gift } from "@/app/lib/gifts";
import { createMetadata, jsonLd, organizationId, siteUrl } from "@/app/lib/seo";
import { GiftDownload } from "../gift-download";
import s from "../gifts.module.css";

const title = "دليل بناء فريق عمل بالذكاء الاصطناعي PDF مجاني | ديوانك";
const description = "دليل عربي مجاني من 19 صفحة: ثماني أدوات ذكاء اصطناعي بأدوار واضحة، وروابطها الرسمية، وترتيب التنفيذ، وأمثلة لمتجر وعيادة وعلامة عطور.";

export const metadata: Metadata = createMetadata({
  title,
  description,
  path: gift.path,
  keywords: ["فريق عمل بالذكاء الاصطناعي", "أدوات الذكاء الاصطناعي للمشاريع", "دليل الذكاء الاصطناعي PDF", "أتمتة المشاريع الصغيرة"],
});

// Grouped from the 16 sections in the guide's own table of contents.
const contents = [
  ["تعرف الأدوات", "دور كل أداة وما تفعله، ورابطها الرسمي، واستخدامات عملية لها."],
  ["تحسب المطلوب", "صعوبة التركيب، وما هو مجاني وما هو مدفوع، ومتطلبات الجهاز."],
  ["تبدأ بالترتيب", "ترتيب تنفيذ مقترح، ومخطط يوضح من يسلّم لمن."],
  ["ترى مثالًا قريبًا منك", "علامة عطور، وعيادة، ومتجر إلكتروني."],
  ["تبقى صاحب القرار", "أخطاء شائعة، وحدود الأمان، ونقاط تحتاج اعتمادك."],
] as const;

const pages = [
  ["tools", "صفحة الأدوات: الأدوات الثماني ودور كل واحدة"],
  ["workflow", "صفحة مخطط سير العمل ونقاط الاعتماد البشري"],
  ["example", "صفحة مثال علامة العطور التجريبية"],
] as const;

export default function AiTeamGuidePage() {
  const url = `${siteUrl}${gift.path}`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${url}#page`, name: title, description, url, inLanguage: "ar", mainEntity: { "@id": `${url}#guide` } },
    { "@type": "DigitalDocument", "@id": `${url}#guide`, name: gift.title, description, url, inLanguage: "ar", encodingFormat: "application/pdf", isAccessibleForFree: true, image: `${siteUrl}${gift.cover.src}`, publisher: { "@id": organizationId } },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl }, { "@type": "ListItem", position: 2, name: "هدايا ديوانك", item: `${siteUrl}/gifts` }, { "@type": "ListItem", position: 3, name: gift.title, item: url }] },
  ] };

  return <>
    <Header />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <SculptedHome locale="ar">
      <div className={`${base.page} ${s.gifts}`}>
        <section className={s.guideHero}>
          <div>
            <nav className={s.crumbs} aria-label="مسار الصفحة"><Link href="/gifts">هدايا ديوانك</Link></nav>
            <h1>دليلك لبناء <em>فريق عمل</em> بالذكاء الاصطناعي</h1>
            <p>ثماني أدوات، لكل واحدة دور واضح. وخطوات مرتبة تبدأ بها في متجرك أو عيادتك أو مشروعك الصغير.</p>
            <GiftDownload giftId={gift.id} href={gift.file} source="site" location="hero" className={base.pill}>حمّل الدليل</GiftDownload>
            <p className={s.fine}>{gift.meta}، بدون تسجيل. الأمثلة الواردة في الدليل توضيحية.</p>
            <p className={s.fine}>لم يفتح الملف؟ <GiftDownload giftId={gift.id} href={gift.mirror} source="drive" location="hero">افتحه من Google Drive</GiftDownload></p>
          </div>
          <div className={s.stand}><Image className={s.sheet} src={gift.cover.src} width={gift.cover.width} height={gift.cover.height} alt={gift.cover.alt} priority unoptimized /></div>
        </section>
        <section className={base.pale}>
          <div className={s.inside}>
            <h2>ماذا تجد داخله؟</h2>
            <dl>{contents.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
          </div>
        </section>
        <section className={s.peek} aria-label="صفحات من الدليل">
          {pages.map(([name, alt]) => <Image key={name} className={s.sheet} src={`/gifts/ai-team-guide/${name}.webp`} width={579} height={820} alt={alt} loading="lazy" unoptimized />)}
        </section>
        <section className={base.dark}>
          <div className={base.next}>
            <h2>ابدأ بأداة واحدة هذا الأسبوع.</h2>
            <GiftDownload giftId={gift.id} href={gift.file} source="site" location="closing" className={base.pill}>حمّل الدليل</GiftDownload>
          </div>
        </section>
      </div>
    </SculptedHome>
    <Footer />
  </>;
}
