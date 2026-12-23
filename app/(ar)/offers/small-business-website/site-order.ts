import type { Locale } from "./site-preview-data";

// Every order button on the page carries a plain WhatsApp message that ends by asking for the business type. When the
// visitor has used the live sample, the name and the sample they looked at are added to that message.

const ending: Readonly<Record<Locale, string>> = { ar: "نشاطي: ", en: "My business is: " };

export function withSample(locale: Locale, message: string, name: string, sample: string | null) {
  if (!message.endsWith(ending[locale]) || (!name && !sample)) return message;
  const seen = sample ? (locale === "ar" ? `شاهدت نموذج: ${sample}` : `I looked at the ${sample} sample`) : "";
  if (name) return `${message}${name}${seen && `. ${seen}`}`;
  return `${message.slice(0, -ending[locale].length)}${seen}. ${ending[locale]}`;
}
