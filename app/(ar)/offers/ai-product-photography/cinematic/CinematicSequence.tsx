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
/** Decoded-bitmap window around the current frame: frames outside it are released. */
const DECODE_WINDOW = 10;
const DECODE_CAP = 28;
/** Frames are requested after the poster has loaded and the visitor shows intent (or after this delay). */
const IDLE_START_MS = 6000;

/**
 * Scroll-scrubbed cinematic sequence. A sticky canvas draws one pre-rendered frame per scroll position.
 * The frame index and zoom are pure functions of scroll progress (cinematic-timing.ts), so scrubbing back
 * and forth is identical. Frames load only after the page has loaded and the visitor scrolls or interacts
 * (or after a short idle delay), only for the current viewport's set, and never under reduced motion
 * (the static final frame is shown instead, unpinned). A small window of frames around the current one is
 * kept as decoded bitmaps; the rest are released.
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
      const frames: (HTMLImageElement | undefined)[] = new Array(N);
      const bitmaps = new Map<number, ImageBitmap>();
      const pendingBitmaps = new Set<number>();
      let loaded = 0;
      let current = -1;
      let lastKey = "";
      let raf = 0;
      let dead = false;
      let loadingStarted = false;
      const anchor = config.anchor[variant];

      // Offscreen helpers for the mobile ambient fill and the feathered image.
      const bg = document.createElement("canvas");
      bg.width = 36;
      bg.height = 45;
      const bgx = bg.getContext("2d");
      const fg = document.createElement("canvas");
      const fgx = fg.getContext("2d");

      const size = () => {
        if (mobile) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.max(1, Math.round(stage.clientWidth * dpr));
          canvas.height = Math.max(1, Math.round(stage.clientHeight * dpr));
        } else {
          canvas.width = config.canvasSize.desktop.w;
          canvas.height = config.canvasSize.desktop.h;
        }
      };

      const progress = () => {
        const rect = track.getBoundingClientRect();
        const total = track.offsetHeight - stage.offsetHeight;
        return total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      };
      const frameAt = (p: number) => progressToFrame(p, timing, N);
      const zoomAt = (p: number) => progressToZoom(p, timing);

      const nearest = (i: number): number => {
        if (frames[i]) return i;
        for (let d = 1; d < N; d++) {
          if (i - d >= 0 && frames[i - d]) return i - d;
          if (i + d < N && frames[i + d]) return i + d;
        }
        return -1;
      };

      const draw = (i: number, p: number) => {
        const el = frames[i];
        if (!el) return;
        const img: ImageBitmap | HTMLImageElement = bitmaps.get(i) ?? el;
        const s = zoomAt(p);
        const cw = canvas.width;
        const ch = canvas.height;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, cw, ch);
        if (!mobile) {
          const ax = anchor.x * cw;
          const ay = anchor.y * ch;
          ctx.setTransform(s, 0, 0, s, ax * (1 - s), ay * (1 - s));
          ctx.drawImage(img, 0, 0, cw, ch);
        } else if (bgx && fgx) {
          // The pouch must fit with margin; the rest of the viewport is a dimmed, blurred copy of the frame.
          const iw = el.naturalWidth;
          const ih = el.naturalHeight;
          const cover = Math.max(cw / iw, ch / ih);
          const fit = (cw * lighting.pouchViewportShare) / (iw * lighting.pouchFrameShare);
          const sc = Math.max(cw / iw, Math.min(cover, fit));
          const dw = iw * sc;
          const dh = ih * sc;
          const dx = (cw - dw) / 2;
          const dy = (ch - dh) / 2 + lighting.mobileBiasY * ch;
          const ax = dx + anchor.x * dw;
          const ay = dy + anchor.y * dh;
          ctx.setTransform(s, 0, 0, s, ax * (1 - s), ay * (1 - s));
          bgx.imageSmoothingEnabled = true;
          bgx.imageSmoothingQuality = "high";
          bgx.drawImage(img, 0, 0, bg.width, bg.height);
          ctx.imageSmoothingEnabled = true;
          ctx.drawImage(bg, -cw * 0.1, -ch * 0.1, cw * 1.2, ch * 1.2);
          ctx.fillStyle = `rgba(0,0,0,${lighting.fillDim})`;
          ctx.fillRect(-cw * 0.1, -ch * 0.1, cw * 1.2, ch * 1.2);
          if (dh >= ch - 1) {
            ctx.drawImage(img, dx, dy, dw, dh);
          } else {
            // Feather the top and bottom edges of the sharp image into the fill.
            if (fg.width !== Math.ceil(dw) || fg.height !== Math.ceil(dh)) {
              fg.width = Math.ceil(dw);
              fg.height = Math.ceil(dh);
            }
            fgx.globalCompositeOperation = "source-over";
            fgx.clearRect(0, 0, fg.width, fg.height);
            fgx.drawImage(img, 0, 0, fg.width, fg.height);
            const g = fgx.createLinearGradient(0, 0, 0, fg.height);
            g.addColorStop(0, "rgba(0,0,0,0)");
            g.addColorStop(lighting.featherEdge, "rgba(0,0,0,1)");
            g.addColorStop(1 - lighting.featherEdge, "rgba(0,0,0,1)");
            g.addColorStop(1, "rgba(0,0,0,0)");
            fgx.globalCompositeOperation = "destination-in";
            fgx.fillStyle = g;
            fgx.fillRect(0, 0, fg.width, fg.height);
            ctx.drawImage(fg, dx, dy, dw, dh);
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

      // Keep decoded bitmaps only for a window around the wanted frame; the image elements stay as the fallback source.
      const warm = (center: number) => {
        if (typeof createImageBitmap !== "function") return;
        for (let k = Math.max(0, center - DECODE_WINDOW); k <= Math.min(N - 1, center + DECODE_WINDOW); k++) {
          const el = frames[k];
          if (!el || bitmaps.has(k) || pendingBitmaps.has(k)) continue;
          pendingBitmaps.add(k);
          createImageBitmap(el).then(
            (b) => {
              pendingBitmaps.delete(k);
              if (dead) { b.close(); return; }
              bitmaps.set(k, b);
            },
            () => { pendingBitmaps.delete(k); },
          );
        }
        if (bitmaps.size > DECODE_CAP) {
          for (const [k, b] of bitmaps) {
            if (Math.abs(k - center) > DECODE_WINDOW) { b.close(); bitmaps.delete(k); }
          }
        }
      };

      const tick = () => {
        raf = 0;
        if (dead) return;
        const p = progress();
        syncCopy(p);
        const want = Math.round(frameAt(p));
        warm(want);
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
        if (loadingStarted) return;
        loadingStarted = true;
        const order = loadOrder(N);
        let next = 0;
        const pump = () => {
          while (!dead && next < order.length && inflight < LOAD_CONCURRENCY) {
            const i = order[next++];
            const img = new Image();
            img.decoding = "async";
            inflight++;
            img.onload = () => {
              inflight--;
              frames[i] = img;
              loaded++;
              schedule();
              pump();
            };
            img.onerror = () => {
              inflight--;
              pump();
            };
            img.src = frameUrl(config, variant, i + 1);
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
        for (const b of bitmaps.values()) b.close();
        bitmaps.clear();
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
