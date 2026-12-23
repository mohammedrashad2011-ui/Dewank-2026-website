"use client";

import { useEffect, useRef, useState } from "react";

type Props = { clip: string; step: string; title: string; alt: string; locale: "ar" | "en" };

const labels = {
  ar: { play: "تشغيل فيديو", pause: "إيقاف فيديو" },
  en: { play: "Play the video:", pause: "Pause the video:" },
} as const;

/**
 * Silent looping sample on a package card. The poster is in the HTML; the video file is requested
 * only once the card is on screen after the page has loaded. Visitors who asked for reduced motion
 * or data saving keep the poster and can still press play.
 */
export default function VideoPackageClip({ clip, step, title, alt, locale }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  // null = automatic, otherwise the visitor's own choice, which always wins.
  const choice = useRef<"play" | "pause" | null>(null);
  const sync = useRef<() => void>(() => undefined);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const base = `/videos/packages/${clip}-${locale}`;

  useEffect(() => {
    const box = frame.current;
    const video = media.current;
    if (!box || !video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let visible = false;
    let ready = document.readyState === "complete";

    const run = () => {
      const automatic = !reduced.matches && !saveData && ready;
      const wanted = choice.current === "play" || (choice.current === null && automatic);
      if (!visible || document.hidden || !wanted) {
        video.pause();
        return;
      }
      if (!video.querySelector("source")) {
        for (const [extension, type] of [["webm", 'video/webm; codecs="av01.0.05M.08"'], ["mp4", "video/mp4"]]) {
          const source = document.createElement("source");
          source.src = `${base}.${extension}`;
          source.type = type;
          video.appendChild(source);
        }
        video.load();
      }
      // A browser that blocks autoplay leaves the poster and the play button in place.
      void video.play().catch(() => undefined);
    };
    sync.current = run;

    const onLoad = () => { ready = true; run(); };
    if (!ready) window.addEventListener("load", onLoad, { once: true });
    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }, { threshold: 0.35 });
      observer.observe(box);
    } else {
      visible = true;
      run();
    }
    document.addEventListener("visibilitychange", run);
    reduced.addEventListener("change", run);
    return () => {
      observer?.disconnect();
      window.removeEventListener("load", onLoad);
      document.removeEventListener("visibilitychange", run);
      reduced.removeEventListener("change", run);
      video.pause();
    };
  }, [base]);

  const toggle = () => {
    choice.current = playing ? "pause" : "play";
    sync.current();
  };

  return (
    <div className="vs-package-demo" ref={frame}>
      <img src={`${base}.webp`} width={720} height={960} alt={alt} loading="lazy" decoding="async" />
      <video
        ref={media}
        className={started ? "is-started" : undefined}
        width={720}
        height={960}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-hidden="true"
        onPlaying={() => { setPlaying(true); setStarted(true); }}
        onPause={() => setPlaying(false)}
      />
      <span className="vs-package-step" dir="ltr">{step}</span>
      <button type="button" className="vs-package-toggle" data-playing={playing} onClick={toggle} aria-label={`${playing ? labels[locale].pause : labels[locale].play} ${title}`}>
        <span aria-hidden="true" />
      </button>
    </div>
  );
}
