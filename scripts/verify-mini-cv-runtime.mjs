import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {loadTypeScript as load} from './test-loader.mjs';
const {publishedEngineers}=load('src/lib/engineers.ts'),{platformServices}=load('src/lib/platform-catalog.ts');
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),base='http://127.0.0.1:3103',out='verification/mini-cv/runtime';fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`}),result={status:'running',scope:'Owner-started local Next server; read-only profiles/services; no administrator session or database mutation',http200:0,javascriptErrors:0,hydrationErrors:0,screenshots:[]};
let stage='owner-started server connection';
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 page.on('pageerror',()=>result.javascriptErrors++);page.on('console',m=>{if(['warning','error'].includes(m.type())&&/hydrat|server rendered|did not match/i.test(m.text()))result.hydrationErrors++;});
 const routes=[...publishedEngineers.map(e=>({slug:'engineers/'+e.id,engineer:e})),...Array.from(new Set(platformServices.map(s=>s.slug))).map(slug=>({slug:'services/'+slug}))];
 for(const locale of ['en','ko'])for(const route of routes.filter(r=>!process.argv.includes('--engineers-only')||r.engineer)){
  const url=(locale==='ko'?'/ko':'')+'/'+route.slug+'/';stage=url;
  const response=await page.goto(base+url,{waitUntil:'networkidle'});assert.equal(response.status(),200);result.http200++;
  assert.equal(await page.locator('main h1').count(),1);assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://onsiteitdesk.com'+url);
  assert(await page.locator('link[hreflang="en"]').count());assert(await page.locator('link[hreflang="ko"]').count());
  assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)));
  if(route.engineer){
   assert(await page.locator('.cv-header').innerText().then(t=>t.includes(route.engineer.displayName)));
   assert(await page.locator('.cv-header img').count());
   assert(await page.locator('.cv-panel').first().getByRole('link',{name:locale==='ko'?'이 엔지니어 예약':'Book This Engineer',exact:true}).count());
   assert(await page.locator('.cv-panel').filter({hasText:locale==='ko'?'전문 요약':'Professional summary'}).count());
   const json=(await page.locator('main script[type="application/ld+json"]').allTextContents()).join('');assert(json.includes('ProfilePage'));assert(json.includes('Person'));
  }else{assert(await page.locator('.cv-section-target').count());if(route.slug.endsWith('server-data-center'))assert.equal(await page.locator('#rack-and-stack').count(),1);}
  const name=route.slug.replaceAll('/','--')+'-'+locale;await page.screenshot({path:`${out}/${name}-desktop.png`,fullPage:true});result.screenshots.push(name+'-desktop.png');
  if(route.slug.includes(publishedEngineers[0].id)||route.slug.endsWith('server-data-center')||route.slug.endsWith('network-infrastructure')){
   await page.setViewportSize({width:390,height:844});assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)));await page.screenshot({path:`${out}/${name}-mobile.png`,fullPage:true});result.screenshots.push(name+'-mobile.png');await page.setViewportSize({width:1440,height:1000});
  }
 }
 assert.equal(result.javascriptErrors,0);assert.equal(result.hydrationErrors,0);result.status='passed';
}catch(error){result.status='failed';result.stage=stage;result.error=error.name;result.diagnostic=String(error.message).slice(0,700);process.exitCode=1;}
finally{await browser.close();fs.writeFileSync(out+'/results.json',JSON.stringify(result,null,2)+'\n');fs.writeFileSync(out+'/gallery.html','<!doctype html><meta charset="utf-8"><h1>Actual local runtime screenshots</h1>'+result.screenshots.map(s=>`<p><a href="${s}">${s}</a></p>`).join(''));}
console.log(`Mini-CV local HTTP/browser: ${result.status}; ${result.http200} HTTP200 pages; ${result.screenshots.length} screenshots.`);
