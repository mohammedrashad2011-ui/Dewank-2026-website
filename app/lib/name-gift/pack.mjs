// Builds the files a buyer receives for one name in one favourite style.
import glyphs from "./glyphs.json" with { type: "json" };
import outlines from "./outlines.json" with { type: "json" };
import { getName, letterNotes, hasPlainMeaning, spell, styles } from "./catalog.mjs";
import { artLayout, fit, themes } from "./layout.mjs";
import { circle, parsePath, rect, toPdf, toPng, toSvg, toZip, transform } from "./draw.mjs";

const ink = "#171514", paper = "#fcf8f2";
const outline = (slug, style) => outlines[slug]?.[style];

/** The name scaled to fit inside a box, centred on it. */
function placeName(shape, area) {
  const place = fit(shape.b, area), ops = parsePath(shape.d), { k, x, y } = place;
  return { ...place, ops: area.mirror ? transform(ops, -k, k, place.left * 2 + place.w - x, y) : transform(ops, k, k, x, y) };
}

const advance = (ch, weight) => (glyphs[weight][ch] ?? glyphs[weight]["?"])[0];
export const textWidth = (text, size, weight = "latin") => [...text].reduce((sum, ch) => sum + advance(ch, weight), 0) * size / 1000;

function text(value, x, y, size, { weight = "latin", align = "left" } = {}) {
  const k = size / 1000;
  let cursor = align === "left" ? x : x - textWidth(value, size, weight) / (align === "center" ? 2 : 1);
  const ops = [];
  for (const ch of value) {
    const [width, d] = glyphs[weight][ch] ?? glyphs[weight]["?"];
    if (d) ops.push(...transform(parsePath(d), k, k, cursor, y));
    cursor += width * k;
  }
  return ops;
}

function wrap(value, width, size, weight = "latin") {
  const lines = [];
  let line = "";
  for (const word of value.split(" ")) {
    const next = line ? line + " " + word : word;
    if (line && textWidth(next, size, weight) > width) { lines.push(line); line = word; } else line = next;
  }
  return [...lines, line];
}

/** Name over a disc, with the name in Latin letters underneath. Used for the poster and the wallpaper. */
function art(name, shape, themeKey, w, h, { centre, latin = true } = {}) {
  const theme = themes[themeKey], { disc, name: at, label } = artLayout(shape.b, w, h, centre);
  const items = [{ ops: circle(disc.cx, disc.cy, disc.r), fill: theme.disc }, { ops: transform(parsePath(shape.d), at.k, at.k, at.x, at.y), fill: theme.name }];
  if (latin) items.push({ ops: text(name.en, label.x, label.y, label.size, { weight: "bold", align: "center" }), fill: theme.text });
  return { w, h, background: theme.background, items };
}

export const posterScene = (slug, style, theme, w, h, spelling) => art(getName(slug, spelling), outline(slug, style), theme, w, h);
export const wallpaperScene = (slug, style, theme) => art(getName(slug), outline(slug, style), theme, 1290, 2796, { centre: 0.56, latin: false });

function styleScene(shape, fill) {
  const [x, y, w, h] = shape.b;
  const pad = Math.round(w * 0.03);
  return { w: w + pad * 2, h: h + pad * 2, items: [{ ops: transform(parsePath(shape.d), 1, 1, pad - x, pad - y), fill }] };
}

/** Real-size sheet for a tattoo artist. 210 x 279 mm prints on both A4 and US Letter at 100%. */
function tattooScenes(name, shape) {
  const W = 210, H = 279, left = 18;
  const ratio = shape.b[3] / shape.b[2];
  const page = mirror => {
    const items = [];
    const put = (value, y, size, options) => items.push({ ops: text(value, left, y, size, options), fill: ink });
    put(mirror ? "Mirrored, for stencil transfer" : `${name.en} in Arabic, real sizes`, 24, 7, { weight: "bold" });
    const intro = mirror
      ? ["These are flipped on purpose. Use them only to make a stencil.", "The finished tattoo must match page 1."]
      : ["Print at 100% and check one bar with a ruler.", "Arabic reads from right to left. The letters join, so do not space them apart."];
    intro.forEach((line, i) => put(line, 33 + i * 6, 4));
    let y = 52;
    for (const size of [30, 45, 60, 80, 110, 140]) {
      const height = size * ratio;
      if (y + height + 16 > H - 14) continue;
      const placed = placeName(shape, { x: left, y, w: size, h: height, mirror });
      items.push({ ops: placed.ops, fill: ink });
      const bar = y + height + 4;
      items.push({ ops: rect(left, bar, size, 0.35), fill: ink }, { ops: rect(left, bar - 1.2, 0.35, 2.75), fill: ink }, { ops: rect(left + size - 0.35, bar - 1.2, 0.35, 2.75), fill: ink });
      items.push({ ops: text(`${size / 10} cm, ${(size / 25.4).toFixed(1)} in`, left + size + 4, bar + 1.2, 3.6), fill: ink });
      y = bar + 12;
    }
    return { w: W, h: H, background: "#ffffff", items };
  };
  return [page(false), page(true)];
}

/** A5 card: how to say the name, letter by letter, and what it means. */
export function cardScene(slug, style, spelling) {
  const name = getName(slug, spelling), shape = outline(slug, style);
  const W = 148, H = 210, x = 14, width = W - x * 2;
  const items = [{ ops: rect(0, 0, W, 78), fill: ink }, { ops: circle(W / 2 + 8, 37, 25), fill: themes.night.disc }];
  items.push({ ops: placeName(shape, { x: 26, y: 14, w: W - 52, h: 48 }).ops, fill: "#fff6ea" });
  const put = (value, y, size, options = {}) => items.push({ ops: text(value, options.align === "right" ? W - x : x, y, size, options), fill: options.fill ?? ink });
  put(name.en, 94, 9, { weight: "bold" });
  put(`Say it: ${name.say}`, 94, 4.4, { align: "right" });
  let y = 106;
  put("Read from the right", y, 3.8, { weight: "bold" });
  const parts = spell(name.ar), cell = width / Math.max(parts.length, 5);
  y += 5;
  parts.forEach((part, i) => {
    const right = W - x - i * cell, centre = right - cell / 2;
    const letter = glyphs.arabic[part.letter], k = 10.5 / 1000;
    items.push({ ops: transform(parsePath(letter.d), k, k, centre - (letter.b[0] + letter.b[2] / 2) * k, y + 11), fill: "#c43d12" });
    const label = part.name.split(/ with |, /)[0];
    items.push({ ops: text(label, centre, y + 21, Math.min(3.1, 3.1 * (cell - 1.5) / textWidth(label, 3.1)), { align: "center" }), fill: ink });
  });
  y += 32;
  const paragraph = (title, value) => {
    const lines = wrap(value, width, 4);
    if (y + 5.6 + lines.length * 5.6 > H - 10) return;
    put(title, y, 3.8, { weight: "bold" });
    lines.forEach((line, i) => put(line, y + 5.8 + i * 5.6, 4));
    y += 5.8 + lines.length * 5.6 + 4.2;
  };
  paragraph(hasPlainMeaning(name) ? "Meaning" : "Origin", `${name.meaning}. ${name.origin}.`);
  if (name.classic && name.classicSay) paragraph("Another form", `Arabic also has an older, traditional form of this name, pronounced ${name.classicSay}. Your files use the form that sounds like ${name.en}.`);
  // Notes that quote Arabic words stay on the page: this card is set in Latin letters only.
  if (name.note && !/[\u0600-\u06ff]/.test(name.note)) paragraph("Good to know", name.note);
  const missing = letterNotes(name);
  if (missing.length) paragraph("Letters", missing.map(l => l === "v" ? "Arabic has no V, so it is written with the letter faa, an F." : "Arabic has no P, so it is written with the letter baa, a B.").join(" "));
  // Short cards close with the name in all six styles.
  if (y < H - 50) styles.forEach(({ key }, i) => {
    const w = width / 3, left = x + (i % 3) * w, top = H - 44 + Math.floor(i / 3) * 18;
    items.push({ ops: placeName(outline(slug, key), { x: left + 4, y: top, w: w - 8, h: 13 }).ops, fill: ink });
  });
  return { w: W, h: H, background: paper, items };
}

const readme = (name, style) => `${name.en} in Arabic calligraphy
Made by Dewank, dewank.com

WHAT IS INSIDE
1-styles      The name in 6 styles. PNG files have a transparent background. SVG files can be enlarged to any size.
2-posters     Your favourite style (${style.en}) as print files, in 3 colours. The "8x10" files also print at 16x20 inches. The "A4" files also print at A3 and A2.
3-wallpapers  Phone wallpapers in 3 colours.
4-tattoo      Real sizes for your artist, plus a mirrored page for the stencil.
5-name-card   How to say the name, letter by letter, and what it means.

BEFORE A TATTOO OR AN ENGRAVING
Show the artist the files, not a retyped version. Many programs break Arabic letters apart or print them backwards.
Compare the stencil with page 1 of the tattoo sheet. Arabic starts on the right.

HOW YOU MAY USE THESE FILES
Print them, wear them and give them as gifts, as often as you like, for yourself and the person named.
Please do not resell or share the files themselves.

PROBLEM WITH A FILE?
Write to hello@dewank.com with your PayPal order number. If the mistake is ours we fix it free or refund you.
`;

const breathe = () => new Promise(resolve => setImmediate(resolve));

/** The full download as a ZIP. Pauses between files, so other visitors are served while it works (about two seconds). */
export async function buildPack(slug, styleKey, spelling) {
  const name = getName(slug, spelling), style = styles.find(s => s.key === styleKey);
  if (!name || !style) throw new Error("Unknown name or style");
  const favourite = outline(slug, styleKey);
  const files = [["START-HERE.txt", readme(name, style)]];
  for (const { key } of styles) {
    await breathe();
    const scene = styleScene(outline(slug, key), ink);
    files.push([`1-styles/${slug}-${key}.png`, toPng(scene, scene.w >= scene.h ? 2400 : Math.round(2400 * scene.w / scene.h))], [`1-styles/${slug}-${key}.svg`, toSvg(scene)]);
  }
  const white = styleScene(favourite, "#ffffff");
  files.push([`1-styles/${slug}-${styleKey}-white.png`, toPng(white, white.w >= white.h ? 2400 : Math.round(2400 * white.w / white.h))]);
  for (const theme of Object.keys(themes)) {
    await breathe();
    files.push([`2-posters/${slug}-${theme}-8x10.pdf`, toPdf([posterScene(slug, styleKey, theme, 203.2, 254, spelling)], `${name.en} in Arabic`)]);
    files.push([`2-posters/${slug}-${theme}-A4.pdf`, toPdf([posterScene(slug, styleKey, theme, 210, 297, spelling)], `${name.en} in Arabic`)]);
    files.push([`3-wallpapers/${slug}-${theme}.png`, toPng(wallpaperScene(slug, styleKey, theme), 1290)]);
  }
  await breathe();
  files.push(["4-tattoo/tattoo-sheet.pdf", toPdf(tattooScenes(name, favourite), `${name.en} tattoo sheet`)]);
  const card = cardScene(slug, styleKey, spelling);
  files.push(["5-name-card/name-card.pdf", toPdf([card], `${name.en} name card`)], ["5-name-card/name-card.png", toPng(card, 1240)]);
  return toZip(files);
}
