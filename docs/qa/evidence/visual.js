const { chromium } = require('playwright-core');
const fs = require('fs');
const SHOTS = process.env.SHOTS;
const BASE = 'http://localhost:3982';
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true });
  const out = { screenshots: [], checks: {} };
  const views = [{ n: 'mobile', w: 390, h: 844, m: true }, { n: 'desktop', w: 1440, h: 900, m: false }];
  for (const v of views) for (const lang of ['ar', 'en']) {
    const pre = lang === 'en' ? '/en' : '';
    const ctx = await b.newContext({ viewport: { width: v.w, height: v.h }, isMobile: v.m, hasTouch: v.m, locale: lang === 'en' ? 'en-US' : 'ar-SA' });
    await ctx.addInitScript(() => { localStorage.setItem('dewank_offer_country', 'SA'); });
    const p = await ctx.newPage();
    await p.goto(BASE + pre + '/offers', { waitUntil: 'load' }); await p.waitForTimeout(1500);
    const f = `${SHOTS}/${lang}-${v.n}-offers-hub.png`; await p.screenshot({ path: f, fullPage: false }); out.screenshots.push(f);
    const card = p.locator('[class*=price]').first();
    if (await card.count()) { const cf = `${SHOTS}/${lang}-${v.n}-hub-price-card.png`; await card.scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await card.screenshot({ path: cf }).catch(() => {}); out.screenshots.push(cf); }
    await p.goto(BASE + pre + '/offers/brand-naming', { waitUntil: 'load' }); await p.waitForTimeout(1500);
    const bf = `${SHOTS}/${lang}-${v.n}-brand-naming-top.png`; await p.screenshot({ path: bf }); out.screenshots.push(bf);
    // WhatsApp message price vs displayed price
    const txt = await p.evaluate(() => document.body.innerText);
    const wa = await p.evaluate(() => [...document.querySelectorAll('a[href*="wa.me"]')].map(a => decodeURIComponent(a.href)));
    out.checks[`${lang}-${v.n}-wa-price-match`] = { displaysSAR490: /490/.test(txt), waMentions490: wa.some(w => /490/.test(w)), waCount: wa.length };
    // Sticky CTA behaviour while scrolling
    const sticky = [];
    for (const y of [0, 1200, 2400, 99999]) {
      await p.evaluate(yy => window.scrollTo(0, yy === 99999 ? document.body.scrollHeight : yy), y); await p.waitForTimeout(500);
      sticky.push({ y, visible: await p.evaluate(() => { const s = document.querySelector('.sales-mobile-sticky,[class*=sticky-bar],[class*=sticky]'); if (!s) return null; const r = s.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && getComputedStyle(s).visibility !== 'hidden' && getComputedStyle(s).display !== 'none'; }) });
    }
    out.checks[`${lang}-${v.n}-sticky-cta`] = sticky;
    if (v.n === 'mobile') {
      await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
      const faq = p.locator('details').first();
      if (await faq.count()) { await faq.scrollIntoViewIfNeeded(); await faq.locator('summary').click(); await p.waitForTimeout(300); const ff = `${SHOTS}/${lang}-${v.n}-faq-open.png`; await faq.screenshot({ path: ff }).catch(() => {}); out.screenshots.push(ff); }
    }
    await ctx.close();
  }
  // Consent banner real click (fresh context, no stored choice)
  const cctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const cp = await cctx.newPage();
  await cp.goto(BASE + '/offers', { waitUntil: 'load' }); await cp.waitForTimeout(2000);
  const banner = await cp.evaluate(() => { const d = document.querySelector('[data-dewank-consent-open],[class*=consent],[id*=consent]'); return d ? (d.className || d.id || d.tagName) : null; });
  const bannerBtns = await cp.evaluate(() => [...document.querySelectorAll('button')].map(b => b.innerText.trim()).filter(t => /رفض|قبول|Reject|Accept/i.test(t)));
  out.checks.consentBanner = { found: !!banner, buttons: bannerBtns.slice(0, 4) };
  if (bannerBtns.length) { await cp.getByRole('button', { name: /رفض|Reject/i }).first().click().catch(() => {}); await cp.waitForTimeout(800); out.checks.consentAfterReject = await cp.evaluate(() => localStorage.getItem('dewank-consent-v1')); }
  await cctx.close();
  await b.close();
  fs.writeFileSync(process.env.OUTJ, JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out.checks, null, 1));
  console.log('screenshots', out.screenshots.length);
})().catch(e => { console.error('FATAL', e.message); process.exit(1); });
