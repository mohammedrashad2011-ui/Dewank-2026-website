const { chromium } = require('playwright-core');
const fs = require('fs');
const BASE = process.env.BASE;
const OUT = process.env.OUT;
const offers = ['ai-video-production','brand-naming','30-day-content-package','visual-identity','small-business-website','landing-page-package','whatsapp-automation-starter','google-ads-launch','name-identity','seo-audit','instagram-14-day-upgrade'];
const routes = [];
for (const r of ['/offers','/en/offers']) routes.push(r);
for (const o of offers) { routes.push('/offers/' + o); routes.push('/en/offers/' + o); }
const widths = [320,360,375,390,430,768,1024,1280,1440,1920];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const results = [];
  for (const w of widths) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, isMobile: w < 768, hasTouch: w < 768 });
    await ctx.route('**/*', route => { const u = new URL(route.request().url()); return u.origin === BASE ? route.continue() : route.abort(); });
    for (const route of routes) {
      const page = await ctx.newPage();
      const errors = [], failed = [];
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)); });
      page.on('pageerror', e => errors.push('pageerror: ' + e.message.slice(0, 160)));
      page.on('requestfailed', r => failed.push(r.url().slice(0, 120)));
      let status = null, overflow = null, priceCount = null, title = null;
      try {
        const resp = await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 45000 });
        status = resp ? resp.status() : null;
        await page.waitForTimeout(1200);
        const m = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth - window.innerWidth, prices: document.querySelectorAll('[class*=price],[class*=Price]').length, title: document.title, text: document.body.innerText.length }));
        overflow = m.overflow; priceCount = m.prices; title = m.title;
      } catch (e) { errors.push('nav: ' + e.message.slice(0, 160)); }
      results.push({ width: w, route, status, overflow, priceCount, title: (title || '').slice(0, 60), consoleErrors: errors.filter(x => !/favicon|Failed to load resource: the server responded with a status of 404/.test(x)).length, errorSample: errors.slice(0, 2), failedRequests: failed.length });
      await page.close();
    }
    await ctx.close();
    console.log('width done', w);
  }
  await browser.close();
  fs.writeFileSync(OUT, JSON.stringify(results, null, 1));
  const bad = results.filter(r => r.status !== 200 || r.overflow > 0 || r.consoleErrors > 0);
  console.log('total', results.length, 'flagged', bad.length);
  console.log(JSON.stringify(bad.slice(0, 40), null, 0));
})().catch(e => { console.error('FATAL', e.message); process.exit(1); });
