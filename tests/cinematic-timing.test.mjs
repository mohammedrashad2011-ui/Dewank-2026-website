import test from "node:test";
import assert from "node:assert/strict";
import { progressToFrame, progressToZoom, loadOrder, captionIndexForProgress, captionOpacity, warmGlow } from "../app/(ar)/offers/ai-product-photography/cinematic/cinematic-timing.ts";
import { cinematicConfig, frameUrl } from "../app/(ar)/offers/ai-product-photography/cinematic/cinematic.config.ts";

const t = cinematicConfig.timing;
const N = cinematicConfig.frameCount.desktop;
const f = (p) => progressToFrame(p, t, N);

test("frame map anchors: 70% of scroll reaches frame 108, last 2% holds frame 190", () => {
  assert.equal(f(0), 0);
  assert.equal(f(0.7), 107);
  assert.equal(Math.round(f(0.98)), 189);
  assert.equal(f(0.98), 189);
  assert.equal(f(0.99), 189);
  assert.equal(f(1), 189);
});

test("frame map is monotonic and pure (same input, same output)", () => {
  let prev = -1;
  for (let i = 0; i <= 1000; i++) {
    const v = f(i / 1000);
    assert.ok(v >= prev);
    assert.equal(v, f(i / 1000));
    prev = v;
  }
});

test("push-in scales 1.00 to 1.08 with smoothstep easing", () => {
  assert.equal(progressToZoom(0, t), 1);
  assert.ok(Math.abs(progressToZoom(1, t) - 1.08) < 1e-12);
  assert.ok(Math.abs(progressToZoom(0.5, t) - 1.04) < 1e-12);
});

test("load order covers every frame once and starts at frame 1", () => {
  const o = loadOrder(N);
  assert.equal(o.length, N);
  assert.equal(new Set(o).size, N);
  assert.equal(o[0], 0);
});

test("frame urls come from config", () => {
  assert.equal(frameUrl(cinematicConfig, "mobile", 7), "/offers/ai-product-photography/cinematic-v2/mobile/f007.webp");
});

test("caption beats: 0-35% first, 35-70% second, 70-100% third", () => {
  assert.equal(captionIndexForProgress(0), 0);
  assert.equal(captionIndexForProgress(0.2), 0);
  assert.equal(captionIndexForProgress(0.3499), 0);
  assert.equal(captionIndexForProgress(0.35), 1);
  assert.equal(captionIndexForProgress(0.5), 1);
  assert.equal(captionIndexForProgress(0.6999), 1);
  assert.equal(captionIndexForProgress(0.7), 2);
  assert.equal(captionIndexForProgress(0.85), 2);
  assert.equal(captionIndexForProgress(1), 2);
});

test("caption cross-fade: one caption fully visible away from the breaks, an even swap at a break", () => {
  for (const [p, i] of [[0, 0], [0.2, 0], [0.5, 1], [0.85, 2], [1, 2]]) {
    for (let k = 0; k < 3; k++) assert.equal(captionOpacity(p, k), k === i ? 1 : 0);
  }
  assert.ok(Math.abs(captionOpacity(0.35, 0) - 0.5) < 1e-12);
  assert.ok(Math.abs(captionOpacity(0.35, 1) - 0.5) < 1e-12);
  assert.ok(Math.abs(captionOpacity(0.7, 1) - 0.5) < 1e-12);
  assert.ok(Math.abs(captionOpacity(0.7, 2) - 0.5) < 1e-12);
});

test("warm glow is zero until 70% and reaches 1 at the end", () => {
  assert.equal(warmGlow(0), 0);
  assert.equal(warmGlow(0.7), 0);
  assert.ok(Math.abs(warmGlow(0.85) - 0.5) < 1e-12);
  assert.equal(warmGlow(1), 1);
});
