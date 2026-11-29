const { chromium } = require('playwright-core');
const routes=['/offers','/offers/brand-naming','/en/offers/brand-naming'];
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});const out={};
for(const [name,base] of [['main','http://localhost:3983'],['pr','http://localhost:3982']]){out[name]={};
for(const r of routes){const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const p=await ctx.newPage();const bytes={js:0,css:0,img:0,other:0,reqs:0};p.on('response',async res=>{try{const ct=res.headers()['content-type']||'';const len=Number(res.headers()['content-length']||0);bytes.reqs++;if(/javascript/.test(ct))bytes.js+=len;else if(/css/.test(ct))bytes.css+=len;else if(/image/.test(ct))bytes.img+=len;else bytes.other+=len;}catch(e){}});
await p.goto(base+r,{waitUntil:'load',timeout:60000});await p.waitForTimeout(2500);const m=await p.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];const lcp=performance.getEntriesByType('largest-contentful-paint').pop();return {domContentLoaded:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),lcp:lcp?Math.round(lcp.startTime):null,htmlBytes:n.encodedBodySize}});
out[name][r]={...m,...bytes};await ctx.close();}}
console.log(JSON.stringify(out,null,1));await b.close();})().catch(e=>{console.error('FATAL',e.message);process.exit(1)});
