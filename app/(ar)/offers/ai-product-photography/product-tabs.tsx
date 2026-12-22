"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";

/** A row of tabs with arrow-key support. Each tab controls the panel with the id `${prefix}-panel-${id}`. */
export function ProductTabs({ prefix, label, items, active, onSelect, className }: {
  prefix: string;
  label: string;
  items: { id: string; content: ReactNode }[];
  active: number;
  onSelect: (index: number) => void;
  className: string;
}) {
  const row = useRef<HTMLDivElement>(null);

  function select(index: number) {
    onSelect(index);
    const tab = row.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[index];
    if (!tab || !row.current) return;
    tab.focus({ preventScroll: true });
    // Keep the chosen tab in view inside its own row, without moving the page.
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shift = tab.getBoundingClientRect().left + tab.offsetWidth / 2 - row.current.getBoundingClientRect().left - row.current.offsetWidth / 2;
    row.current.scrollBy({ left: shift, behavior: reduce ? "auto" : "smooth" });
  }

  function onKeyDown(event: KeyboardEvent) {
    const rtl = row.current ? getComputedStyle(row.current).direction === "rtl" : false;
    const last = items.length - 1;
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[event.key];
    const next = step ? (active + step + items.length) % items.length : event.key === "Home" ? 0 : event.key === "End" ? last : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
  }

  return (
    <div ref={row} className={className} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          id={`${prefix}-tab-${item.id}`}
          aria-controls={`${prefix}-panel-${item.id}`}
          aria-selected={index === active}
          tabIndex={index === active ? 0 : -1}
          onClick={() => select(index)}
        >
          {item.content}
        </button>
      ))}
    </div>
  );
}
