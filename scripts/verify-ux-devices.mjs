import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium,webkit,devices}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),base=process.env.UX_BASE_URL||'http://127.0.0.1:3106';
const results=[];
for(const [name,engine,options] of [
 ['Android Chrome',chromium,{...devices['Pixel 7']}],
 ['Google App user-agent simulation',chromium,{...devices['Pixel 7'],userAgent:devices['Pixel 7'].userAgent+' GSA/16.0.0'}],
 ['iOS Safari WebKit emulation',webkit,{...devices['iPhone 13']}],
]) {
 const browser=await engine.launch({headless:true,...(engine===chromium?{executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`}:{})});
 try{const context=await browser.newContext(options),page=await context.newPage();
 for(const locale of ['en','ko']){await page.goto(`${base}/${locale==='ko'?'ko/':''}`,{waitUntil:'load'});const data=await page.evaluate(()=>({width:innerWidth,documentWidth:document.documentElement.scrollWidth,visualWidth:visualViewport.width,scale:visualViewport.scale,dpr:devicePixelRatio,touch:navigator.maxTouchPoints,ua:navigator.userAgent,h1:getComputedStyle(document.querySelector('h1')).fontSize,viewport:[...document.querySelectorAll('meta[name=viewport]')].map(e=>e.content)}));assert.equal(data.width,data.documentWidth);assert.equal(data.scale,1);assert.equal(data.viewport.length,1);assert(!/user-scalable=no|maximum-scale=1/.test(data.viewport[0]));results.push({name,locale,...data});await page.screenshot({path:`verification/ux-refinement/device-${name.split(' ')[0]}-${locale}.png`});}
 await context.close();}finally{await browser.close();}
}
fs.writeFileSync('verification/ux-refinement/devices.json',JSON.stringify({scope:'Browser emulation only. Google App UA does not reproduce its actual embedded browser. No physical devices connected.',results},null,2));console.log('PASS six bilingual device emulation checks with native DPR and touch settings.');
