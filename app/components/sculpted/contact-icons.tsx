import s from "./home.module.css";

const contacts = [
  ["mailto:hello@dewank.com", "البريد الإلكتروني", "Email", "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-1 2 9 6 9-6"],
  ["https://wa.me/97339066649", "واتساب", "WhatsApp", "M21.5 11.7a9.5 9.5 0 0 1-14.2 8.2L2 21.4l1.5-5.1A9.5 9.5 0 1 1 21.5 11.7ZM8.8 7.2c-.8-.4-1.8.7-1.8 2 0 3.2 4.5 7.6 7.8 7.6 1.2 0 2.3-.9 2.2-2l-2.7-1.4-1.2 1.3a9 9 0 0 1-3.8-3.8l1-1.3-1.1-2.4Z"],
  ["https://www.instagram.com/dewank_marketing", "إنستجرام", "Instagram", "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1-5h.01"],
  ["https://www.linkedin.com/company/dewank/", "لينكدإن", "LinkedIn", "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2.5 8v6m0-10h.01M11.5 17v-6m0 3a2.8 2.8 0 1 1 5.6 0v3"],
] as const;

export function ContactIcons({ ar }: { ar: boolean }) {
  return <div className={s.contacts}>
    {contacts.map(([href, arabic, english, path]) => (
      <a key={href} href={href} aria-label={ar ? arabic : english}
        target={href.startsWith("https") ? "_blank" : undefined} rel="noopener noreferrer">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>
        <span aria-hidden="true">{ar ? arabic : english}</span>
      </a>
    ))}
  </div>;
}