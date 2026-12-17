import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {loadTypeScript as load} from './test-loader.mjs';
const {publicProfiles,platformServices}=load('src/lib/platform-catalog.ts');
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const results=[],out='verification/professional-refinement/runtime-layout';fs.mkdirSync(out,{recursive:true});
try{
 const page=await browser.newPage();
 for(const locale of ['en','ko'])for(const width of [390,1440]){
  await page.setViewportSize({width,height:1000});
  const paths=['','about',...publicProfiles().map(e=>`engineers/${e.id}`),...new Set(platformServices.map(s=>`services/${s.slug}`))];
  for(const slug of paths){
   const route=`/${locale==='ko'?'ko/':''}${slug?slug+'/':''}`,response=await page.goto('http://127.0.0.1:3103'+route,{waitUntil:'networkidle'});assert.equal(response.status(),200,route);
   const result=await page.evaluate(()=>{
    const css=selector=>{const el=document.querySelector(selector);return el?getComputedStyle(el):null;};
    return {viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1Size:parseFloat(css('main h1')?.fontSize||'0'),bodySize:parseFloat(css('.pro-cv-content p')?.fontSize||'0'),profileColumns:css('.pro-cv-layout')?.gridTemplateColumns,trustDisplay:css('footer .pro-trust-grid')?.display,trustColumns:css('footer .pro-trust-grid')?.gridTemplateColumns,footerBodySize:parseFloat(css('footer .ep-footer-details p')?.fontSize||'0'),oldInternalCopy:/Verification on these platforms is confirmed|DEFINED SCOPE|PUBLICATION APPROVED|listed primary region|published specialization/.test(document.body.innerText)};
   });
   results.push({route,width,...result});assert(result.scrollWidth<=width+1,`${route}: overflow at ${width}`);assert(!result.oldInternalCopy,route);assert(result.h1Size>=(width===390?32:40),route+' H1 size');assert.equal(result.trustDisplay,'grid');assert.equal(result.trustColumns.split(' ').length,width===390?2:4);assert(result.footerBodySize>=15,route+' footer type');
   if(slug.startsWith('engineers/')){assert(result.bodySize>=16);assert.equal(result.profileColumns.split(' ').length,width===390?1:2);}
  }
 }
}finally{await browser.close();fs.writeFileSync(out+'/results.json',JSON.stringify({scope:'Read-only actual owner-run production server; no form submissions or CMS writes',results},null,2));}
console.log(`Actual responsive typography/layout: ${results.length} checks passed.`);
