"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { beforeEnding, useMessageOnClick } from "../use-message-on-click";
import { campaignOrder, journeyCopy, stepOrder, type CampaignKey, type Locale, type StepKey } from "./ad-journey-data";
import { LandingOfferWhatsApp } from "./localized-landing-offer";

// The visitor types the offer they advertise and walks their customer's path: the ad, the four parts of the landing page
// and the request that reaches the business. The same words appear in all three phones. On a wide screen the phones stand
// side by side. On a phone only the one of the current step is shown.

const pageSteps: readonly StepKey[] = ["first", "persuade", "objections", "action"];
const endings: Readonly<Record<Locale, readonly [string, (offer: string) => string]>> = {
  ar: ["نشاطي: ", (offer) => `العرض الذي أعلن عنه: ${offer}.`],
  en: ["My service is: ", (offer) => `The offer I advertise: ${offer}.`],
};

type Props = { locale: "ar"; orderHref?: undefined } | { locale: "en"; orderHref: string };

export function AdJourney({ locale, orderHref }: Props) {
  const copy = journeyCopy[locale];
  const [typed, setTyped] = useState("");
  const [campaign, setCampaign] = useState<CampaignKey>("course");
  const [step, setStep] = useState<StepKey>("ad");
  const [sent, setSent] = useState(0);
  const item = copy.campaigns[campaign];
  const own = typed.trim().replace(/\s+/g, " ");
  const offer = own || item.offer;
  const index = stepOrder.indexOf(step);
  const pageIndex = Math.max(0, pageSteps.indexOf(step));
  const phone = step === "ad" ? 0 : step === "request" ? 2 : 1;
  const photo = `/offers/landing/${campaign}.webp`;

  useMessageOnClick(useMemo(() => {
    const [ending, sentence] = endings[locale];
    return own ? (message: string) => beforeEnding(message, ending, sentence(own)) : null;
  }, [locale, own]));

  function send() {
    setSent((count) => count + 1);
    setStep("request");
  }

  return (
    <div id="ad-journey" className="aj" data-campaign={campaign} data-step={step} style={{ "--len": Math.max(offer.length, 14) } as CSSProperties}>
      <div className="aj-stage">
        <div className="aj-ask">
          <label htmlFor="aj-offer">{copy.offerLabel}</label>
          <input id="aj-offer" type="text" dir={typed ? "auto" : undefined} value={typed} maxLength={34} placeholder={copy.offerPlaceholder} autoComplete="off" enterKeyHint="done" spellCheck={false} data-clarity-mask="true"
            onChange={(event) => setTyped(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} />
          <div className="aj-campaigns" role="group" aria-label={copy.campaignsLabel}>
            {campaignOrder.map((key) => <button key={key} type="button" aria-pressed={campaign === key} onClick={() => { setCampaign(key); setStep("ad"); }}>{copy.campaigns[key].tab}</button>)}
          </div>
        </div>

        <div className="aj-phones" data-nosnippet="" data-clarity-mask="true">
          <figure data-on={phone === 0 ? "" : undefined}>
            <figcaption>{copy.phones[0]}</figcaption>
            <div className="aj-phone aj-feed">
              <div className="aj-feed-head"><i aria-hidden="true">{item.brand.slice(0, 1)}</i><b>{item.brand}</b><span>{copy.sponsored}</span></div>
              <div className="aj-ad" style={{ backgroundImage: `url(${photo})` }}><p dir="auto">{offer}</p></div>
              <button type="button" className="aj-feed-action" onClick={() => setStep("first")}>{copy.adAction}<span aria-hidden="true">›</span></button>
              <div className="aj-feed-rest" aria-hidden="true"><i /><i /><i /></div>
            </div>
          </figure>

          <figure data-on={phone === 1 ? "" : undefined}>
            <figcaption>{copy.phones[1]}</figcaption>
            <div className="aj-phone aj-page">
              <div className="aj-page-track" style={{ "--at": pageIndex } as CSSProperties}>
                <div className="aj-first" inert={pageIndex !== 0} style={{ "--photo": `url(${photo})` } as CSSProperties}>
                  <b>{item.brand}</b>
                  <p className="aj-head" dir="auto">{offer}</p>
                  <p>{item.line}</p>
                </div>
                <div inert={pageIndex !== 1}>
                  <p className="aj-head">{copy.pointsTitle}</p>
                  <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
                <div inert={pageIndex !== 2}>
                  <p className="aj-head">{copy.answersTitle}</p>
                  <dl>{Object.entries(item.answers).map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}</dl>
                </div>
                <div inert={pageIndex !== 3}>
                  <p className="aj-head">{copy.formTitle}</p>
                  <div className="aj-form" aria-hidden="true">{copy.fields.map((field) => <span key={field}>{field}</span>)}</div>
                </div>
              </div>
              <button type="button" className="aj-page-action" onClick={pageIndex === 3 ? send : () => setStep("action")}>{pageIndex === 3 ? copy.send : item.action}</button>
            </div>
          </figure>

          <figure data-on={phone === 2 ? "" : undefined}>
            <figcaption>{copy.phones[2]}</figcaption>
            <div className="aj-phone aj-chat">
              <div className="aj-chat-head"><i aria-hidden="true" /><b>{copy.chatName}</b></div>
              <div className="aj-chat-body" key={sent}>
                <p className="aj-bubble" dir="auto">{copy.chat(offer)}<small>{copy.chatTime}</small></p>
                <div className="aj-track">
                  <b>{copy.trackTitle}</b>
                  <dl>{copy.track.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
                </div>
              </div>
            </div>
          </figure>
        </div>
      </div>

      <ol className="aj-steps" aria-label={copy.stepsLabel}>
        {stepOrder.map((key) => (
          <li key={key} data-active={step === key ? "" : undefined}>
            <button type="button" aria-pressed={step === key} onClick={() => setStep(key)}><span>{copy.steps[key][0]}</span></button>
            <p><b>{copy.steps[key][0]}</b>{copy.steps[key][1]}</p>
          </li>
        ))}
      </ol>
      <div className="aj-turn">
        <button type="button" disabled={index === 0} onClick={() => setStep(stepOrder[index - 1])}>{copy.previous}</button>
        <button type="button" disabled={index === stepOrder.length - 1} onClick={step === "action" ? send : () => setStep(stepOrder[index + 1])}>{copy.next}</button>
      </div>

      <div className="aj-close">
        <p>{copy.note}</p>
        {locale === "ar"
          ? <LandingOfferWhatsApp kind="base" id="order-stage" className="button primary offer-consultation-cta" label="ابدأ صفحتك" />
          : <a id="order-stage" className="button primary offer-consultation-cta" href={orderHref} target="_blank" rel="noopener noreferrer">Start your page <span>→</span></a>}
      </div>
    </div>
  );
}
