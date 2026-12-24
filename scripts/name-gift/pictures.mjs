// Draws the picture of each free name page into public/names. Run after build.py or after changing the colours:
//   node scripts/name-gift/pictures.mjs
import { mkdir, writeFile } from "node:fs/promises";
import { pageSlugs } from "../../app/lib/name-gift/catalog.mjs";
import { toPng } from "../../app/lib/name-gift/draw.mjs";
import { posterScene } from "../../app/lib/name-gift/pack.mjs";

const folder = new URL("../../public/names/", import.meta.url), colours = ["sand", "clay", "night"];
await mkdir(folder, { recursive: true });
let bytes = 0;
for (const [i, slug] of pageSlugs.entries()) {
  const png = toPng(posterScene(slug, "ruqaa", slug === "sarah" ? "sand" : colours[i % 3], 1200, 900), 1200);
  bytes += png.length;
  await writeFile(new URL(`${slug}-in-arabic.png`, folder), png);
}
console.log(`${pageSlugs.length} pictures, ${Math.round(bytes / pageSlugs.length / 1024)} KB each on average`);
