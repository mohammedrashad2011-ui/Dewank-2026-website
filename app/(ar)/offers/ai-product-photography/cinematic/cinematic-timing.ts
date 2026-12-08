// Pure scroll mapping. No imports on purpose, so node's test runner can load this file directly.
type Timing = { activeFrames: number; activeShare: number; holdShare: number; zoomFrom: number; zoomTo: number };

/** Scroll progress (0..1) to a fractional zero-based frame index. A pure function of p: forward and backward are identical. */
export function progressToFrame(p: number, t: Timing, frameCount: number): number {
  const activeEnd = t.activeFrames - 1;
  const holdAt = 1 - t.holdShare;
  if (p <= t.activeShare) return (p / t.activeShare) * activeEnd;
  if (p >= holdAt) return frameCount - 1;
  return activeEnd + ((p - t.activeShare) / (holdAt - t.activeShare)) * (frameCount - 1 - activeEnd);
}

const smoothstep = (x: number) => x * x * (3 - 2 * x);

/** Push-in scale for scroll progress, smoothstep eased. */
export function progressToZoom(p: number, t: Timing): number {
  return t.zoomFrom + (t.zoomTo - t.zoomFrom) * smoothstep(p);
}

/** Load order: coarse strides first so a fast scroll still finds a nearby frame. Returns zero-based indices, each once. */
export function loadOrder(frameCount: number, strides: number[] = [8, 4, 2, 1]): number[] {
  const seen = new Set<number>();
  const out: number[] = [];
  for (const s of strides) {
    for (let i = 0; i < frameCount; i += s) {
      if (!seen.has(i)) { seen.add(i); out.push(i); }
    }
  }
  return out;
}

/** Scroll progress at which the copy beat changes: 0-18% first, 18-60% second, 60-100% third. */
export const CAPTION_BREAKS: readonly [number, number] = [0.18, 0.6];

/** Which of the three captions owns scroll progress p (0, 1 or 2). A pure function of p. */
export function captionIndexForProgress(p: number, breaks: readonly [number, number] = CAPTION_BREAKS): number {
  if (p < breaks[0]) return 0;
  if (p < breaks[1]) return 1;
  return 2;
}

/** Cross-fade opacity (0..1) of caption `index` at progress p. The fades overlap across each break, centred on it. */
export function captionOpacity(p: number, index: number, fade = 0.06, breaks: readonly [number, number] = CAPTION_BREAKS): number {
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  const fadeIn = index === 0 ? 1 : clamp((p - (breaks[index - 1] - fade / 2)) / fade);
  const fadeOut = index === 2 ? 1 : clamp((breaks[index] + fade / 2 - p) / fade);
  return Math.min(fadeIn, fadeOut);
}

/** Warm glow strength (0..1) over the final share of progress (default: the last 20%). */
export function warmGlow(p: number, from = 0.8): number {
  return Math.min(1, Math.max(0, (p - from) / (1 - from)));
}
