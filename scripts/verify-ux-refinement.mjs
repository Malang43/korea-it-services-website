import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium,webkit,devices}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const out='verification/ux-refinement';fs.mkdirSync(out,{recursive:true});
const base=process.env.UX_BASE_URL||'http://127.0.0.1:3103';
const before=process.argv.includes('--before');
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const results=[],errors=[];
const metrics=()=>({viewport:[...document.querySelectorAll('meta[name=viewport]')].map(e=>e.content),width:innerWidth,documentWidth:document.documentElement.scrollWidth,visualWidth:visualViewport?.width,scale:visualViewport?.scale,h1:getComputedStyle(document.querySelector('h1')).fontSize,body:getComputedStyle(document.body).fontSize,card:document.querySelector('.mc-profile-card')?{width:document.querySelector('.mc-profile-card').getBoundingClientRect().width,name:getComputedStyle(document.querySelector('.mc-person-name a')).fontSize,summary:getComputedStyle(document.querySelector('.mc-summary')).fontSize}:null,canonical:document.querySelector('link[rel=canonical]')?.href,hreflang:[...document.querySelectorAll('link[hreflang]')].map(e=>e.hreflang),badge:[...document.querySelectorAll('body *')].filter(e=>e.children.length===0&&/powered by netlify/i.test(e.textContent)).map(e=>e.outerHTML)});
try {
 for(const locale of ['en','ko']) {
  const context=await browser.newContext({...devices['Pixel 7'],viewport:{width:390,height:844},deviceScaleFactor:1});
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  for(const width of before?[390,1440]:[320,360,375,390,412,430,768,1024,1280,1440,1920]) {
   await page.setViewportSize({width,height:900});
   await page.goto(`${before?'https://onsiteitdesk.com':base}/${locale==='ko'?'ko/':''}`,{waitUntil:'load',timeout:120000});
   await page.locator('#coverage').scrollIntoViewIfNeeded();
   if(!before)await page.locator('.leaflet-marker-icon').first().waitFor({timeout:30000});
   await page.waitForTimeout(500);
   const data=await page.evaluate(metrics);results.push({locale,width,...data});
   if(!before&&width<=760){await page.locator('.mc-profile-card').last().scrollIntoViewIfNeeded();const bounds=await page.evaluate(()=>({last:document.querySelector('.mc-profile-card:last-child').getBoundingClientRect().bottom,next:document.querySelector('.ep-how').getBoundingClientRect().top}));assert(bounds.next>=bounds.last,`${locale} ${width}: following section overlaps stacked engineer cards`);}
   if(!before){assert.equal(data.viewport.length,1);assert.equal(data.width,width);assert(data.documentWidth<=width+1,`${locale} ${width} overflow ${data.documentWidth}`);if(width<=430){assert(parseFloat(data.h1)>=30&&parseFloat(data.h1)<=36);assert(parseFloat(data.card.summary)>=16);}}
   await page.screenshot({path:`${out}/${before?'before':'after'}-${locale}-${width}.png`,fullPage:true,timeout:120000,animations:'disabled',style:'*{content-visibility:visible!important}'});
  }
  if(!before){
   await page.setViewportSize({width:390,height:844});
   await page.goto(`${base}/${locale==='ko'?'ko/':''}`,{waitUntil:'load'});
   await page.locator('#coverage').scrollIntoViewIfNeeded();
   await page.locator('.leaflet-marker-icon').first().waitFor();
   await page.locator('.kt-region-list button').filter({hasText:locale==='ko'?'부산':'Busan'}).click();
   assert((await page.locator('.kt-region-detail h3').innerText()).includes(locale==='ko'?'부산':'Busan'));
   await page.locator('.kt-region-list button').filter({hasText:locale==='ko'?'서울':'Seoul'}).click();
   await page.locator('.leaflet-control-zoom-in').click();
   await page.locator('.leaflet-marker-icon.selected').click();
   assert(await page.locator('.geo-engineers a').count()>0);
   for(const [selector,href] of [['.emergency-phone','tel:+821064920015'],['.emergency-actions .whatsapp-button','https://wa.me/821064920015'],['.emergency-email','mailto:info@onsiteitdesk.com']])assert.equal(await page.locator(selector).getAttribute('href'),href);
   await page.goto(`${base}/${locale==='ko'?'ko/':''}engineers/`,{waitUntil:'load'});
   const links=await page.locator('[data-profile-id] .mc-person-name a').evaluateAll(es=>es.map(e=>e.getAttribute('href')));
   assert.equal(links.length,10);
   const profileResults=[];
   for(const href of links){await page.goto(base+href,{waitUntil:'load'});assert.equal(await page.locator('h1').count(),1);assert(await page.locator('.cv-skill-badge').count()>=3);assert(await page.locator('a[href*="book-engineer"]').count()>0);const data=await page.evaluate(metrics);assert(data.documentWidth<=391,href+' overflow');profileResults.push({href,status:200,skills:await page.locator('.cv-skill-badge').allTextContents(),...data});}
   fs.writeFileSync(`${out}/profiles-${locale}.json`,JSON.stringify(profileResults,null,2));
   await page.goto(`${base}/${locale==='ko'?'ko/':''}engineers/`,{waitUntil:'load'});
   await page.getByRole('button',{name:locale==='ko'?'전체 엔지니어 보기':'View All Engineers',exact:true}).click();
   const dialog=page.getByRole('dialog');await dialog.waitFor();
   await dialog.locator('.ep-filters select').nth(0).selectOption('Seoul');
   await dialog.locator('.ep-filters select').nth(1).selectOption('L2');
   assert(await dialog.locator('[data-profile-id]').count()>0);
   await dialog.locator('.ep-filters input').first().fill('no-such-engineer');
   assert.equal(await dialog.locator('[data-profile-id]').count(),0);
   await page.keyboard.press('Escape');assert.equal(await page.getByRole('dialog').count(),0);
  }
  await context.close();
 }
}finally{await browser.close();fs.writeFileSync(`${out}/${before?'before':'after'}-measurements.json`,JSON.stringify({results,errors},null,2));}
if(!before){
 let safari;try{safari=await webkit.launch({headless:true});const page=await safari.newPage({...devices['iPhone 13']});for(const locale of ['en','ko']){await page.goto(`${base}/${locale==='ko'?'ko/':''}`,{waitUntil:'load'});const data=await page.evaluate(metrics);assert(data.documentWidth<=data.width+1);await page.screenshot({path:`${out}/webkit-${locale}.png`,fullPage:true,scale:'css'});}await safari.close();fs.writeFileSync(`${out}/webkit.txt`,'Passed iPhone WebKit emulation; not a physical device.');}catch(e){fs.writeFileSync(`${out}/webkit.txt`,e.stack);console.log('WebKit unavailable/failure:',e.message);}finally{await safari?.close();}
 assert.equal(errors.length,0,JSON.stringify(errors));
}
console.log(`${before?'Before':'After'}: ${results.length} viewport/locale checks.`);
