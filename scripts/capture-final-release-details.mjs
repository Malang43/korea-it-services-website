import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium,webkit,devices}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const out='verification/performance-final/details',base=process.env.UX_BASE_URL||'http://127.0.0.1:3106';
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
try{for(const locale of ['en','ko'])for(const width of [390,1440]){
 const page=await browser.newPage({viewport:{width,height:900}}),root=locale==='ko'?'/ko/':'/';
 for(const [stage,origin] of [['before','https://onsiteitdesk.com'],['after',base]]){
  await page.goto(origin+root+'engineers/oit-188e7c63f710/',{waitUntil:'networkidle'});
  assert.equal(await page.locator('h1').count(),1);
  await page.screenshot({path:`${out}/${stage}-profile-${locale}-${width}.png`,fullPage:true,scale:'css'});
 }
 if(width===1440){await page.goto(base+root,{waitUntil:'networkidle'});for(const selector of ['.kt-korea-map','.emergency-support']){
  await page.locator(selector).scrollIntoViewIfNeeded();if(selector==='.kt-korea-map')await page.locator('.leaflet-marker-icon').first().waitFor();
  await page.locator(selector).screenshot({path:`${out}/${selector==='.kt-korea-map'?'map':'emergency'}-${locale}-${width}.png`});
 }}await page.close();
}}finally{await browser.close();}
const safari=await webkit.launch({headless:true}),results=[];
try{const page=await safari.newPage({...devices['iPhone 13']});for(const locale of ['en','ko']){
 await page.goto(base+(locale==='ko'?'/ko/':'/'),{waitUntil:'load'});
 const data=await page.evaluate(()=>({width:innerWidth,documentWidth:document.documentElement.scrollWidth,scale:visualViewport.scale}));
 assert.equal(data.width,data.documentWidth);assert.equal(data.scale,1);results.push({locale,...data});
 await page.screenshot({path:`${out}/webkit-${locale}.png`,fullPage:true,scale:'css',timeout:120000});
}}finally{await safari.close();}
fs.writeFileSync(`${out}/webkit.json`,JSON.stringify({scope:'WebKit iPhone emulation, not physical hardware',results},null,2));
console.log('PASS profile comparisons, desktop map/emergency captures and two WebKit renders.');
