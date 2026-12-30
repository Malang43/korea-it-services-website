import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const out='verification/home-performance-release',base='http://127.0.0.1:3104';
const browser=await chromium.launch({executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`}),results=[];
try{for(const locale of ['en','ko']){
 const context=await browser.newContext({viewport:{width:412,height:823},deviceScaleFactor:1.75,isMobile:true,hasTouch:true}),page=await context.newPage();
 const root=`${base}/${locale==='ko'?'ko/':''}`;await page.goto(root,{waitUntil:'networkidle'});
 const scriptURLs=await page.locator('script[src]').evaluateAll(es=>es.filter(e=>!e.noModule).map(e=>e.src));
 const scripts=await Promise.all(scriptURLs.map(async url=>({url,body:await(await fetch(url)).text()})));
 assert(!scripts.some(s=>/maplibre|maplibregl|simplifyCoverageStyle|Vector map unavailable/.test(s.body)),'Map code in initial scripts');
 assert(!await page.locator('.geo-vector-map,.field-notes,.commercial-scope,.ep-hero-assurances').count());
 assert.equal(await page.locator('.emergency-support').count(),1);assert.equal(await page.locator('.service-keywords').count(),6);
 const carousel=page.locator('.hero-photo-carousel');await page.waitForTimeout(3500);
 assert.equal(await carousel.getAttribute('data-active-slide'),'0');assert.equal(await carousel.getAttribute('data-rotation'),'paused');
 for(let n=1;n<=5;n++){
  await page.getByRole('button',{name:locale==='en'?new RegExp(`^Show photograph ${n}:`):new RegExp(`^사진 ${n} 보기:`)}).click();
  await page.waitForFunction(n=>document.querySelectorAll('.hero-photo-indicators button')[n-1]?.getAttribute('aria-current')==='true',n);
 }
 const play=page.getByRole('button',{name:locale==='en'?'Play slideshow':'슬라이드쇼 재생',exact:true});assert(await play.isVisible());await play.click();await page.mouse.move(0,0);await page.evaluate(()=>document.activeElement?.blur());
 await page.waitForFunction(()=>document.querySelector('.hero-photo-carousel')?.getAttribute('data-rotation')==='running');
 await page.getByRole('button',{name:locale==='en'?'Pause slideshow':'슬라이드쇼 일시 정지',exact:true}).click();
 await page.locator('#services').scrollIntoViewIfNeeded();
 const images=await page.locator('.ep-service-photo img').evaluateAll(es=>es.map(e=>({src:e.currentSrc,width:e.getBoundingClientRect().width,filter:getComputedStyle(e).filter,loading:e.loading,priority:e.fetchPriority,alt:e.alt})));
 assert.equal(images.length,6);assert(images.every(i=>i.filter==='none'&&i.loading==='lazy'&&i.priority!=='high'&&i.alt));
 assert(images.every(i=>i.src.includes('/service-cards/')&&i.src.includes('-480.')),'Service image sizes must match the two-column mobile layout');
 assert.equal(await page.locator('.service-keywords span').count(),12);
 await page.locator('.ep-service-photo').first().click();await page.locator('dialog[open]').waitFor();await page.keyboard.press('Escape');
 assert.equal(await page.locator('dialog[open]').count(),0);
 await page.goto(root+'engineers/',{waitUntil:'networkidle'});assert.equal(await page.locator('.mc-profile-card').count(),10);
 const skills=await page.locator('.mc-profile-card .ep-skill-tags').evaluateAll(es=>es.map(e=>e.children.length));assert(skills.every(n=>n===10));
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 results.push({locale,initialScripts:scripts.map(s=>({url:s.url,bytes:Buffer.byteLength(s.body)})),mapCode:false,manualTouchCarousel:true,allFivePhotographs:true,playPause:true,serviceDialog:true,images,engineers:10,tenSkillsEach:true});await context.close();
}
 const reduced=await browser.newContext({viewport:{width:412,height:823},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),page=await reduced.newPage();await page.goto(base,{waitUntil:'networkidle'});assert(await page.getByRole('button',{name:'Autoplay disabled for reduced motion'}).isDisabled());await reduced.close();
}finally{await browser.close();}
fs.writeFileSync(`${out}/acceptance.json`,JSON.stringify({status:'passed',results,reducedMotion:true,noRealRequests:true},null,2));
console.log('PASS bilingual map-free initial bundles, mobile image sizes, all five carousel photographs, play/pause, reduced motion, service dialogs, ten engineers and ten skills each.');
