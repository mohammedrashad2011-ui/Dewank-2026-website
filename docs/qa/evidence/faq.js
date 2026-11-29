const { chromium } = require('playwright-core');
const routes=['/offers/brand-naming','/offers/small-business-website','/offers/instagram-14-day-upgrade','/en/offers/small-business-website','/en/offers/instagram-14-day-upgrade','/en/offers/brand-naming'];
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});const res=[];
for(const r of routes){const p=await b.newPage({viewport:{width:375,height:800}});await p.goto('http://localhost:3982'+r,{waitUntil:'load'});await p.waitForTimeout(800);
const info=await p.evaluate(()=>{const ds=[...document.querySelectorAll('details')];const faq=ds.filter(d=>/faq|سؤال|أسئلة|Question/i.test(d.innerText.slice(0,80)+' '+(d.className||'')) || d.querySelector('summary'));const s=faq[0]?.querySelector('summary');return {details:ds.length,summaries:ds.filter(d=>d.querySelector('summary')).length,firstSummaryFocusable:!!s&&s.tabIndex>=-1,summaryHeight:s?Math.round(s.getBoundingClientRect().height):null}});
let toggled=false;const s=p.locator('details summary').first();if(await s.count()){await s.focus();await p.keyboard.press('Enter');await p.waitForTimeout(200);toggled=await p.evaluate(()=>!!document.querySelector('details[open]'));await p.keyboard.press('Enter');}
res.push({route:r,...info,keyboardToggleOpen:toggled});await p.close();}
console.log(JSON.stringify(res,null,1));await b.close();})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
