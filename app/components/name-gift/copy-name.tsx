"use client";

import Link from "next/link";
import { useState } from "react";

/** Copies the Arabic spelling, so a visitor can paste it instead of retyping it. Once used, it offers the next step. */
export function CopyName({ arabic, href, offer }: { arabic: string; href: string; offer: string }) {
  const [done, setDone] = useState<"" | "Copied" | "Select the word and copy it">("");
  const [used, setUsed] = useState(false);
  return <>
    <button type="button" aria-live="polite" onClick={() => {
      setUsed(true);
      navigator.clipboard.writeText(arabic).then(() => { setDone("Copied"); window.setTimeout(() => setDone(""), 2500); }, () => setDone("Select the word and copy it"));
    }}>{done || "Copy the Arabic"}</button>
    {used ? <Link prefetch={false} href={href}>{offer} →</Link> : null}
  </>;
}
