import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),AxeBuilder=require(`${process.env.TEMP}/oit-accessibility/node_modules/@axe-core/playwright`).default;
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const results=[];
try{for(const locale of ['en','ko'])for(const width of [390,1440]){
 const context=await browser.newContext({viewport:{width,height:1000}}),page=await context.newPage();let posts=0;
 await page.route('**/api/**',r=>{if(r.request().method()==='POST'){posts++;return r.abort();}return r.continue();});
 for(const slug of ['', 'engineers/','book-engineer/','pricing/']){
 const route=`/${locale==='ko'?'ko/':''}${slug}`;await page.goto((process.env.UX_BASE_URL||'http://127.0.0.1:3103')+route,{waitUntil:'networkidle'});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`overflow ${route} ${width}`);
 if(!slug){assert.equal(await page.locator('.emergency-support').count(),1);assert.equal(await page.locator('.geo-vector-map,.ep-hero-assurances,.field-notes,.commercial-scope').count(),0);assert.equal(await page.locator('.home-city-grid li').count(),13);assert.equal(await page.locator('.service-keywords').count(),6);assert.equal(await page.locator('.home-coverage a').count(),2);assert.equal(await page.locator('.emergency-inner h2').evaluate(e=>getComputedStyle(e).color),'rgb(255, 255, 255)');assert.equal(await page.locator('.emergency-request').evaluate(e=>getComputedStyle(e).color),'rgb(127, 29, 29)');}
 if(slug==='book-engineer/'){const select=page.locator('[name="preferredEngineer"]');await select.selectOption('oit-188e7c63f710');assert((await page.locator('.booking-rate').innerText()).includes('49'));}
 await page.addStyleTag({content:'*{content-visibility:visible!important}'});
 const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
 results.push({route,width,violations:audit.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)}))});
 }assert.equal(posts,0);await context.close();
}}finally{await browser.close();fs.writeFileSync('verification/home-simplification/browser-checks.json',JSON.stringify(results,null,2));}
assert.equal(results.filter(r=>r.violations.length).length,0,JSON.stringify(results.filter(r=>r.violations.length)));
console.log('PASS 16 bilingual desktop/mobile views: no overflow, axe WCAG AA, map removed, emergency contrast and booking engineer selection. No requests sent.');
