"use client";

import { useEffect, useRef } from "react";

// Drives the hero letters (pointer depth) and the pinned story (scroll progress). It only writes CSS custom properties, so
// layout never changes, native scrolling is untouched, and nothing runs while a scene is off screen.
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const part = (p: number, from: number, to: number) => clamp((p - from) / (to - from));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (from: number, to: number, t: number) => from + (to - from) * t;

// Share of the remaining distance to cover this frame. Based on time, so a slow phone keeps up with the finger as well as a fast one.
const follow = (elapsed: number, pace: number) => 1 - Math.exp(-Math.min(elapsed, 120) / pace);

const FRAMES = 16;
// Centre of the empty cup front in the packaging photo, as a share of its width and height, and the word width on the cup.
const CUP = { x: 0.4855, y: 0.612, ar: 0.165, en: 0.19 };

export function SceneMotion() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (calm.matches) return;
    const cleanups: Array<() => void> = [];
    // Data saver or a very small device: same story, flat letters, no letter pictures, no idle movement.
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const lite = Boolean(device.connection?.saveData) || (device.deviceMemory ?? 8) <= 2 || (device.hardwareConcurrency || 8) <= 2;

    // ---- Hero: letters answer the pointer according to their depth. Mouse only, touch keeps the idle float.
    const hero = document.querySelector<HTMLElement>("[data-hero-letters]");
    if (hero) {
      if (lite) hero.dataset.lite = "1";
      const seen = new IntersectionObserver(([entry]) => { hero.dataset.awake = entry.isIntersecting ? "1" : "0"; });
      seen.observe(hero);
      cleanups.push(() => seen.disconnect());
      if (!lite && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const area = hero.closest("section") ?? hero;
        let frame = 0, last = 0, tx = 0, ty = 0, x = 0, y = 0;
        const tick = (now: number) => {
          const k = follow(last ? now - last : 16, 175); last = now;
          x += (tx - x) * k; y += (ty - y) * k;
          hero.style.setProperty("--mx", x.toFixed(4)); hero.style.setProperty("--my", y.toFixed(4));
          frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(tick) : 0;
          if (!frame) last = 0;
        };
        const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
        const move = (event: PointerEvent) => {
          const box = area.getBoundingClientRect();
          tx = ((event.clientX - box.left) / box.width - 0.5) * 2; ty = ((event.clientY - box.top) / box.height - 0.5) * 2;
          wake();
        };
        const leave = () => { tx = 0; ty = 0; wake(); };
        area.addEventListener("pointermove", move as EventListener, { passive: true });
        area.addEventListener("pointerleave", leave);
        cleanups.push(() => { cancelAnimationFrame(frame); area.removeEventListener("pointermove", move as EventListener); area.removeEventListener("pointerleave", leave); });
      }
    }

    // ---- Story
    const story = marker.current?.closest<HTMLElement>("[data-story]");
    const canvas = story?.querySelector<HTMLElement>(".l2l-canvas");
    const word = story?.querySelector<HTMLElement>(".l2l-word");
    if (story && canvas && word) {
      if (lite) story.dataset.lite = "1";
      const locale = document.documentElement.lang === "ar" ? "ar" : "en";
      const wordWidth = Number(getComputedStyle(story).getPropertyValue("--word-w"));
      const letters = [...story.querySelectorAll<HTMLElement>(".l2l-letter")];
      const links = [...story.querySelectorAll<HTMLElement>("[data-to]")];
      let top = 0, travel = 1, width = 1, height = 1, em = 1, awake = false, frame = 0, last = 0, shown = -1, target = 0, stage = 0;
      const set = (node: HTMLElement, name: string, value: number, digits = 4) => node.style.setProperty(name, value.toFixed(digits));

      const paint = (p: number) => {
        letters.forEach((letter, i) => {
          const a = ease(part(p, 0.07 + i * 0.025, 0.3 + i * 0.025));
          const at = Math.round(a * (FRAMES - 1));
          set(letter, "--a", a);
          letter.style.setProperty("--fx", String((at % 4) / 3)); letter.style.setProperty("--fy", String(Math.floor(at / 4) / 3));
        });
        const toBoard = ease(part(p, 0.47, 0.6)), toCup = ease(part(p, 0.77, 0.9));
        const side = Math.max(width, height);
        const cupX = (CUP.x - 0.5) * side, cupY = (CUP.y - 0.5) * side, cupScale = (CUP[locale] * side) / (wordWidth * em);
        const boardY = -height * 0.205, boardScale = locale === "ar" ? 0.5 : 0.58;
        set(word, "--px", mix(0, cupX, toCup), 1); set(word, "--py", mix(mix(0, boardY, toBoard), cupY, toCup), 1);
        set(word, "--k", mix(mix(1, boardScale, toBoard), cupScale, toCup));
        set(story, "--drift", ease(part(p, 0.05, 0.3))); set(story, "--named", part(p, 0.36, 0.42) * (1 - part(p, 0.46, 0.51)));
        set(story, "--flat", part(p, 0.47, 0.56)); set(story, "--dusk", ease(part(p, 0.46, 0.57)));
        set(story, "--board", part(p, 0.54, 0.68)); set(story, "--gone", part(p, 0.73, 0.8)); set(story, "--photo", ease(part(p, 0.74, 0.88)));
        set(story, "--land", part(p, 0.88, 0.94)); set(story, "--p", p);
        const next = p < 0.24 ? 1 : p < 0.5 ? 2 : p < 0.77 ? 3 : 4;
        if (next !== stage) {
          stage = next; story.dataset.stage = String(next);
          links.forEach((link) => { if (link.dataset.to === String(next)) link.setAttribute("aria-current", "step"); else link.removeAttribute("aria-current"); });
        }
      };
      const read = () => { target = clamp((window.scrollY - top) / travel); };
      const tick = (now: number) => {
        const gap = target - shown;
        shown = Math.abs(gap) < 0.0006 ? target : shown + gap * follow(last ? now - last : 16, 90);
        last = now;
        paint(shown);
        frame = awake && shown !== target ? requestAnimationFrame(tick) : 0;
        if (!frame) last = 0;
      };
      const wake = () => { read(); if (awake && !frame) frame = requestAnimationFrame(tick); };
      const measure = () => {
        const box = story.getBoundingClientRect();
        top = box.top + window.scrollY; travel = Math.max(1, box.height - window.innerHeight);
        width = canvas.clientWidth; height = canvas.clientHeight; em = parseFloat(getComputedStyle(word).fontSize);
        read(); if (shown < 0 || !awake) shown = target;
        paint(shown);
      };
      // Pictures wait for the first sign of movement, or for a quiet moment after the page has loaded.
      let idle = 0;
      const signs = ["scroll", "pointerdown", "touchstart", "keydown"];
      const load = () => {
        signs.forEach((name) => window.removeEventListener(name, load)); window.removeEventListener("load", later); clearTimeout(idle);
        if (story.dataset.load) return;
        story.dataset.load = "1";
        letters.forEach((letter) => {
          const sheet = letter.querySelector<HTMLElement>(".l2l-solid")?.style.getPropertyValue("--sheet").match(/url\(["']?(.+?)["']?\)/)?.[1];
          const show = () => { letter.dataset.in = "1"; };
          if (lite || !sheet) return show();
          const image = new Image(); image.src = sheet; image.decode().then(show, show);
        });
      };
      const later = () => { idle = window.setTimeout(load, 3000); };
      signs.forEach((name) => window.addEventListener(name, load, { passive: true }));
      if (document.readyState === "complete") later(); else window.addEventListener("load", later);
      cleanups.push(() => { signs.forEach((name) => window.removeEventListener(name, load)); window.removeEventListener("load", later); clearTimeout(idle); });

      const near = new IntersectionObserver(([entry]) => {
        awake = entry.isIntersecting; story.dataset.awake = awake ? "1" : "0";
        if (awake) { load(); measure(); wake(); }
      }, { rootMargin: "15% 0px" });
      near.observe(story);
      const size = new ResizeObserver(measure);
      size.observe(canvas); size.observe(document.body);
      window.addEventListener("scroll", wake, { passive: true });
      window.addEventListener("pageshow", measure);
      cleanups.push(() => { cancelAnimationFrame(frame); near.disconnect(); size.disconnect(); window.removeEventListener("scroll", wake); window.removeEventListener("pageshow", measure); });
    }
    return () => cleanups.forEach((run) => run());
  }, []);

  return <span ref={marker} hidden />;
}
