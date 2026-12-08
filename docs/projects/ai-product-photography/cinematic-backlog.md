# Cinematic sequence: backlog and integration notes

Current version: **v2** (190 frames, scroll-scrubbed canvas on the AI product photography offer page, Arabic and English).

## Future enhancement ideas (from the owner)

- Roasted coffee beans emerging naturally during the transformation.
- Elegant orbital or sweeping movement around the pouch.
- Realistic roasting textures and warm highlights.
- Foreground and background depth.
- Subtle motion blur.
- Better product integration with directional lighting and shadows.
- Continuous cinematic action instead of static holds.
- Native portrait motion for mobile (instead of a 4:5 crop of the landscape clip).

## How to swap a version

1. Render the new frames and copy them to `public/offers/ai-product-photography/cinematic-<version>/desktop/fNNN.webp` and `.../mobile/fNNN.webp` (zero-padded to three digits, starting at `f001`).
2. In `app/(ar)/offers/ai-product-photography/cinematic/cinematic.config.ts` change `version`, `assetBase`, `frameCount`, `timing` (activeFrames, activeShare, holdShare), `anchor` (pouch centre as a fraction of the frame) and the `lighting` values if the art direction changed.
3. Do not edit `CinematicSequence.tsx`, `cinematic-timing.ts` or either page. Update the expectations in `tests/cinematic-timing.test.mjs` if the timing numbers change, and run `node --experimental-strip-types --test tests/cinematic-timing.test.mjs`.
4. Check the byte budget per viewport (about 8 MB desktop, about 5 MB mobile; poster under 150 KB). Reduce only WebP quality (70 to 78), never frame count or crop.
5. Delete the old asset folder once the new version is approved.

The test hook `window.__lite` (frames, progress, current, frameAt, zoomAt) is kept from the approved reference for automated checks.

## Known limitations of V2

- The pouch is composited over a plate, so it reads as a 2D layer rather than a physical object in the scene.
- The second half of the clip is an empty dark floor.
- On mobile the 4:5 frame does not fill the viewport; the remaining space is filled with a dimmed, blurred copy of the frame.
- Mobile frames are a second WebP encode (quality 74) of the already compressed source frames, to fit the mobile budget.
- 190 decoded frames can be heavy on low-memory phones; the browser may drop and re-decode frames while scrubbing.
