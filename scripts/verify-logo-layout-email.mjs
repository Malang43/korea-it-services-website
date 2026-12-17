import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),out='verification/official-branding',base='http://127.0.0.1:3103',asset='/images/brand/onsiteitdesk-logo.png';
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const result={status:'running',scope:'Read-only actual local website and offline mocked email layout; no real message sent',website:[],email:[],screenshots:[]};let stage='connection';
try{
 const page=await browser.newPage();
 for(const url of ['/','/ko/','/services/network-infrastructure/','/ko/services/network-infrastructure/'])for(const width of [1440,390]){
  stage=url+':'+width;await page.setViewportSize({width,height:width===390?844:1000});assert.equal((await page.goto(base+url,{waitUntil:'networkidle'})).status(),200);
  const marks=await page.locator('.ep-brand svg').evaluateAll(nodes=>nodes.map(svg=>{const image=svg.querySelector('image'),rect=svg.getBoundingClientRect();return {width:rect.width,height:rect.height,source:image?.getAttribute('href'),aspect:image?.getAttribute('preserveAspectRatio')};}));
  assert(marks.length>=2);for(const m of marks){assert.equal(m.source,asset);assert.equal(m.width,m.height);assert.equal(m.width,width===390?30:36);assert.equal(m.aspect,'xMidYMid meet');}
  assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)));
  result.website.push({url,viewport:width,marks});
  if(url==='/'||url==='/ko/'){
   const locale=url==='/'?'en':'ko';
   for(const [position,selector]of [['header','header .ep-brand'],['footer','.ep-footer-details .ep-brand']]){
    const target=page.locator(selector).first();await target.scrollIntoViewIfNeeded();const box=await target.boundingBox();assert(box);const file=`${locale}-${width}-${position}-logo.png`;await target.screenshot({path:out+'/'+file});result.screenshots.push(file);
   }
  }
 }
 await page.route('https://onsiteitdesk.com/**',route=>new URL(route.request().url()).pathname===asset?route.fulfill({status:200,contentType:'image/png',body:fs.readFileSync('public'+asset)}):route.abort());
 for(const file of fs.readdirSync('verification/email-previews').filter(f=>f.endsWith('.html')))for(const width of [800,390]){
  stage=file+':'+width;await page.setViewportSize({width,height:900});await page.goto(pathToFileURL(path.resolve('verification/email-previews',file)).href,{waitUntil:'networkidle'});
  const image=page.locator(`img[src="https://onsiteitdesk.com${asset}"]`);assert.equal(await image.count(),1);
  const dimensions=await image.evaluate(img=>{const b=img.getBoundingClientRect();return {width:b.width,height:b.height,naturalWidth:img.naturalWidth,naturalHeight:img.naturalHeight,complete:img.complete};});assert(dimensions.complete);assert.equal(dimensions.width,64);assert.equal(dimensions.height,64);assert.equal(dimensions.naturalWidth,512);assert.equal(dimensions.naturalHeight,512);
  assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)));result.email.push({file,viewport:width,...dimensions});
  if(/^booking-customer-(en|ko)\.html$/.test(file)){const name=file.replace('.html',`-${width}.png`);await page.screenshot({path:out+'/'+name});result.screenshots.push(name);}
 }
 result.status='passed';
}catch(error){result.status='failed';result.stage=stage;result.error=error.name;result.diagnostic=String(error.message).slice(0,700);process.exitCode=1;}
finally{await browser.close();fs.writeFileSync(out+'/layout-email.json',JSON.stringify(result,null,2)+'\n');fs.writeFileSync(out+'/layout-gallery.html','<!doctype html><meta charset="utf-8"><h1>Official logo size and email review</h1><p>Actual local website crops and mocked email previews. No real email.</p>'+result.screenshots.map(s=>`<h2>${s}</h2><a href="${s}"><img style="max-width:100%" src="${s}" alt="${s}"></a>`).join(''));}
console.log(`Logo layout/email: ${result.status}; ${result.website.length} website viewport checks; ${result.email.length} mocked email viewport checks; ${result.screenshots.length} screenshots.`);
