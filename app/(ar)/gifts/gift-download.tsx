"use client";

import type { ReactNode } from "react";

type Props = { giftId: string; href: string; source: "site" | "drive"; location: "hero" | "closing"; className?: string; children: ReactNode };

// One dataLayer event per click: which gift, which copy of the file and where the button sits. No personal data.
export function GiftDownload({ giftId, href, source, location, className, children }: Props) {
  const track = () => {
    const win = window as Window & { dataLayer?: Record<string, unknown>[] };
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({ event: "gift_download", gift_id: giftId, file_source: source, cta_location: location, language: "ar" });
  };
  return <a className={className} href={href} onClick={track} {...(source === "drive" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
}
