// Colours and positions of the artwork. The pages and the downloaded files use the same numbers,
// so what a visitor sees before paying is what arrives.
export const themes = {
  sand: { background: "#f3e9da", name: "#171514", disc: "#ef5a2a", text: "#171514" },
  night: { background: "#171514", name: "#fff6ea", disc: "#c43d12", text: "#d9cfc3" },
  clay: { background: "#dc4a1c", name: "#171514", disc: "#ffb48f", text: "#171514" },
};

/** Scale and shift that centre a drawing's box [x, y, w, h] inside an area. */
export function fit([bx, by, bw, bh], { x, y, w, h }) {
  const k = Math.min(w / bw, h / bh);
  return { k, left: x + (w - bw * k) / 2, top: y + (h - bh * k) / 2, x: x + (w - bw * k) / 2 - bx * k, y: y + (h - bh * k) / 2 - by * k, w: bw * k, h: bh * k };
}

/** Poster and wallpaper: the name over a disc, with the Latin name near the foot. */
export function artLayout(box, w, h, centre = 0.44) {
  const unit = Math.min(w, h * 0.78), cx = w / 2, cy = h * centre;
  return {
    disc: { cx: cx + unit * 0.1, cy: cy - unit * 0.04, r: unit * 0.31 },
    name: fit(box, { x: w * 0.12, y: cy - unit * 0.27, w: w * 0.76, h: unit * 0.54 }),
    label: { x: cx, y: h * 0.9, size: unit * 0.042 },
  };
}
