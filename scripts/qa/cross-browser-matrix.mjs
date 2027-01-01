// Cross-browser route matrix for the pricing QA gate. Usage: BASE_URL=http://127.0.0.1:3000 node scripts/qa/cross-browser-matrix.mjs
// Installs nothing: run with `npx playwright install firefox webkit` beforehand (CI does this). Exits non-zero on any non-200, horizontal overflow or real console error.
import { chromium, firefox, webkit } from "playwright";
const BASE = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const offers = ["ai-video-production","brand-naming","30-day-content-package","visual-identity","small-business-website","online-store","landing-page-package","whatsapp-automation-starter","google-ads-launch","name-identity","seo-audit","instagram-14-day-upgrade"];
const extra = ["/", "/en", "/services", "/en/services", "/conversion-rate-optimization", "/en/conversion-rate-optimization"];
const routes = ["/offers", "/en/offers", ...offers.flatMap(o => ["/offers/" + o, "/en/offers/" + o]), ...extra];
const widths = [390, 1280];
const engines = [["chromium", chromium], ["firefox", firefox], ["webkit", webkit]];
const failures = [];
let total = 0;
for (const [name, engine] of engines) {
  const browser = await engine.launch({ headless: true, ...(name === "chromium" ? { channel: "chrome" } : {}) });
  for (const width of widths) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 }, isMobile: width < 768 && name !== "firefox" });
    for (const route of routes) {
      total++;
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", e => errors.push(e.message.slice(0, 160)));
      page.on("console", m => { if (m.type() === "error" && !/ERR_FAILED|net::/.test(m.text())) errors.push(m.text().slice(0, 160)); });
      try {
        const res = await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 60000 });
        await page.waitForTimeout(800);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (!res || res.status() !== 200) failures.push({ name, width, route, status: res?.status() });
        if (overflow > 0) failures.push({ name, width, route, overflow });
      } catch (e) { failures.push({ name, width, route, error: e.message.slice(0, 160) }); }
      if (errors.length) failures.push({ name, width, route, errors: errors.slice(0, 2) });
      await page.close();
    }
    await ctx.close();
  }
  await browser.close();
  console.log(`${name} done`);
}
console.log(JSON.stringify({ total, failures }, null, 1));
process.exit(failures.length ? 1 : 0);
