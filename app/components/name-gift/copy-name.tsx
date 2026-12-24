"use client";

import { useState } from "react";

/** Copies the Arabic spelling, so a visitor can paste it instead of retyping it. */
export function CopyName({ arabic }: { arabic: string }) {
  const [done, setDone] = useState<"" | "Copied" | "Select the word and copy it">("");
  return <button type="button" aria-live="polite" onClick={() => {
    navigator.clipboard.writeText(arabic).then(() => { setDone("Copied"); window.setTimeout(() => setDone(""), 2500); }, () => setDone("Select the word and copy it"));
  }}>{done || "Copy the Arabic"}</button>;
}
