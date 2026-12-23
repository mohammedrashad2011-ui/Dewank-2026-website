import type { Locale } from "./site-preview-data";

// The WhatsApp messages of the small business website offer. Every order button carries the plain message. When the
// visitor has used the live sample, OrderMessageSync adds the name and the sample at the moment of the click.

export function orderText(locale: Locale, price: string) {
  return locale === "ar"
    ? `مرحبًا ديوانك، أرغب في بدء موقع لشركتي من باقة الموقع الصغير بسعر ${price}. نشاطي: `
    : "Hello Dewank, I would like to start a website with your small business website package. My business is: ";
}

export function orderTextWithSample(locale: Locale, price: string, name: string, sample: string | null) {
  const base = orderText(locale, price);
  if (name) {
    const seen = sample ? (locale === "ar" ? `. شاهدت نموذج: ${sample}` : `. I looked at the ${sample} sample`) : "";
    return `${base}${name}${seen}`;
  }
  if (!sample) return base;
  const label = locale === "ar" ? "نشاطي: " : "My business is: ";
  const seen = locale === "ar" ? `شاهدت نموذج: ${sample}. ` : `I looked at the ${sample} sample. `;
  return `${base.slice(0, -label.length)}${seen}${label}`;
}
