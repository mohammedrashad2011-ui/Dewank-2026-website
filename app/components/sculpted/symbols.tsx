// Lucide icons (see lucide-license.txt) and the existing Dewank WhatsApp mark.
const icons = {
  ArrowRight: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  ArrowLeft: <><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></>,
  ArrowUpRight: <><path d="M7 7h10v10" /><path d="M7 17 17 7" /></>,
  ArrowUpLeft: <><path d="M7 17V7h10" /><path d="M17 17 7 7" /></>,
  ArrowUp: <><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></>,
  Menu: <><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></>,
  Check: <><path d="M20 6 9 17l-5-5" /></>,
  Plus: <><path d="M5 12h14" /><path d="M12 5v14" /></>,
  Minus: <><path d="M5 12h14" /></>,
  X: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
  WhatsApp: <><path d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z"/><path d="M9 8.5c.4 2.8 2.1 4.6 5 5.4l1.2-1.2 2 .9c-.2 1.5-1.2 2.3-2.7 2.2-4.2-.4-7.5-3.8-7.8-8 0-1.3.7-2.2 2-2.5l1 2.1Z"/></>,
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="1.35em" height="1.35em" fill="none"
      stroke="currentColor" strokeWidth={name === "WhatsApp" ? 1.65 : 2} strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}
