import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const out='verification/professional-refinement/offline-layout',results=[];fs.mkdirSync(out,{recursive:true});
try{
 const page=await browser.newPage();
 for(const file of fs.readdirSync('verification/mini-cv').filter(f=>/^(engineers--|services--|footer-).*\.html$/.test(f)))for(const width of [390,1440]){
  await page.setViewportSize({width,height:1000});await page.goto(pathToFileURL(path.resolve('verification/mini-cv',file)).href);
  const result=await page.evaluate(()=>({viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,cvColumns:document.querySelector('.pro-cv-layout')&&getComputedStyle(document.querySelector('.pro-cv-layout')).gridTemplateColumns,trustDisplay:document.querySelector('.pro-trust-grid')&&getComputedStyle(document.querySelector('.pro-trust-grid')).display,trustColumns:document.querySelector('.pro-trust-grid')&&getComputedStyle(document.querySelector('.pro-trust-grid')).gridTemplateColumns}));
  results.push({file,width,...result});assert(result.scrollWidth<=width+1,`${file} ${width}: horizontal overflow ${result.scrollWidth}`);
  if(file.startsWith('footer-')){assert.equal(result.trustDisplay,'grid');assert.equal(result.trustColumns.split(' ').length,width===390?2:4);}
  if(file.includes('oit-188e7c63f710')||file.startsWith('footer-'))await page.screenshot({path:`${out}/${width}-${file.replace('.html','.png')}`,fullPage:true});
 }
}finally{await browser.close();fs.writeFileSync(out+'/results.json',JSON.stringify({scope:'Offline layout only; no hydration, HTTP or runtime acceptance',results},null,2));}
console.log(`Offline responsive layout: ${results.length} checks passed; running-site acceptance still required.`);
