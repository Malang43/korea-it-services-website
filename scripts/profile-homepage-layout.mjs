import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium,devices}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const browser=await chromium.launch({executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const base=process.env.UX_BASE_URL||'http://127.0.0.1:3106';
const results=[];
try{for(const [name,css] of [
 ['baseline',''],
 ['diagnostic-system-font','html body,html body *{font-family:Arial,sans-serif!important}'],
 ['diagnostic-coverage',''],
 ['diagnostic-wrap','*{text-wrap:wrap!important;word-break:normal!important}'],
 ['diagnostic-no-motion','*{animation:none!important;transition:none!important}'],
 ['diagnostic-no-content-containment','*{content-visibility:visible!important;contain:none!important;contain-intrinsic-size:none!important}'],
 ['diagnostic-english-word-break','html[lang=en] body{word-break:normal!important}'],
 ['diagnostic-heading-wrap','html body main h1,html body main h2{text-wrap:wrap!important}'],
 ['baseline-repeat',''],
]){
 if(process.env.UX_LAYOUT_CASES&&!process.env.UX_LAYOUT_CASES.split(',').includes(name))continue;
 const context=await browser.newContext({...devices['Pixel 7']}),page=await context.newPage(),cdp=await context.newCDPSession(page);
 await cdp.send('Performance.enable');await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 if(name==='diagnostic-coverage'){await cdp.send('DOM.enable');await cdp.send('CSS.enable');await cdp.send('CSS.startRuleUsageTracking');}
 if(css)await page.route(base+'/',async route=>{const r=await route.fetch();await route.fulfill({response:r,body:(await r.text()).replace('</head>',`<style>${css}</style></head>`)});});
 const start=Date.now();await page.goto(base,{waitUntil:'load'});await page.waitForTimeout(3500);
 const metrics=Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
 results.push({name,wallMs:Date.now()-start,metrics});console.log(name,metrics.LayoutDuration,metrics.RecalcStyleDuration,metrics.ScriptDuration);
 await context.close();
}}finally{await browser.close();fs.mkdirSync('verification/performance-final',{recursive:true});fs.writeFileSync('verification/performance-final/layout-diagnostics.json',JSON.stringify({scope:'Diagnostic CSS-isolation experiments only, never acceptance Lighthouse results.',results},null,2));}
