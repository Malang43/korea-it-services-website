import fs from 'node:fs';import assert from 'node:assert/strict';import {createRequire} from 'node:module';import pages from './audit-routes.cjs';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`}),results={routes:[],actions:[],errors:[]};
try{const page=await browser.newPage();page.on('pageerror',e=>results.errors.push(e.message));
for(const locale of ['en','ko'])for(const width of [1920,1366,768,390])for(const {slug} of pages){
 await page.setViewportSize({width,height:900});const route=`/${locale==='ko'?'ko/':''}${slug?slug+'/':''}`,response=await page.goto('http://127.0.0.1:3103'+route,{waitUntil:'load'});
 const state=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,h1:document.querySelectorAll('h1').length,header:document.querySelector('.ep-header .ep-brand svg')?.getBoundingClientRect().width,footer:!!document.querySelector('footer'),brokenImages:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.getAttribute('src'))}));
 results.routes.push({route,width,status:response.status(),...state});
}
for(const locale of ['en','ko']){
 await page.goto(`http://127.0.0.1:3103/${locale==='ko'?'ko/':''}`,{waitUntil:'load'});
 const cards=page.locator('#engineers [data-profile-id]');await cards.first().scrollIntoViewIfNeeded();assert((await cards.nth(0).textContent()).includes('Lee'));assert((await cards.nth(1).textContent()).includes('Deep'));
 assert((await cards.nth(0).textContent()).includes(locale==='ko'?'고급':'Advanced'));assert(await page.locator('.emergency-support a[href="https://wa.me/821064920015"]').count());
 await page.locator('.ep-support-toggle').click();await page.locator('.ep-support-panel').waitFor();assert(await page.locator('.ep-support-panel a[href="https://wa.me/821064920015"]').isVisible());assert(await page.locator('.ep-support-panel a[href="mailto:info@onsiteitdesk.com"]').isVisible());await page.keyboard.press('Escape');assert.equal(await page.locator('.ep-support-panel').count(),0);
 await page.locator('.ep-menu').click();assert.equal(await page.locator('.ep-menu').getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await page.locator('.ep-menu').getAttribute('aria-expanded'),'false');
 results.actions.push({locale,leeFirst:true,deepSecond:true,advancedBadge:true,emergencyContact:true,supportWidget:true,mobileMenu:true});
}
assert(results.routes.every(r=>r.status===200&&!r.overflow&&r.h1===1&&r.footer),'Route response, layout or heading regression');assert.equal(results.errors.length,0,'Browser JavaScript errors');results.status='passed';
}catch(e){results.status='failed';results.error=e.message;process.exitCode=1;}finally{await browser.close();fs.writeFileSync('verification/consolidated/runtime.json',JSON.stringify(results,null,2));}console.log(JSON.stringify({status:results.status,routes:results.routes.length,failures:results.routes.filter(r=>r.status!==200||r.overflow||r.h1!==1||!r.footer),actions:results.actions,errors:results.errors,error:results.error}));
