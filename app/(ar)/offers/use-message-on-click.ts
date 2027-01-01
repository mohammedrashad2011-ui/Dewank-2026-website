"use client";

import { useEffect } from "react";
import { whatsappUrl } from "@/app/lib/whatsapp";

// Adds what the visitor typed on the page to the WhatsApp message of any order button in the page. The link in the page
// keeps its plain message, and its address changes only after every other click listener has run, so the text reaches
// WhatsApp and not the analytics that record clicked links. Pass null while there is nothing to add. The function gets
// the plain message and returns it unchanged for links that it does not apply to.
export function useMessageOnClick(rewrite: ((message: string) => string) | null) {
  useEffect(() => {
    if (!rewrite) return;
    const change = rewrite;
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("main a[href^='https://wa.me/']") : null;
      const plain = link?.getAttribute("href");
      if (!link || !plain) return;
      const message = new URL(plain).searchParams.get("text") ?? "";
      const next = change(message);
      if (next === message) return;
      link.setAttribute("href", whatsappUrl(next));
      window.setTimeout(() => link.setAttribute("href", plain), 0);
    }
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [rewrite]);
}

// Puts a sentence just before the closing question of a message, e.g. "نشاطي: ", so the visitor still answers it.
export function beforeEnding(message: string, ending: string, sentence: string) {
  return message.endsWith(ending) ? `${message.slice(0, -ending.length)}${sentence} ${ending}` : message;
}
