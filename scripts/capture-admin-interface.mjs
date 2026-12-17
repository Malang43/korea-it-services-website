import fs from 'node:fs';
import assert from 'node:assert/strict';
import {parseEnv} from 'node:util';
import {createRequire} from 'node:module';
// Read-only UI review on the existing owner-started server; no database mutations.
const base='http://127.0.0.1:3103',out='verification/seo-2026-12-15/cms-browser';
const local=parseEnv(fs.readFileSync('.env.local','utf8'));
const originals=JSON.parse(fs.readFileSync('content/articles.json','utf8'));
const require=createRequire(import.meta.url);
const {chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const result={checkedAt:new Date().toISOString(),scope:'Read-only actual authenticated editor screenshots; original eight are never saved/approved',status:'running',screenshots:[],javascriptErrors:0,hydrationErrors:0};
let browser,context;
try{
 browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});context=await browser.newContext();const page=await context.newPage();
 page.on('pageerror',()=>result.javascriptErrors++);page.on('console',m=>{if(['warning','error'].includes(m.type())&&/hydrat|server rendered|did not match/i.test(m.text()))result.hydrationErrors++;});
 async function screenshot(name){assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)),'Authenticated editor horizontal overflow');await page.screenshot({path:`${out}/${name}.png`,fullPage:true,mask:[page.getByLabel('Administrator key',{exact:true})]});result.screenshots.push(`${name}.png`);}
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:900});assert.equal((await page.goto(base+'/admin/blog/',{waitUntil:'networkidle'})).status(),200);
  await page.getByLabel('Administrator key',{exact:true}).fill(local.BLOG_ADMIN_SECRET);await page.getByRole('button',{name:'Sign in',exact:true}).click();await page.getByRole('button',{name:'Create article',exact:true}).waitFor();
  await screenshot(`authenticated-queue-${width}`);
  const articles=width===1440?originals:originals.slice(0,1);
  for(const a of articles){
   const li=page.locator('li').filter({hasText:a.en.title});await li.getByRole('button',{name:'Edit / preview',exact:true}).click();
   if(await page.getByRole('button',{name:/Editing Korean/}).count())await page.getByRole('button',{name:/Editing Korean/}).click();
   if(a===articles[0])await screenshot(`authenticated-editor-${width}`);
   for(const locale of ['en','ko']){
    if(locale==='ko')await page.getByRole('button',{name:/Editing English/}).click();
    await page.getByRole('button',{name:'Preview unsaved article',exact:true}).click();
    assert((await page.locator('main article').innerText()).includes(a[locale].title));
    await screenshot(`review-${a.slug}-${locale}-${width}`);
    await page.getByRole('button',{name:'Return to editor',exact:true}).click();
   }
  }
 }
 assert.equal(result.javascriptErrors,0);assert.equal(result.hydrationErrors,0);result.status='passed';
}catch{result.status='failed';process.exitCode=1;}
finally{
 if(context)await context.request.delete(base+'/api/editorial/session/',{headers:{Origin:base}}).catch(()=>{});
 if(browser)await browser.close();
 fs.writeFileSync(`${out}/administrator-review.json`,JSON.stringify(result,null,2)+'\n');
 fs.writeFileSync(`${out}/administrator-gallery.html`,`<!doctype html><meta charset="utf-8"><title>Actual administrator and eight draft reviews</title><h1>Authenticated editor and private bilingual article reviews</h1><p>Read-only actual interface. Status: ${result.status}.</p>${result.screenshots.map(s=>`<h2>${s}</h2><a href="${s}"><img alt="${s}" src="${s}" style="max-width:100%;width:900px"></a>`).join('')}`);
 console.log(`Read-only administrator interface review: ${result.status}; ${result.screenshots.length} screenshots. No draft edits saved.`);
}
