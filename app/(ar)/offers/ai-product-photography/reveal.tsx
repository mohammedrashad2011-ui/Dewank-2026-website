"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fades a block in once it enters the viewport. The hidden state is applied to the DOM only after
 * hydration, so server-rendered content is always visible and nothing is hidden without JavaScript.
 * Reduced motion and browsers without IntersectionObserver keep the block visible.
 */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-pending");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.replace("is-pending", "is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`aipp-reveal ${className}`.trim()}>
      {children}
    </div>
  );
}
