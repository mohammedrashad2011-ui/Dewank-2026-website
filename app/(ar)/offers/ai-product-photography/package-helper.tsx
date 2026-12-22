"use client";

import type { MouseEvent } from "react";

/** Opens the page's existing "Help me choose" dialog (sales-tools.tsx) from beside the packages. */
export function PackageHelper({ locale }: { locale: "ar" | "en" }) {
  function open(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.closest("main")?.querySelector<HTMLButtonElement>("[data-shopping-tools] button[aria-haspopup=dialog]")?.click();
  }
  return (
    <p className="aipp-helper">
      <span>{locale === "ar" ? "لست متأكدًا من الباقة؟" : "Not sure which package fits?"}</span>
      <button type="button" aria-haspopup="dialog" onClick={open}>{locale === "ar" ? "ساعدني أختار" : "Help me choose"}</button>
    </p>
  );
}
