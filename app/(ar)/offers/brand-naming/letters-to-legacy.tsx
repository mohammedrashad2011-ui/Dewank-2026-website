import Link from "next/link";
import type { CSSProperties } from "react";
import { SceneMotion } from "./scene-motion";
import { storyWords } from "./story-letters";

// "From letters to legacy": the hero letters and the four-stage story. Both are server components, so all text is in the
// HTML. SceneMotion is the only client code. Without JavaScript or with reduced motion, CSS shows the four stages as
// still pictures instead of the pinned scene (see brand-naming-legacy.css).
type Locale = "ar" | "en";

// id, x and y in % of the scene, size in % of its width, depth for the pointer response, phone visibility
type HeroLetter = [string, number, number, number, number, boolean];
const heroLetters: Record<Locale, HeroLetter[]> = {
  ar: [["ain", 47, 47, 92, 1, true], ["noon", 17, 30, 62, 1.7, true], ["kaf", 80, 24, 64, 1.4, true], ["D", 82, 70, 56, 2.1, true], ["B", 22, 76, 56, 1.9, true], ["meem", 47, 8, 42, 2.5, false], ["heh", 55, 90, 44, 2.6, false]],
  en: [["G", 48, 48, 94, 1, true], ["A", 18, 27, 62, 1.7, true], ["kaf", 80, 24, 62, 1.4, true], ["D", 82, 72, 56, 2.1, true], ["ain", 18, 76, 58, 1.9, true], ["K", 47, 9, 42, 2.5, false], ["heh", 53, 92, 42, 2.6, false]],
};

export function HeroLetters({ locale }: { locale: Locale }) {
  return (
    <div className="l2l-hero" data-hero-letters="" aria-hidden="true">
      <span className="l2l-hero-glow" /><span className="l2l-hero-floor" />
      {heroLetters[locale].map(([id, x, y, size, depth, phone], index) => (
        <span key={id} className={phone ? "l2l-hero-letter" : "l2l-hero-letter l2l-wide-only"} style={{ "--x": x, "--y": y, "--s": size, "--z": depth, "--i": index } as CSSProperties}>
          <i>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/offers/naming/hero-${id}-420.webp`} srcSet={`/offers/naming/hero-${id}-240.webp 240w, /offers/naming/hero-${id}-420.webp 420w, /offers/naming/hero-${id}-640.webp 640w`} sizes={`(min-width: 981px) ${Math.round(size * 0.45)}vw, ${Math.round(size * 0.65)}vw`} width={640} height={640} alt="" loading={phone ? "eager" : "lazy"} decoding="async" fetchPriority={index === 0 ? "high" : "low"} />
          </i>
        </span>
      ))}
    </div>
  );
}

const copy = {
  ar: {
    kicker: "مثال توضيحي: مقهى مختص",
    title: "من مجرد حروف إلى علامة تجارية",
    skip: "انتقل إلى الباقة والسعر",
    nav: "مراحل القصة",
    other: "SAMAR",
    steps: [
      { name: "الحروف", title: "نبدأ من الاحتمالات", text: "نفهم نشاطك وجمهورك وسوقك، ثم نستكشف اتجاهات كثيرة ونستبعد ما لا يخدم مشروعك." },
      { name: "الاسم", title: "كل حرف يجد مكانه", text: "سَمار، اسم مستوحى من السَّمَر وحديث المساء. قصير، ويسهل نطقه وكتابته بالعربية والإنجليزية." },
      { name: "الهوية", title: "الاسم يحدد الاتجاه", text: "اسم مسائي يقود إلى ألوان عميقة وهلال بسيط ونبرة هادئة. الباقة تشمل توجهًا أوليًا للشخصية والنبرة والمزاج البصري." },
      { name: "التطبيقات", title: "ثم يعيش مع الناس", text: "تصور للاسم بعد تصميم هويته. تصميم الشعار والهوية والتغليف خارج باقة التسمية. تحتاج الشعار والهوية أيضًا؟ راجع" },
    ],
    bundle: "باقة الاسم والهوية",
    bundleHref: "/offers/name-identity",
    stills: ["حروف عربية ثلاثية الأبعاد متناثرة من زجاج ونحاس", "الحروف نفسها مجتمعة في اسم سَمار", "لوحة اتجاه بصري لاسم سَمار: ألوان وهلال ونمط", "تصور توضيحي لكوب وعلبة وكيس قهوة باسم سَمار"],
    board: { palette: "الألوان", type: "الخط", tone: "النبرة", toneText: "دافئة، هادئة، مضيافة", pattern: "النمط", glyphs: "أبجد", colours: ["باذنجاني", "نحاس", "خوخي", "عاجي"] },
  },
  en: {
    kicker: "Illustrative example: a specialty café",
    title: "From letters to legacy",
    skip: "Go to the package and price",
    nav: "Story stages",
    other: "سَمار",
    steps: [
      { name: "Letters", title: "It starts with possibilities", text: "We learn your business, audience and market, explore many directions, and drop the ones that do not serve you." },
      { name: "Name", title: "Every letter finds its place", text: "Samar, inspired by the Arabic word for evening talk and company. Short, and easy to say and write in both languages." },
      { name: "Identity", title: "The name sets the direction", text: "An evening name leads to deep colours, a simple crescent and a calm voice. The package includes an initial direction for personality, voice and visual mood." },
      { name: "Real life", title: "Then it lives with people", text: "The name imagined after its identity is designed. Logo, identity and packaging design are outside this package. Need the logo and identity too? See the" },
    ],
    bundle: "name and identity package",
    bundleHref: "/en/offers/name-identity",
    stills: ["Scattered three-dimensional letters in glass and copper", "The same letters joined into the name SAMAR", "A visual direction board for SAMAR: colours, crescent and pattern", "Illustrative cup, box and coffee pouch for the name SAMAR"],
    board: { palette: "Colour", type: "Typeface", tone: "Voice", toneText: "Warm, calm, hospitable", pattern: "Pattern", glyphs: "Aa", colours: ["Aubergine", "Copper", "Peach", "Ivory"] },
  },
} as const;

// Where each letter floats before it finds its place: x and y in % of the canvas from its centre, size, tilt
const scatter = [[27, -25, 1.25, -8], [-25, -17, 1.3, 10], [15, 25, 1.05, 14], [-22, 26, 1.15, -12], [2, 2, 1, 0]];
const drifters: Record<Locale, [string, number, number, number][]> = {
  ar: [["noon", 4, -36, 25], ["D", 37, 9, 21], ["heh", -39, 4, 19], ["K", -5, 41, 19]],
  en: [["noon", 4, -38, 25], ["B", 38, 8, 21], ["heh", -39, 5, 19], ["ain", -4, 40, 21]],
};
const swatches = ["#3a1a2e", "#c77b4a", "#e9be9c", "#f3e3d0"];
const Crescent = ({ className }: { className?: string }) => <svg className={className} viewBox="0 0 100 100" aria-hidden="true"><path d="M58 9a42 42 0 1 0 33 57A35 35 0 0 1 58 9Z" fill="currentColor" /></svg>;

export function LettersToLegacy({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const word = storyWords[locale];
  return (
    <section className="l2l" id="letters-to-legacy" data-story="" data-stage="1" aria-labelledby="l2l-title" style={{ "--word-w": word.width, "--word-h": word.height } as CSSProperties}>
      <span className="l2l-anchor" id="l2l-1" /><span className="l2l-anchor" id="l2l-2" /><span className="l2l-anchor" id="l2l-3" /><span className="l2l-anchor" id="l2l-4" />
      <div className="l2l-pin">
        <div className="l2l-dusk" aria-hidden="true" />
        <div className="l2l-rail">
          <header>
            <p className="l2l-kicker">{t.kicker}</p>
            <h2 id="l2l-title">{t.title}</h2>
          </header>
          <ol className="l2l-steps">
            {t.steps.map((step, index) => (
              <li key={step.name} data-step={index + 1}>
                <p className="l2l-step-name"><b>0{index + 1}</b>{step.name}</p>
                <h3>{step.title}</h3>
                <p>{step.text}{index === 3 && <> <Link href={t.bundleHref}>{t.bundle}</Link>.</>}</p>
                <picture className="l2l-still">
                  <img src={`/offers/naming/still-${locale}-${index + 1}.webp`} width={960} height={840} loading="lazy" decoding="async" alt={t.stills[index]} />
                </picture>
              </li>
            ))}
          </ol>
          <div className="l2l-foot">
            <nav className="l2l-nav" aria-label={t.nav}>
              {t.steps.map((step, index) => <a key={step.name} href={`#l2l-${index + 1}`} data-to={index + 1}><span>{step.name}</span></a>)}
            </nav>
            <a className="l2l-skip" href="#package">{t.skip}</a>
          </div>
        </div>

        <div className="l2l-canvas" aria-hidden="true">
          <div className="l2l-floor" />
          {drifters[locale].map(([id, x, y, size], index) => (
            <span key={id} className="l2l-drift" style={{ "--x": x, "--y": y, "--s": size, "--i": index } as CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <i><img src={`/offers/naming/hero-${id}-240.webp`} width={240} height={240} alt="" loading="lazy" decoding="async" /></i>
            </span>
          ))}
          <div className="l2l-board">
            <div className="l2l-tile l2l-colours"><small>{t.board.palette}</small><div>{swatches.map((hex, index) => <span key={hex} style={{ background: hex }}><b>{t.board.colours[index]}</b><bdi dir="ltr">{hex.toUpperCase()}</bdi></span>)}</div></div>
            <div className="l2l-tile l2l-typo"><small>{t.board.type}</small><b>{t.board.glyphs}</b></div>
            <div className="l2l-tile l2l-pattern"><small>{t.board.pattern}</small><div>{Array.from({ length: 15 }, (_, index) => <Crescent key={index} />)}</div></div>
            <div className="l2l-tile l2l-tone"><small>{t.board.tone}</small><b>{t.board.toneText}</b></div>
          </div>
          <div className="l2l-photo">
            <picture>
              <source type="image/avif" srcSet="/offers/naming/scene-800.avif 800w, /offers/naming/scene-1400.avif 1400w" sizes="(min-width: 981px) 66vw, 130vw" />
              <img src="/offers/naming/scene-1400.webp" srcSet="/offers/naming/scene-800.webp 800w, /offers/naming/scene-1400.webp 1400w" sizes="(min-width: 981px) 66vw, 130vw" width={1400} height={1400} loading="lazy" decoding="async" alt="" />
            </picture>
          </div>
          <div className="l2l-word" dir="ltr">
            <Crescent className="l2l-mark" />
            {word.letters.map((letter, index) => (
              <span
                key={letter.id}
                className="l2l-letter"
                style={{ "--wx": letter.x, "--wy": letter.y, "--sx": scatter[index][0], "--sy": scatter[index][1], "--sk": scatter[index][2], "--sr": `${scatter[index][3]}deg`, "--i": index } as CSSProperties}
              >
                <i className="l2l-solid" data-sheet={`/offers/naming/spin-${letter.id}.webp`} style={{ "--sheet": `url(/offers/naming/spin-${letter.id}.webp)` } as CSSProperties} />
                <svg className="l2l-flat" viewBox="-650 -650 1300 1300"><path d={letter.d} /></svg>
              </span>
            ))}
            <span className="l2l-other" lang={locale === "ar" ? "en" : "ar"}>{t.other}</span>
          </div>
        </div>
      </div>
      <SceneMotion />
    </section>
  );
}
