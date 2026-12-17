import fs from 'node:fs';
import assert from 'node:assert/strict';
import {parseEnv} from 'node:util';
import {createRequire} from 'node:module';
const all=process.argv.includes('--all'),base='http://127.0.0.1:3103',out=all?'verification/final-release/cms-all-previews':'verification/predeployment/cms-readonly';fs.mkdirSync(out,{recursive:true});
const {articles}=JSON.parse(fs.readFileSync('30-bilingual-articles.json','utf8'));
const env=parseEnv(fs.readFileSync('.env.local','utf8'));
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const result={checkedAt:new Date().toISOString(),status:'running',scope:'Read-only actual30-draft manager after owner rebuild; no article write or approval',screenshots:[],javascriptErrors:0,hydrationErrors:0,httpDraft404:0};
let browser,context,stage='owner-started server connection';
try{
 browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});context=await browser.newContext();const page=await context.newPage();
 page.on('pageerror',()=>result.javascriptErrors++);page.on('console',m=>{if(['warning','error'].includes(m.type())&&/hydrat|server rendered|did not match/i.test(m.text()))result.hydrationErrors++;});
 await page.route('**/api/editorial/articles/**',r=>r.request().method()==='POST'?r.abort():r.continue());
 async function shot(name){assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)));await page.screenshot({path:`${out}/${name}.png`,fullPage:true,mask:[page.getByLabel('Administrator key',{exact:true})]});result.screenshots.push(name+'.png');}
 stage='updated manager and thirty draft records';
 await page.setViewportSize({width:1440,height:1000});assert.equal((await page.goto(base+'/admin/blog/',{waitUntil:'networkidle'})).status(),200);
 await page.getByLabel('Administrator key',{exact:true}).fill(env.BLOG_ADMIN_SECRET);const loginResponse=page.waitForResponse(r=>r.url().endsWith('/api/editorial/session/')&&r.request().method()==='POST');await page.getByRole('button',{name:'Sign in',exact:true}).click();result.loginHTTP=(await loginResponse).status();assert.equal(result.loginHTTP,200,'Administrator session response');await page.getByRole('button',{name:'Create article',exact:true}).waitFor();
 const response=await context.request.get(base+'/api/editorial/articles/');assert.equal(response.status(),200);const store=await response.json();
 assert.equal(store.payload.articles.length,30);assert(store.payload.articles.every(a=>a.status==='draft'&&a.publishAt===''&&!a.approvalDigest));
 assert.equal(await page.locator('.editorial li').count(),30);assert((await page.locator('body').innerText()).includes('Not scheduled'),'Rebuild required for updated empty-date display');assert(!(await page.locator('body').innerText()).includes('Invalid Date'));
 await shot('thirty-unscheduled-drafts');
 await page.getByRole('button',{name:'Select first seven drafts',exact:true}).click();assert.equal(await page.locator('.editorial li input:checked').count(),7);
 await page.getByRole('button',{name:'Select all drafts',exact:true}).click();assert.equal(await page.locator('.editorial li input:checked').count(),30);
 await page.getByRole('button',{name:'Clear selection',exact:true}).click();assert.equal(await page.locator('.editorial li input:checked').count(),0);
 stage='image alternative text and bilingual contextual previews';
 for(const index of all?articles.map((_,i)=>i):[0,10,29]){
  const a=articles[index];stage=`article ${index+1} editor selection`;await page.locator('.editorial li').filter({hasText:a.en.title}).getByRole('button',{name:'Edit / preview',exact:true}).click();
  if(await page.getByRole('button',{name:/Editing Korean/}).count())await page.getByRole('button',{name:/Editing Korean/}).click();
  for(const locale of ['en','ko']){
   if(locale==='ko')await page.getByRole('button',{name:/Editing English/}).click();
   stage=`article ${index+1} ${locale} metadata`;assert.equal(await page.getByLabel('Image alternative text',{exact:true}).inputValue(),a[locale].imageAlt);
   assert.equal(await page.getByLabel('SEO title',{exact:true}).inputValue(),a[locale].seoTitle);
   assert.equal(await page.locator('label').filter({hasText:/^Meta description/}).locator('textarea').inputValue(),a[locale].metaDescription);
   stage=`article ${index+1} ${locale} private preview`;await page.getByRole('button',{name:'Preview unsaved article',exact:true}).click();
   const preview=page.locator('main article');assert((await preview.innerText()).includes(a[locale].title));assert(!/\[[^\]]+\]\(\//.test(await preview.innerText()),'Context links must render, not raw Markdown');
   assert(await preview.locator(`a[href^='${locale==='ko'?'/ko/':'/'}']`).count()>2);await shot(`${index+1}-${locale}-private-preview`);await page.getByRole('button',{name:'Return to editor',exact:true}).click();
  }
 }
 await page.setViewportSize({width:390,height:844});await shot('mobile-editor-no-overflow');
 stage='all original and new draft routes stay private';
 for(const a of articles)for(const prefix of ['','/ko']){const r=await context.request.get(`${base}${prefix}/blog/${a.slug}/`);assert.equal(r.status(),404);result.httpDraft404++;}
 for(const prefix of ['','/ko']){const r=await context.request.get(base+prefix+'/blog/');assert.equal(r.status(),200);const html=await r.text();assert(!articles.some(a=>html.includes(`href="${prefix}/blog/${a.slug}/"`)));}
 const xml=await context.request.get(base+'/sitemap.xml');assert.equal(xml.status(),200);assert(!(await xml.text()).includes('<url>'));
 const after=await (await context.request.get(base+'/api/editorial/articles/')).json();assert.equal(after.revision,store.revision);assert.equal(JSON.stringify(after.payload),JSON.stringify(store.payload));
 result.databaseRevisionUnchanged=true;assert.equal(result.javascriptErrors,0);assert.equal(result.hydrationErrors,0);result.status='passed';
}catch(error){result.status='failed';result.failedStage=stage;let message=String(error.message);for(const value of Object.values(env))if(value&&value.length>6)message=message.split(value).join('[redacted]');result.diagnostic=message.slice(0,1800);process.exitCode=1;}
finally{
 if(context)await context.request.delete(base+'/api/editorial/session/',{headers:{Origin:base}}).catch(()=>{});if(browser)await browser.close();
 fs.writeFileSync(`${out}/results.json`,JSON.stringify(result,null,2)+'\n');
 fs.writeFileSync(`${out}/gallery.html`,`<!doctype html><meta charset="utf-8"><h1>Actual30-draft administrator review</h1><p>Read-only focused acceptance: ${result.status}</p>${result.screenshots.map(s=>`<h2>${s}</h2><a href="${s}"><img style="max-width:100%;width:900px" alt="${s}" src="${s}"></a>`).join('')}`);
 console.log(`Focused30-draft UI acceptance: ${result.status}; ${result.httpDraft404} private404 routes; ${result.screenshots.length} screenshots; no article writes.`);
}
