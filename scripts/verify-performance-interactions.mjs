import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const base=process.env.UX_BASE_URL||'http://127.0.0.1:3106',results=[];
const browser=await chromium.launch({executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
try{for(const locale of ['en','ko']){
 const root=locale==='ko'?'/ko/':'/',page=await browser.newPage({viewport:{width:390,height:844}}),scripts=new Set(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.resourceType()==='script')scripts.add(r.url());});
 const html=await(await fetch(base+root)).text();
 assert.equal((html.match(/data-profile-id=/g)||[]).length,6,'Six cards must remain in initial server HTML');
 await page.goto(base+root,{waitUntil:'networkidle'});
 const initialCode=(await Promise.all([...scripts].map(async url=>(await fetch(url)).text()))).join('\n');
 assert(!initialCode.includes('profileDataApproved'),'Full engineer publication records must stay out of initial homepage JavaScript');
 const styles=await page.locator('link[rel=stylesheet]').evaluateAll(es=>es.map(e=>e.href));
 const initialCss=(await Promise.all(styles.map(async url=>(await fetch(url)).text()))).join('\n');
 assert(!initialCss.includes('.maplibregl-canvas'),'MapLibre CSS must be deferred with its renderer');
 const beforeService=new Set(scripts);await page.locator('.ep-service-photo').first().click();
 await page.getByRole('dialog').waitFor();assert(await page.getByRole('dialog').locator('h2').count());
 const serviceChunks=[...scripts].filter(s=>!beforeService.has(s));assert(serviceChunks.length>0,'Service dialog code must load on demand');
 await page.keyboard.press('Escape');assert.equal(await page.getByRole('dialog').count(),0);
 const beforeDirectory=new Set(scripts);await page.getByRole('button',{name:locale==='ko'?'전체 엔지니어 보기':'View All Engineers',exact:true}).click();
 const dialog=page.getByRole('dialog');await dialog.waitFor();assert.equal(await dialog.locator('[data-profile-id]').count(),10);
 await dialog.locator('.ep-filters input').first().fill('Lee');assert.equal(await dialog.locator('[data-profile-id]').count(),1);
 const directoryChunks=[...scripts].filter(s=>!beforeDirectory.has(s));assert(directoryChunks.length>0,'Directory code/data must load on demand');
 await page.keyboard.press('Escape');assert.equal(await page.getByRole('dialog').count(),0);
 const carousel=page.locator('.hero-photo-carousel');await carousel.scrollIntoViewIfNeeded();
 await carousel.getByRole('button').first().focus();
 await page.waitForFunction(()=>document.querySelector('.hero-photo-carousel')?.getAttribute('data-rotation')==='paused');
 const nextSlide=String((Number(await carousel.getAttribute('data-active-slide'))+1)%5);
 await carousel.getByRole('button',{name:locale==='ko'?'다음 사진':'Next photograph',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('.hero-photo-slide[data-photograph].is-current img')?.complete);
 assert.equal(await carousel.getAttribute('data-active-slide'),nextSlide);
 assert.equal(errors.length,0,JSON.stringify(errors));results.push({locale,serverCards:6,serviceChunks,directoryChunks,dialogFiltering:true,carousel:true,errors});
 await page.close();
}
 for(const asset of ['/fonts/pretendard/LocalLatinSubset.woff2','/images/infrastructure/network-rack-green-ethernet-cabling-800.avif']){
  const r=await fetch(base+asset,{method:'HEAD'});assert.equal(r.status,200);assert(r.headers.get('cache-control').includes('max-age=86400'));
 }
}finally{await browser.close();fs.writeFileSync('verification/performance-final/interaction-regression.json',JSON.stringify(results,null,2));}
console.log('PASS server-rendered cards, lazy service/directory dialogs, filters, Escape, carousel and bounded asset caching.');
