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
    const connection = (navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
    if (connection?.saveData || !("IntersectionObserver" in window)) return;
    let visible = false;
    let ready = false;
    let timer = 0;
    const sync = () => {
      if (!ready || !visible || document.hidden || !wantsMotion.matches) {
        video.pause();
        return;
      }
      if (!video.querySelector("source")) {
        for (const source of sources) {
          const element = document.createElement("source");
          element.src = source.src;
          element.type = source.type;
          video.appendChild(element);
        }
        video.load();
      }
      void video.play().catch(() => undefined);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    const onLoad = () => { timer = window.setTimeout(() => {ready=true; sync()}, 1200); };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    document.addEventListener("visibilitychange", sync);
    wantsMotion.addEventListener("change", sync);
    return () => {
      ready = false;
      observer.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      document.removeEventListener("visibilitychange", sync);
      wantsMotion.removeEventListener("change", sync);
      video.pause();
      video.replaceChildren();
      video.load();
    };
  }, [sources]);

  return (
    <video ref={ref} className="aipp-cine-video" muted loop playsInline preload="none" poster={poster} aria-hidden="true" />
  );
}
