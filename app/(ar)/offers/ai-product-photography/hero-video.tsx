"use client";

import { useEffect, useRef } from "react";

type Source = { src: string; type: string };

/**
 * Hero motion layer. The video is fetched only on wide viewports without reduced motion,
 * so phones keep the still image and do not download the video.
 */
export function HeroVideo({ poster, sources }: { poster: string; sources: Source[] }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const wantsMotion = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    if (!wantsMotion.matches) return;
    // The poster is the LCP element; the motion layer starts only after the page has loaded.
    const begin = () => {
      for (const s of sources) {
        const el = document.createElement("source");
        el.src = s.src;
        el.type = s.type;
        video.appendChild(el);
      }
      video.load();
      void video.play().catch(() => undefined);
    };
    let timer = 0;
    const onLoad = () => { timer = window.setTimeout(begin, 1200); };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
    };
  }, [sources]);

  return (
    <video ref={ref} className="aipp-cine-video" muted loop playsInline preload="none" poster={poster} aria-hidden="true" />
  );
}
