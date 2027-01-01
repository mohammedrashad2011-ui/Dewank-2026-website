// Download links and the delivery email. A link is a signed note of what was paid for, so nothing is stored about buyers.
import { createHmac, timingSafeEqual } from "node:crypto";
import { getName, isStyle } from "./catalog.mjs";

const DAYS = 30;
const sign = (secret, body) => createHmac("sha256", secret).update(`name-gift:${body}`).digest("base64url");

export function createDownloadToken(secret, { orderId, slug, style, spelling }, now = Date.now()) {
  const body = Buffer.from(JSON.stringify([orderId, slug, style, spelling, Math.floor(now / 1000) + DAYS * 86400])).toString("base64url");
  return `${body}.${sign(secret, body)}`;
}

/** What the link pays for, or null when it is not ours, was changed or has expired. */
export function readDownloadToken(secret, token, now = Date.now()) {
  if (typeof token !== "string" || token.length > 400) return null;
  const [body, signature, extra] = token.split(".");
  if (!body || !signature || extra !== undefined) return null;
  const expected = Buffer.from(sign(secret, body)), given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const [orderId, slug, style, spelling, until] = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    return until * 1000 > now ? { orderId, slug, style, spelling } : null;
  } catch { return null; }
}

export function giftEmail({ name, link, orderId, locale }) {
  return locale === "ar" ? {
    subject: `ملفات اسم ${name.en} بالخط العربي`,
    text: `شكرًا لشرائك من ديوانك.\n\nحمّل ملفات اسم ${name.en} من هنا:\n${link}\n\nالرابط يعمل ${DAYS} يومًا. احتفظ بنسخة من الملفات على جهازك.\nرقم الطلب: ${orderId}\n\nأي مشكلة في الملفات؟ ردّ على هذه الرسالة.\nديوانك\ndewank.com`,
  } : {
    subject: `Your files: ${name.en} in Arabic calligraphy`,
    text: `Thank you for buying from Dewank.\n\nDownload ${name.en} in Arabic calligraphy here:\n${link}\n\nThe link works for ${DAYS} days, so please save a copy of the files.\nOrder number: ${orderId}\n\nA problem with a file? Reply to this email.\nDewank\ndewank.com`,
  };
}

/** Sends the link with the site's own mailbox. Returns false instead of failing: the buyer already has the link on screen. */
export async function sendGiftEmail(to, message, env = process.env) {
  const { SMTP_USER, SMTP_PASSWORD } = env;
  const port = Number(env.SMTP_PORT || 465);
  if (!SMTP_USER || !SMTP_PASSWORD || ![465, 587].includes(port) || !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(to ?? "")) return false;
  try {
    const { default: nodemailer } = await import("nodemailer");
    const transport = nodemailer.createTransport({
      host: env.SMTP_HOST || "smtp.hostinger.com", port, secure: port === 465, requireTLS: port === 587, auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 10000, tls: { rejectUnauthorized: true, minVersion: "TLSv1.2" },
    });
    const info = await transport.sendMail({ from: `Dewank <${SMTP_USER}>`, to, ...message });
    return Boolean(info.accepted?.length);
  } catch { return false; }
}

// One email per order while the server runs, whichever comes first: the buyer's return or the provider's notice.
// Kept on globalThis because each route can load its own copy of this file.
const sent = (globalThis.dewankGiftEmails ??= new Map());

/** Everything a buyer gets for a paid order: the download link on screen, and the same link by email. Null when we do not sell what was paid for. */
export async function deliver(settings, paid, origin, locale, send = sendGiftEmail) {
  const name = getName(paid.slug, paid.spelling);
  if (!name || !isStyle(paid.style)) return null;
  const link = `/api/name-gift/download?t=${createDownloadToken(settings.signing, paid)}`;
  if (paid.first && paid.email && !sent.has(paid.orderId)) {
    sent.set(paid.orderId, send(paid.email, giftEmail({ name, link: origin + link, orderId: paid.orderId, locale })));
    if (sent.size > 1000) sent.delete(sent.keys().next().value);
  }
  const emailed = (await sent.get(paid.orderId)) ?? false;
  if (!emailed) sent.delete(paid.orderId);
  return { name: name.slug, spelling: name.en, arabic: name.ar, style: paid.style, link, order: paid.orderId, emailed, first: paid.first };
}
