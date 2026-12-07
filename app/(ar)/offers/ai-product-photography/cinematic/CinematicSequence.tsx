"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cinematicConfig, frameUrl, type CinematicConfig, type CinematicVariant } from "./cinematic.config";
import { captionIndexForProgress, captionOpacity, loadOrder, progressToFrame, progressToZoom, warmGlow } from "./cinematic-timing";

type Props = {
  eyebrow?: string;
  headline: string;
  headlineId: string;
  /** Three captions shown in order by scroll progress (0-35%, 35-70%, 70-100%). */
  captions: [string, string, string];
  /** Small link shown with the last caption. */
  cta: { label: string; href: string };
  config?: CinematicConfig;
};

declare global {
  interface Window {
    /** Test hook from the approved V2 reference. */
    __lite?: {
      frames: () => number;
      progress: () => number;
      current: () => number;
      frameAt: (p: number) => number;
      zoomAt: (p: number) => number;
    };
  }
}

const LOAD_CONCURRENCY = 6;
/**
 * Decoded-frame cache. Drawing an HTMLImageElement makes the browser decode it inside drawImage on the main thread
 * whenever its decoded copy was evicted, which cost 20-75 ms per draw on a throttled phone, and createImageBitmap(img)
 * decodes on the main thread too. Frames are therefore fetched as compressed Blobs (about 25-40 KB each) and decoded
 * with createImageBitmap(blob), which decodes off the main thread, only near the current frame, into a small
 * least-recently-used cache of bitmaps.
 */
const BITMAP_CACHE_MAX = 24;
/** Frames decoded ahead of the scroll direction, and behind it. Never decode further than this from the current frame. */
const DECODE_AHEAD = 6;
const DECODE_BEHIND = 2;
/** Frames are requested after the poster has loaded and the visitor shows intent (or after this delay). */
const IDLE_START_MS = 6000;

/**
 * Scroll-scrubbed cinematic sequence. A sticky canvas draws one pre-rendered frame per scroll position.
 * The frame index and zoom are pure functions of scroll progress (cinematic-timing.ts), so scrubbing back
 * and forth is identical. Frames load only after the page has loaded and the visitor scrolls or interacts
 * (or after a short idle delay), only for the current viewport's set, and never under reduced motion
 * (the static final frame is shown instead, unpinned).
 * The canvas is decorative; the section heading and copy carry the meaning.
 */
export function CinematicSequence({ eyebrow, headline, headlineId, captions, cta, config = cinematicConfig }: Props) {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const captionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!track || !stage || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const mobileMql = window.matchMedia(`(max-width: ${config.mobileMaxWidth}px)`);
    const { timing, lighting } = config;

    let teardown = () => {};

    const start = () => {
      const variant: CinematicVariant = mobileMql.matches ? "mobile" : "desktop";
      const mobile = variant === "mobile";
      const N = config.frameCount[variant];
      const frames: (Blob | undefined)[] = new Array(N);
      const bitmaps = new Map<number, ImageBitmap>();
      const pending = new Set<number>();
      const canBitmap = typeof createImageBitmap === "function";
      let loaded = 0;
      let current = -1;
      let lastWant = -1;
      let lastDir = 1;
      let trackTotal = 0;
      let lastKey = "";
      let raf = 0;
      let dead = false;
      let loadingStarted = false;
      const anchor = config.anchor[variant];

      // Offscreen helper for the mobile ambient fill.
      const bg = document.createElement("canvas");
      bg.width = 36;
      bg.height = 45;
      const bgx = bg.getContext("2d");

      const size = () => {
        if (mobile) {
          const dpr = Math.min(window.devicePixelRatio || 1, config.mobileDprCap);
          canvas.width = Math.max(1, Math.round(stage.clientWidth * dpr));
          canvas.height = Math.max(1, Math.round(stage.clientHeight * dpr));
        } else {
          canvas.width = config.canvasSize.desktop.w;
          canvas.height = config.canvasSize.desktop.h;
        }
        trackTotal = track.offsetHeight - stage.offsetHeight;
      };

      const progress = () => {
        const rect = track.getBoundingClientRect();
        return trackTotal > 0 ? Math.min(1, Math.max(0, -rect.top / trackTotal)) : 0;
      };
      const frameAt = (p: number) => progressToFrame(p, timing, N);
      const zoomAt = (p: number) => progressToZoom(p, timing);

      /** Nearest decoded bitmap to frame i, or -1 while none is ready (the poster stays visible). */
      const nearest = (i: number): number => {
        if (bitmaps.has(i)) return i;
        for (let d = 1; d <= BITMAP_CACHE_MAX; d++) {
          if (i - d >= 0 && bitmaps.has(i - d)) return i - d;
          if (i + d < N && bitmaps.has(i + d)) return i + d;
        }
        return -1;
      };

      const evict = (keepNear: number) => {
        while (bitmaps.size > BITMAP_CACHE_MAX) {
          // Map keeps insertion order and touched entries are re-inserted, so the first key is the least recently used.
          let victim: number | undefined;
          for (const k of bitmaps.keys()) {
            if (Math.abs(k - keepNear) > DECODE_AHEAD) { victim = k; break; }
          }
          if (victim === undefined) victim = bitmaps.keys().next().value as number;
          bitmaps.get(victim)?.close();
          bitmaps.delete(victim);
        }
      };

      const ensureBitmap = (i: number, keepNear: number) => {
        if (!canBitmap || i < 0 || i >= N) return;
        const have = bitmaps.get(i);
        if (have) {
          bitmaps.delete(i);
          bitmaps.set(i, have); // touch
          return;
        }
        const blob = frames[i];
        if (!blob || pending.has(i)) return;
        pending.add(i);
        createImageBitmap(blob).then(
          (bm) => {
            pending.delete(i);
            if (dead) { bm.close(); return; }
            bitmaps.set(i, bm);
            evict(keepNear);
            schedule();
          },
          () => { pending.delete(i); },
        );
      };

      const prefetch = (want: number, dir: number) => {
        // The wanted frame first, then up to DECODE_AHEAD frames in the scroll direction and DECODE_BEHIND the other way.
        ensureBitmap(want, want);
        for (let d = 1; d <= DECODE_AHEAD; d++) ensureBitmap(want + dir * d, want);
        for (let d = 1; d <= DECODE_BEHIND; d++) ensureBitmap(want - dir * d, want);
      };

      const draw = (i: number, p: number) => {
        const img = bitmaps.get(i);
        if (!img) return;
        const iw = img.width;
        const ih = img.height;
        const s = zoomAt(p);
        const cw = canvas.width;
        const ch = canvas.height;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        if (!mobile) {
          ctx.fillStyle = "#000";
          ctx.fillRect(0, 0, cw, ch);
          const ax = anchor.x * cw;
          const ay = anchor.y * ch;
          ctx.setTransform(s, 0, 0, s, ax * (1 - s), ay * (1 - s));
          ctx.drawImage(img, 0, 0, cw, ch);
        } else if (bgx) {
          // The pouch must fit with margin; the rest of the viewport is a dimmed, blurred copy of the frame.
          const cover = Math.max(cw / iw, ch / ih);
          const fit = (cw * lighting.pouchViewportShare) / (iw * lighting.pouchFrameShare);
          const sc = Math.max(cw / iw, Math.min(cover, fit));
          const dw = iw * sc;
          const dh = ih * sc;
          const dx = (cw - dw) / 2;
          const dy = (ch - dh) / 2 + lighting.mobileBiasY * ch;
          const ax = dx + anchor.x * dw;
          const ay = dy + anchor.y * dh;
          const dim = `rgba(0,0,0,${lighting.fillDim})`;
          bgx.imageSmoothingEnabled = true;
          bgx.imageSmoothingQuality = "high";
          bgx.drawImage(img, 0, 0, bg.width, bg.height);
          // The dim is baked into the 36x45 thumbnail: scaling a constant factor commutes with the upscale, and it
          // saves a full-canvas fill per draw. The opaque fill (10% oversized, scale >= 1) also covers the canvas,
          // so no black base layer is needed.
          bgx.fillStyle = dim;
          bgx.fillRect(0, 0, bg.width, bg.height);
          ctx.imageSmoothingEnabled = true;
          if (dh >= ch - 1) {
            ctx.setTransform(s, 0, 0, s, ax * (1 - s), ay * (1 - s));
            ctx.drawImage(bg, -cw * 0.1, -ch * 0.1, cw * 1.2, ch * 1.2);
            ctx.drawImage(img, dx, dy, dw, dh);
          } else {
            // Feather the top and bottom edges of the sharp image into the fill. The mask is applied on the main
            // canvas (image, then a destination-in gradient) and the fill is layered underneath with destination-over.
            // An offscreen canvas for the masked image forced a ~12 ms flush per draw on a phone-class CPU.
            ctx.clearRect(0, 0, cw, ch);
            ctx.setTransform(s, 0, 0, s, ax * (1 - s), ay * (1 - s));
            ctx.drawImage(img, dx, dy, dw, dh);
            const g = ctx.createLinearGradient(0, dy, 0, dy + dh);
            g.addColorStop(0, "rgba(0,0,0,0)");
            g.addColorStop(lighting.featherEdge, "rgba(0,0,0,1)");
            g.addColorStop(1 - lighting.featherEdge, "rgba(0,0,0,1)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.globalCompositeOperation = "destination-in";
            ctx.fillStyle = g;
            ctx.fillRect(dx, dy, dw, dh);
            ctx.globalCompositeOperation = "destination-over";
            ctx.drawImage(bg, -cw * 0.1, -ch * 0.1, cw * 1.2, ch * 1.2);
            ctx.globalCompositeOperation = "source-over";
          }
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        current = i;
      };

      const syncCopy = (p: number) => {
        stage.style.setProperty("--cin-warm", warmGlow(p).toFixed(3));
        const box = captionsRef.current;
        if (!box) return;
        box.dataset.caption = String(captionIndexForProgress(p));
        for (let k = 0; k < box.children.length; k++) {
          const el = box.children[k] as HTMLElement;
          const o = captionOpacity(p, k);
          el.style.opacity = o.toFixed(3);
          el.style.visibility = o > 0 ? "visible" : "hidden";
        }
      };

      const tick = () => {
        raf = 0;
        if (dead) return;
        const p = progress();
        syncCopy(p);
        const want = Math.round(frameAt(p));
        if (lastWant >= 0 && want !== lastWant) lastDir = want < lastWant ? -1 : 1;
        lastWant = want;
        prefetch(want, lastDir);
        const idx = nearest(want);
        if (idx < 0) return;
        const key = `${idx}:${zoomAt(p).toFixed(4)}:${canvas.width}x${canvas.height}`;
        if (key !== lastKey) {
          draw(idx, p);
          lastKey = key;
        }
      };
      const schedule = () => {
        if (!raf && !dead) raf = requestAnimationFrame(tick);
      };

      const loadAll = () => {
        if (loadingStarted || !canBitmap) return;
        loadingStarted = true;
        const order = loadOrder(N);
        let next = 0;
        const pump = () => {
          while (!dead && next < order.length && inflight < LOAD_CONCURRENCY) {
            const i = order[next++];
            inflight++;
            fetch(frameUrl(config, variant, i + 1))
              .then((res) => (res.ok ? res.blob() : Promise.reject(new Error(String(res.status)))))
              .then((blob) => {
                inflight--;
                if (dead) return;
                frames[i] = blob;
                loaded++;
                schedule();
                pump();
              })
              .catch(() => {
                inflight--;
                pump();
              });
          }
        };
        let inflight = 0;
        pump();
      };

      size();
      syncCopy(progress());
      const onResize = () => {
        size();
        lastKey = "";
        schedule();
      };
      const onScroll = () => schedule();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);

      // Poster first: the frame set is requested only once the page has loaded, the section is near the viewport,
      // and the visitor has scrolled or interacted (or a short idle delay has passed).
      let near = false;
      let ready = false;
      let idleTimer = 0;
      const tryStart = () => {
        if (near && ready) loadAll();
      };
      const markReady = () => {
        if (ready) return;
        ready = true;
        window.removeEventListener("pointerdown", markReady);
        window.removeEventListener("keydown", markReady);
        window.removeEventListener("wheel", markReady);
        window.removeEventListener("touchstart", markReady);
        window.removeEventListener("scroll", markReady);
        tryStart();
      };
      const armIntent = () => {
        window.addEventListener("pointerdown", markReady, { passive: true });
        window.addEventListener("keydown", markReady);
        window.addEventListener("wheel", markReady, { passive: true });
        window.addEventListener("touchstart", markReady, { passive: true });
        window.addEventListener("scroll", markReady, { passive: true });
        idleTimer = window.setTimeout(markReady, IDLE_START_MS);
      };
      if (document.readyState === "complete") armIntent();
      else window.addEventListener("load", armIntent, { once: true });

      let io: IntersectionObserver | undefined;
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              near = true;
              io?.disconnect();
              tryStart();
            }
          },
          { rootMargin: "800px 0px" },
        );
        io.observe(track);
      } else {
        near = true;
        tryStart();
      }

      window.__lite = {
        frames: () => loaded,
        progress,
        current: () => current,
        frameAt,
        zoomAt,
      };

      teardown = () => {
        dead = true;
        if (raf) cancelAnimationFrame(raf);
        io?.disconnect();
        window.clearTimeout(idleTimer);
        window.removeEventListener("load", armIntent);
        for (const ev of ["pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const) window.removeEventListener(ev, markReady);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        delete window.__lite;
        // Drop the decoded frames and stop in-flight requests.
        for (let i = 0; i < N; i++) frames[i] = undefined;
        for (const bm of bitmaps.values()) bm.close();
        bitmaps.clear();
        pending.clear();
      };
    };

    start();
    // Switching between the phone and desktop breakpoint swaps the frame set.
    const onBreakpoint = () => {
      teardown();
      start();
    };
    mobileMql.addEventListener("change", onBreakpoint);
    return () => {
      mobileMql.removeEventListener("change", onBreakpoint);
      teardown();
    };
  }, [config]);

  const base = (v: CinematicVariant, n: number) => frameUrl(config, v, n);
  const mq = `(max-width: ${config.mobileMaxWidth}px)`;
  const trackStyle = { "--cin-len": config.scrollLengthSvh.desktop, "--cin-len-m": config.scrollLengthSvh.mobile } as CSSProperties;

  return (
    <section
      ref={trackRef}
      className="aipp-cin"
      aria-labelledby={headlineId}
      data-cinematic-version={config.version}
      style={trackStyle}
    >
      <div ref={stageRef} className="aipp-cin-stage">
        <picture className="aipp-cin-poster">
          <source media={`(prefers-reduced-motion: reduce) and ${mq}`} srcSet={base("mobile", config.reducedMotionFrame)} type="image/webp" />
          <source media="(prefers-reduced-motion: reduce)" srcSet={base("desktop", config.reducedMotionFrame)} type="image/webp" />
          <source media={mq} srcSet={base("mobile", config.posterFrame)} type="image/webp" />
          <img src={base("desktop", config.posterFrame)} width={960} height={540} alt="" loading="lazy" decoding="async" />
        </picture>
        <canvas ref={canvasRef} className="aipp-cin-canvas" aria-hidden="true" />
        <div className="aipp-cin-glow" aria-hidden="true" />
        <div className="aipp-cin-scrim" aria-hidden="true" />
        <div className="aipp-cin-copy">
          {eyebrow ? <p className="aipp-eyebrow">{eyebrow}</p> : null}
          <h2 id={headlineId}>{headline}</h2>
          <div ref={captionsRef} className="aipp-cin-captions" aria-live="off" data-caption="0">
            {captions.map((text, i) => (
              <div key={i} className="aipp-cin-caption" style={i === 0 ? undefined : { opacity: 0, visibility: "hidden" }}>
                <p className="aipp-cin-body">{text}</p>
                {i === 2 ? <a className="aipp-cin-link" href={cta.href}>{cta.label}</a> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
