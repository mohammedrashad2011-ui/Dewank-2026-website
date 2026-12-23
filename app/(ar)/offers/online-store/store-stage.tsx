"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { resolveCurrentOfferPrice } from "../offer-pricing";
import { useLocalizedOfferCountry } from "../use-offer-price";
import { beforeEnding, useMessageOnClick } from "../use-message-on-click";
import { StoreOrderLink } from "./store-order";
import { productShare, stageCopy, storeOrder, type Locale, type StoreKey } from "./store-data";

// A shop front the visitor can shop in. They type the store name on the sign, take products off the shelf and place a
// sample order, so they see what their customer will see. The shelf is one photo cut into four buttons that stand side by
// side on a wide screen and two by two on a phone. Nothing is sold, sent or stored here.

const endings: Readonly<Record<Locale, readonly [string, (name: string) => string]>> = {
  ar: ["نشاطي: ", (name) => `اسم المتجر: ${name}.`],
  en: ["My business is: ", (name) => `Store name: ${name}.`],
};

/** Sample product prices follow the visitor's currency: a share of the starter package, rounded to a shelf price. */
function shelfPrice(starter: number, share: number) {
  const amount = starter * share;
  return amount >= 100 ? Math.round(amount / 5) * 5 : Math.max(1, Math.round(amount));
}

export function StoreStage({ locale }: { locale: Locale }) {
  const copy = stageCopy[locale];
  const [typed, setTyped] = useState("");
  const [store, setStore] = useState<StoreKey>("perfume");
  // The photo runs left to right, so the Arabic page lists the products from its right end.
  const shelf = locale === "ar" ? [3, 2, 1, 0] : [0, 1, 2, 3];
  const [bag, setBag] = useState<readonly number[]>([shelf[0]]);
  const [placed, setPlaced] = useState(false);
  const quote = resolveCurrentOfferPrice("store-start", useLocalizedOfferCountry(locale === "ar" ? 2200 : 6500));
  const currency = locale === "ar" ? quote.currencyLabel : quote.currency;
  const item = copy.stores[store];
  const own = typed.trim().replace(/\s+/g, " ");
  const name = own || item.name;
  const prices = productShare[store].map((share) => shelfPrice(quote.amount, share));
  const format = (amount: number) => new Intl.NumberFormat("en", { maximumFractionDigits: 0 }).format(amount);

  useMessageOnClick(useMemo(() => {
    const [ending, sentence] = endings[locale];
    return own ? (message: string) => beforeEnding(message, ending, sentence(own)) : null;
  }, [locale, own]));

  function choose(key: StoreKey) {
    setStore(key);
    setBag([shelf[0]]);
    setPlaced(false);
  }
  function toggle(index: number) {
    setPlaced(false);
    setBag((current) => (current.includes(index) ? current.filter((entry) => entry !== index) : [...current, index]));
  }

  return (
    <div id="store-stage" className="os" data-store={store} data-placed={placed ? "" : undefined}>
      <div className="os-stage">
        <div className="os-shop">
          <div className="os-ask">
            <label htmlFor="os-name">{copy.nameLabel}</label>
            <input id="os-name" type="text" dir={typed ? "auto" : undefined} value={typed} maxLength={22} placeholder={copy.namePlaceholder} autoComplete="off" enterKeyHint="done" spellCheck={false} data-clarity-mask="true"
              onChange={(event) => setTyped(event.target.value)}
              onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} />
            <div className="os-kinds" role="group" aria-label={copy.storesLabel}>
              {storeOrder.map((key) => <button key={key} type="button" aria-pressed={store === key} onClick={() => choose(key)}>{copy.stores[key].tab}</button>)}
            </div>
          </div>

          <div className="os-sign" data-nosnippet="" data-clarity-mask="true" style={{ "--len": Math.max(name.length, 7) } as CSSProperties}>
            <p className="os-name" dir="auto">{name}</p>
            <p>{item.line}</p>
          </div>

          <ul className="os-shelf" aria-label={copy.shelfLabel} data-nosnippet="">
            {shelf.map((index) => (
              <li key={index}>
                <button type="button" aria-pressed={bag.includes(index)} onClick={() => toggle(index)}>
                  <span className="os-photo" aria-hidden="true" style={{ backgroundImage: `url(/offers/online-store/${store}.webp)`, "--x": `${(index * 100) / 3}%` } as CSSProperties} />
                  <b>{item.products[index]}</b>
                  <span className="os-price">{format(prices[index])} {currency}</span>
                  <span className="os-add">{bag.includes(index) ? copy.remove : copy.add}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="os-bill" data-nosnippet="">
          <div className="os-paper" data-clarity-mask="true">
            <p className="os-bill-name" dir="auto">{name}</p>
            <p className="os-bill-sub">{placed ? copy.orderNo : copy.bag}</p>
            {bag.length ? (
              <dl className="os-lines">
                {bag.map((index) => <div key={index}><dt>{item.products[index]}</dt><dd>{format(prices[index])}</dd></div>)}
              </dl>
            ) : <p className="os-empty">{copy.empty}</p>}
            <dl className="os-sum">
              <div><dt>{copy.pay}</dt><dd>{copy.payValue}</dd></div>
              <div><dt>{copy.ship}</dt><dd>{copy.shipValue}</dd></div>
              <div className="os-total"><dt>{copy.total}</dt><dd>{format(bag.reduce((sum, index) => sum + prices[index], 0))} {currency}</dd></div>
            </dl>
            {placed ? <p className="os-stamp">{copy.stamp}</p> : <span className="os-stamp os-stamp-slot" aria-hidden="true" />}
            <button type="button" className="os-checkout" disabled={!bag.length} onClick={() => (placed ? choose(store) : setPlaced(true))}>{placed ? copy.again : copy.checkout}</button>
          </div>
          <p className="os-status" role="status">{placed ? copy.done : ""}</p>
        </div>
      </div>

      <ol className="os-steps" aria-label={copy.stepsLabel}>
        {copy.steps.map(([title, text]) => <li key={title}><b>{title}</b><p>{text}</p></li>)}
      </ol>
      <div className="os-close">
        <p>{copy.note}</p>
        <StoreOrderLink locale={locale} id="order-stage" className="button primary offer-consultation-cta" label={own ? copy.ctaNamed(own) : copy.cta} masked={Boolean(own)} />
      </div>
    </div>
  );
}
