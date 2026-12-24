// Small drawing kit for the Arabic name gift: vector scenes written as PDF, SVG or PNG, and a ZIP writer.
// Everything a buyer receives is made of filled paths, so no font, image library or extra package runs on the server.
import { crc32 as zlibCrc32, deflateRawSync, deflateSync } from "node:zlib";

/** "M0 0L10 0Q..Z" to [["M",0,0],["L",10,0],...] */
export function parsePath(d) {
  const ops = [];
  for (const [, letter, numbers] of d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)) ops.push([letter, ...(numbers.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number)]);
  return ops;
}

/** Scale, then move. A negative sx mirrors the shape. */
export function transform(ops, sx, sy, dx, dy) {
  return ops.map(([letter, ...n]) => [letter, ...n.map((value, i) => (i % 2 ? value * sy + dy : value * sx + dx))]);
}

export const rect = (x, y, w, h) => [["M", x, y], ["L", x + w, y], ["L", x + w, y + h], ["L", x, y + h], ["Z"]];

export function circle(cx, cy, r) {
  const k = r * 0.5522847;
  return [["M", cx + r, cy], ["C", cx + r, cy + k, cx + k, cy + r, cx, cy + r], ["C", cx - k, cy + r, cx - r, cy + k, cx - r, cy],
    ["C", cx - r, cy - k, cx - k, cy - r, cx, cy - r], ["C", cx + k, cy - r, cx + r, cy - k, cx + r, cy], ["Z"]];
}

const hex = color => [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
const fixed = value => String(Math.round(value * 100) / 100);

// A scene is { w, h, background?, items: [{ ops, fill }] }. Units are the caller's own; y points down.

export function toSvg({ w, h, background, items }) {
  const body = items.map(({ ops, fill }) => `<path fill="${fill}" d="${ops.map(([l, ...n]) => l + n.map(fixed).join(" ")).join("")}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fixed(w)} ${fixed(h)}">${background ? `<rect width="100%" height="100%" fill="${background}"/>` : ""}${body}</svg>\n`;
}

/** One PDF page per scene. Scene units are millimetres. */
export function toPdf(scenes, title) {
  const k = 72 / 25.4;
  const objects = [];
  const add = body => objects.push(Buffer.isBuffer(body) ? body : Buffer.from(body, "latin1"));
  const kids = scenes.map((_, i) => `${4 + i * 2} 0 R`).join(" ");
  add("<</Type/Catalog/Pages 2 0 R>>");
  add(`<</Type/Pages/Count ${scenes.length}/Kids[${kids}]>>`);
  add(`<</Title(${title.replace(/[^\x20-\x7e]|[()\\]/g, "")})/Producer(Dewank)>>`);
  scenes.forEach(({ w, h, background, items }, i) => {
    const all = background ? [{ ops: rect(0, 0, w, h), fill: background }, ...items] : items;
    const lines = [`${k.toFixed(5)} 0 0 ${(-k).toFixed(5)} 0 ${fixed(h * k)} cm`];
    for (const { ops, fill } of all) {
      lines.push(hex(fill).map(v => (v / 255).toFixed(4)).join(" ") + " rg");
      let x = 0, y = 0;
      for (const [letter, ...n] of ops) {
        if (letter === "Z") { lines.push("h"); continue; }
        if (letter === "Q") {
          const [a, b, c, d] = n;
          lines.push([x + (a - x) * 2 / 3, y + (b - y) * 2 / 3, c + (a - c) * 2 / 3, d + (b - d) * 2 / 3, c, d].map(fixed).join(" ") + " c");
        } else lines.push(n.map(fixed).join(" ") + { M: " m", L: " l", C: " c" }[letter]);
        [x, y] = n.slice(-2);
      }
      lines.push("f");
    }
    const stream = deflateSync(Buffer.from(lines.join("\n"), "latin1"));
    add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${fixed(w * k)} ${fixed(h * k)}]/Resources<<>>/Contents ${5 + i * 2} 0 R>>`);
    add(Buffer.concat([Buffer.from(`<</Length ${stream.length}/Filter/FlateDecode>>\nstream\n`, "latin1"), stream, Buffer.from("\nendstream", "latin1")]));
  });
  const parts = [Buffer.from("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n", "latin1")];
  const offsets = [];
  let size = parts[0].length;
  objects.forEach((body, i) => {
    offsets.push(size);
    const chunk = Buffer.concat([Buffer.from(`${i + 1} 0 obj\n`, "latin1"), body, Buffer.from("\nendobj\n", "latin1")]);
    parts.push(chunk);
    size += chunk.length;
  });
  parts.push(Buffer.from(`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map(o => String(o).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<</Size ${objects.length + 1}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${size}\n%%EOF\n`, "latin1"));
  return Buffer.concat(parts);
}

// ---- PNG ------------------------------------------------------------------------------------------

function flatten(ops, line) {
  let x = 0, y = 0, sx = 0, sy = 0;
  const to = (nx, ny) => { line(x, y, nx, ny); x = nx; y = ny; };
  for (const [letter, ...n] of ops) {
    if (letter === "M") { if (x !== sx || y !== sy) to(sx, sy); [x, y] = n; [sx, sy] = n; }
    else if (letter === "L") to(n[0], n[1]);
    else if (letter === "Z") { if (x !== sx || y !== sy) to(sx, sy); }
    else {
      const [x0, y0] = [x, y];
      const steps = Math.min(48, Math.max(4, Math.ceil(Math.sqrt(Math.hypot(n.at(-2) - x0, n.at(-1) - y0) + Math.hypot(n[0] - x0, n[1] - y0)))));
      for (let i = 1; i <= steps; i++) {
        const t = i / steps, u = 1 - t;
        if (letter === "Q") to(u * u * x0 + 2 * u * t * n[0] + t * t * n[2], u * u * y0 + 2 * u * t * n[1] + t * t * n[3]);
        else to(u ** 3 * x0 + 3 * u * u * t * n[0] + 3 * u * t * t * n[2] + t ** 3 * n[4], u ** 3 * y0 + 3 * u * u * t * n[1] + 3 * u * t * t * n[3] + t ** 3 * n[5]);
      }
    }
  }
  if (x !== sx || y !== sy) to(sx, sy);
}

// Signed-area coverage: each edge adds its exact area to the pixels it crosses, and a running sum along the row
// gives the coverage. Overlapping letter shapes add up past 1 and are capped, holes run the other way and subtract.
function coverage(ops, w, h) {
  const stride = w + 2;
  const acc = new Float32Array(stride * h);
  flatten(ops, (x0, y0, x1, y1) => {
    if (y0 === y1) return;
    const dir = y0 < y1 ? 1 : -1;
    if (dir < 0) [x0, y0, x1, y1] = [x1, y1, x0, y0];
    const slope = (x1 - x0) / (y1 - y0);
    if (y0 < 0) { x0 -= y0 * slope; y0 = 0; }
    let x = x0;
    for (let row = Math.floor(y0); row < Math.min(h, Math.ceil(y1)); row++) {
      const dy = Math.min(row + 1, y1) - Math.max(row, y0);
      const next = x + slope * dy;
      const area = dir * dy;
      const left = Math.min(w, Math.max(0, Math.min(x, next))), right = Math.min(w, Math.max(0, Math.max(x, next)));
      const base = row * stride, first = Math.floor(left), last = Math.ceil(right);
      if (last <= first + 1) {
        const middle = (left + right) / 2 - first;
        acc[base + first] += area * (1 - middle);
        acc[base + first + 1] += area * middle;
      } else {
        const s = 1 / (right - left), head = 1 - (left - first), tail = right - last + 1;
        const a0 = 0.5 * s * head * head, am = 0.5 * s * tail * tail;
        acc[base + first] += area * a0;
        if (last === first + 2) acc[base + first + 1] += area * (1 - a0 - am);
        else {
          const a1 = s * (1.5 - (left - first));
          acc[base + first + 1] += area * (a1 - a0);
          for (let i = first + 2; i < last - 1; i++) acc[base + i] += area * s;
          const a2 = a1 + (last - first - 3) * s;
          acc[base + last - 1] += area * (1 - a2 - am);
        }
        acc[base + last] += area * am;
      }
      x = next;
    }
  });
  return { acc, stride };
}

const crc = zlibCrc32 ?? (() => {
  const table = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  return data => { let c = 0xffffffff; for (const byte of data) c = table[(c ^ byte) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
})();

/** PNG at the given pixel width. Without a background the picture is transparent. */
export function toPng(scene, width) {
  const k = width / scene.w, w = Math.round(width), h = Math.round(scene.h * k);
  const channels = scene.background ? 3 : 4;
  const row = w * channels + 1;
  const raw = Buffer.alloc(row * h);
  if (scene.background) {
    const [r, g, b] = hex(scene.background);
    for (let y = 0; y < h; y++) for (let i = y * row + 1; i < (y + 1) * row; i += 3) { raw[i] = r; raw[i + 1] = g; raw[i + 2] = b; }
  }
  for (const { ops, fill } of scene.items) {
    const color = hex(fill);
    const { acc, stride } = coverage(transform(ops, k, k, 0, 0), w, h);
    for (let y = 0; y < h; y++) {
      let sum = 0;
      for (let x = 0; x < w; x++) {
        sum += acc[y * stride + x];
        const a = Math.min(1, Math.abs(sum));
        if (a < 0.002) continue;
        const i = y * row + 1 + x * channels;
        if (channels === 3) for (let c = 0; c < 3; c++) raw[i + c] = Math.round(raw[i + c] + (color[c] - raw[i + c]) * a);
        else {
          const under = raw[i + 3] / 255, out = a + under * (1 - a);
          for (let c = 0; c < 3; c++) raw[i + c] = Math.round((color[c] * a + raw[i + c] * under * (1 - a)) / out);
          raw[i + 3] = Math.round(out * 255);
        }
      }
    }
  }
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length, 0);
    body.copy(out, 4);
    out.writeUInt32BE(crc(body), body.length + 4);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = channels === 3 ? 2 : 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", deflateSync(raw, { level: 6 })), chunk("IEND", Buffer.alloc(0))]);
}

// ---- ZIP ------------------------------------------------------------------------------------------

/** files: [[name, Buffer|string]]. Names must be plain ASCII. */
export function toZip(files, date = new Date()) {
  const time = (date.getUTCHours() << 11) | (date.getUTCMinutes() << 5) | (date.getUTCSeconds() >> 1);
  const day = ((date.getUTCFullYear() - 1980) << 9) | ((date.getUTCMonth() + 1) << 5) | date.getUTCDate();
  const parts = [], central = [];
  let offset = 0;
  for (const [name, content] of files) {
    const data = Buffer.from(content), packed = deflateRawSync(data);
    const store = packed.length >= data.length, body = store ? data : packed;
    const file = Buffer.from(name, "latin1");
    const meta = Buffer.alloc(26);
    meta.writeUInt16LE(20, 0); meta.writeUInt16LE(0, 2); meta.writeUInt16LE(store ? 0 : 8, 4);
    meta.writeUInt16LE(time, 6); meta.writeUInt16LE(day, 8); meta.writeUInt32LE(crc(data), 10);
    meta.writeUInt32LE(body.length, 14); meta.writeUInt32LE(data.length, 18); meta.writeUInt16LE(file.length, 22);
    const local = Buffer.concat([Buffer.from("PK\x03\x04", "latin1"), meta, file, body]);
    const tail = Buffer.alloc(14);
    tail.writeUInt32LE(offset, 10);
    central.push(Buffer.concat([Buffer.from("PK\x01\x02\x14\x00", "latin1"), meta, tail, file]));
    parts.push(local);
    offset += local.length;
  }
  const directory = Buffer.concat(central), end = Buffer.alloc(22);
  end.write("PK\x05\x06", 0, "latin1");
  end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(directory.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, directory, end]);
}
