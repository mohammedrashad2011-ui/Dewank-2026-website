// Draws the 1200x630 share picture of every page into public/share and writes app/lib/share-images.ts.
// Run: PLAYWRIGHT_CORE=<path to playwright-core> node scripts/share-images/build.mjs [text in the path to limit it]
import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { imagePath, pages } from "./pages.mjs";
import { scenes } from "./scenes.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const publicDir = path.join(root, "public");
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || "playwright-core");
const css = await readFile(new URL("./share.css", import.meta.url), "utf8");
const fonts = (await readFile(path.join(root, "app/fonts.css"), "utf8")).replaceAll("url(/", `url(${pathToFileURL(publicDir)}/`);

function html([page, scene, first, second]) {
  const en = page === "/en" || page.startsWith("/en/");
  const [name, detail] = scene.split(":");
  const view = scenes[name]((ar, english) => (en ? english : ar), detail);
  const guide = name === "guide";
  const body = `<main class="${guide ? "guide" : ""}"><section class="copy">
    <div class="logo"><img src="/brand/mark/dewank-mark-240.webp"><b>${en ? "Dewank" : "ديوانك"}</b>${guide ? `<span>${en ? "Guide" : "دليل"}</span>` : ""}</div>
    <h1><span>${first}</span> <span>${second}</span></h1></section>
    <section class="view" dir="ltr" style="background-color:${view.bg ?? "transparent"};${view.style ?? ""}"><div dir="${en ? "ltr" : "rtl"}" class="stage">${view.html}</div></section></main>`;
  return `<!doctype html><html lang="${en ? "en" : "ar"}" dir="${en ? "ltr" : "rtl"}"><meta charset="utf-8"><style>${fonts}${css.replaceAll("url(/", `url(${pathToFileURL(publicDir)}/`)}</style>${body.replaceAll('src="/', `src="${pathToFileURL(publicDir)}/`)}</html>`;
}

const only = process.argv[2];
const todo = pages.filter(([page]) => !only || page.includes(only));
const temp = path.join(publicDir, "share/.build");
await mkdir(path.join(publicDir, "share/ar"), { recursive: true });
await mkdir(path.join(publicDir, "share/en"), { recursive: true });
await mkdir(temp, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const problems = [];
let next = 0;
async function worker(id) {
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  while (next < todo.length) {
    const entry = todo[next++];
    const file = path.join(temp, `${id}.html`);
    await writeFile(file, html(entry));
    await tab.goto(pathToFileURL(file).href, { waitUntil: "load" });
    const report = await tab.evaluate(async () => {
      await document.fonts.ready;
      const h1 = document.querySelector("h1");
      const lines = (span) => Math.round(span.getBoundingClientRect().height / parseFloat(getComputedStyle(span).lineHeight));
      const fits = (most) => h1.scrollWidth <= h1.clientWidth && h1.offsetHeight <= 400 && [...h1.children].every((span) => lines(span) <= most);
      // One line for each half when it can stay large, otherwise two.
      let size, most;
      for ([size, most] of [[90, 1], [76, 2]]) {
        const least = most === 1 ? 57 : 40;
        do { h1.style.fontSize = `${--size}px`; } while (size > least && !fits(most));
        if (fits(most)) break;
      }
      const broken = [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src);
      return { size, fits: fits(most), broken, font: document.fonts.check("800 40px Alexandria", h1.textContent.replace(/\s/g, "")) };
    });
    if (!report.fits || report.broken.length || !report.font) problems.push([entry[0], report]);
    const out = path.join(publicDir, imagePath(entry[0]));
    await tab.screenshot({ path: out, type: "jpeg", quality: 86 });
    if ((await stat(out)).size > 300_000) problems.push([entry[0], "over 300 KB"]);
  }
  await tab.close();
}
await Promise.all([0, 1, 2, 3].map(worker));
await browser.close();
await rm(temp, { recursive: true, force: true });

const map = pages.map(([page]) => `  "${page}": "${imagePath(page)}",`).join("\n");
await writeFile(path.join(root, "app/lib/share-images.ts"), `// Share picture (1200x630 JPEG) of each page. Written by scripts/share-images/build.mjs.
export const shareImages: Record<string, string> = {
${map}
};
`);
console.log(`${todo.length} pictures`, problems.length ? JSON.stringify(problems, null, 1) : "no problems");
process.exitCode = problems.length ? 1 : 0;
