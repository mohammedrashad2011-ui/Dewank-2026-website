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
