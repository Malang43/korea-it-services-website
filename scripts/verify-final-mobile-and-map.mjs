import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {loadTypeScript as load} from './test-loader.mjs';
const require=createRequire(import.meta.url),{chromium,devices}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const {publishedEngineers}=load('src/lib/engineers.ts'),{regions}=load('src/lib/coverage.ts');
const base=process.env.UX_BASE_URL||'http://127.0.0.1:3106',out='verification/performance-final/mobile';fs.mkdirSync(out,{recursive:true});
const before=process.argv.includes('--before'),browser=await chromium.launch({executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const results=[],cityResults=[],networkResults=[],errors=[];
const measurements=()=>({width:innerWidth,documentWidth:document.documentElement.scrollWidth,visualWidth:visualViewport.width,scale:visualViewport.scale,dpr:devicePixelRatio,touch:navigator.maxTouchPoints,userAgent:navigator.userAgent,viewport:[...document.querySelectorAll('meta[name=viewport]')].map(e=>e.content),headingSize:getComputedStyle(document.querySelector('h1')).fontSize,bodySize:getComputedStyle(document.body).fontSize});
try{
 for(const locale of ['en','ko']) {
  const context=await browser.newContext({...devices['Pixel 7']}),page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  for(const width of [360,390,430]) {
   await page.setViewportSize({width,height:844});
   const requested=[];page.on('request',record);function record(request){requested.push({url:request.url(),type:request.resourceType()});}
   await page.goto(`${before?'https://onsiteitdesk.com':base}/${locale==='ko'?'ko/':''}`,{waitUntil:'networkidle',timeout:90000});
   const data=await page.evaluate(measurements);assert.equal(data.documentWidth,width);assert.equal(data.viewport.length,1);assert.equal(data.scale,1);assert(!/maximum-scale=1|user-scalable=no/.test(data.viewport[0]));
   results.push({locale,width,stage:before?'production-before':'local-after',...data});
   await page.screenshot({path:`${out}/${before?'before':'after'}-${locale}-${width}-device.png`,animations:'disabled'});
   if(!before){
    const initialTiles=requested.filter(x=>new URL(x.url).hostname==='tile.openstreetmap.org');assert.equal(initialTiles.length,0,'Map tiles must not load on initial mobile homepage');
    const initialJs=new Set(requested.filter(x=>x.type==='script').map(x=>x.url));
    await page.locator('#coverage').scrollIntoViewIfNeeded();await page.locator('.leaflet-marker-icon').first().waitFor();await page.waitForTimeout(400);
    const deferredScripts=requested.filter(x=>x.type==='script'&&!initialJs.has(x.url));
    assert(deferredScripts.length>0,'Map library should be deferred until coverage approaches viewport');
    assert(requested.some(x=>new URL(x.url).hostname==='tile.openstreetmap.org'),'Tiles should load after scrolling');
    networkResults.push({locale,width,initialTileRequests:initialTiles.length,tileRequestsAfterScroll:requested.filter(x=>new URL(x.url).hostname==='tile.openstreetmap.org').length,deferredScripts});
    await page.locator('.ep-service-card').last().scrollIntoViewIfNeeded();
    const boundary=await page.evaluate(()=>({last:document.querySelector('.ep-service-card:last-child').getBoundingClientRect().bottom,next:document.querySelector('#coverage').getBoundingClientRect().top}));
    assert(boundary.next>=boundary.last-1,'Coverage must follow the rendered service grid without overlap');
    if(width===390){
     await page.locator('.kt-korea-map').screenshot({path:`${out}/map-${locale}.png`});
     for(const [city,label] of regions.filter(r=>r[0]!=='Other South Korean regions')){
      await page.locator('.kt-region-list').getByRole('button',{name:locale==='ko'?label:city,exact:true}).click();
      assert.equal(await page.locator('.kt-region-detail h3').innerText(),locale==='ko'?label:city);
      const expected=publishedEngineers.filter(e=>e.locationConfirmed&&e.regions.includes(city)).map(e=>e.id).sort();
      const displayed=await page.locator('.geo-engineers a').evaluateAll(es=>es.map(e=>e.getAttribute('href').split('/').filter(Boolean).at(-1)).sort());
      assert.deepEqual(displayed,expected,city+' engineer selection');cityResults.push({locale,city,engineers:displayed});
     }
     const marker=page.locator('.leaflet-marker-icon').first();await marker.focus();await page.keyboard.press('Enter');assert.equal(await marker.getAttribute('aria-pressed'),'true');
     await page.locator('.leaflet-control-zoom-in').click();
     await page.locator('.emergency-support').scrollIntoViewIfNeeded();
     for(const [selector,href] of [['.emergency-phone','tel:+821064920015'],['.emergency-actions .whatsapp-button','https://wa.me/821064920015'],['.emergency-email','mailto:info@onsiteitdesk.com'],['.emergency-actions a[href*="book-engineer"]',`${locale==='ko'?'/ko':''}/book-engineer/`],['.emergency-actions a[href*="get-quotation"]',`${locale==='ko'?'/ko':''}/get-quotation/`]])assert.equal(await page.locator(selector).getAttribute('href'),href);
     await page.locator('.emergency-support').screenshot({path:`${out}/emergency-${locale}.png`});
    }
   }
   await page.screenshot({path:`${out}/${before?'before':'after'}-${locale}-${width}-full.png`,fullPage:true,animations:'disabled',timeout:120000,scale:'css',style:'*{content-visibility:visible!important}'});
   page.off('request',record);
  }
  await context.close();
 }
 if(!before)for(const [name,ua] of [['google-app',devices['Pixel 7'].userAgent+' GSA/16.0.0'],['webview','Mozilla/5.0 (Linux; Android 14; Pixel 7 Build/UP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/153.0.0.0 Mobile Safari/537.36']]){
  const context=await browser.newContext({...devices['Pixel 7'],userAgent:ua,viewport:{width:390,height:844}}),page=await context.newPage();
  for(const locale of ['en','ko']){await page.goto(`${base}/${locale==='ko'?'ko/':''}`,{waitUntil:'load'});const data=await page.evaluate(measurements);assert.equal(data.documentWidth,390);assert.equal(data.width,390);results.push({locale,configuration:name+' UA simulation',...data});await page.screenshot({path:`${out}/${name}-${locale}.png`});}
  await context.close();
 }
}finally{await browser.close();fs.writeFileSync(`${out}/${before?'before':'after'}-results.json`,JSON.stringify({scope:'Actual browser renders using Android/touch/native DPR emulation. Not physical-device testing or real embedded Google App/WebView execution. Full-page captures use CSS-pixel scale and paint offscreen content; Lighthouse is separate and unmodified.',ownerConfirmedOriginalCause:'Desktop site was enabled in the Android browser; owner confirmed this was not a website defect.',results,cityResults,networkResults,errors},null,2));}
assert.equal(errors.length,0,JSON.stringify(errors));console.log(`${before?'Before':'After'}: ${results.length} mobile renders; ${cityResults.length} city/engineer matches; ${networkResults.length} map-loading checks.`);
