import {assertDevelopmentMutationAllowed} from './cms-target-guard.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {parseEnv} from 'node:util';
import {randomUUID} from 'node:crypto';
import {loadTypeScript} from './test-loader.mjs';

// Connect only to a preview already started by the owner. This script never starts a server.
const base=process.env.AUDIT_BASE||'http://127.0.0.1:3103';
assert.equal(new URL(base).origin,'http://127.0.0.1:3103');
const local=parseEnv(fs.readFileSync('.env.local','utf8'));
assertDevelopmentMutationAllowed(local);
for(const name of ['SUPABASE_URL','SUPABASE_SECRET_KEY','SUPABASE_SERVICE_ROLE_KEY','CMS_TEST_PROJECT_REF','CMS_ENVIRONMENT','CMS_PROVIDER'])if(local[name]!==undefined)process.env[name]=local[name];
assert.equal(local.CMS_ENVIRONMENT,'development');
assert.equal(local.CMS_TEST_PROJECT_REF,new URL(local.SUPABASE_URL).hostname.split('.')[0]);
assert.equal(local.CMS_PROVIDER,'supabase');
assert((local.BLOG_ADMIN_SECRET||'').length>=32,'Configure the private administrator key first');
const {readEditorialStore,writeEditorialStore}=loadTypeScript('src/lib/editorial-store.ts');
const {sitemapEntries}=loadTypeScript('src/lib/sitemap-entries.ts');
const require=createRequire(import.meta.url);
const {chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const out='verification/seo-2026-12-15/cms-browser';fs.mkdirSync(out,{recursive:true});
const ledger={checkedAt:new Date().toISOString(),status:'running',checks:[],screenshots:[],http:[],javascriptErrors:0,hydrationErrors:0,scope:'Owner-started local production-mode Next server and actual development Supabase; no Netlify deployment'};
const buildBefore=fs.readFileSync('.next/BUILD_ID','utf8');
const prefix=`ui-acceptance-${randomUUID().slice(0,8)}`;
const snapshot=await readEditorialStore();
assert.equal(snapshot.payload.articles.length,JSON.parse(fs.readFileSync('content/articles.json','utf8')).length,'Start from the restored editorial draft collection');
assert(snapshot.payload.articles.every(a=>a.status==='draft'&&!a.approvalDigest));
let browser,context,page,stage='connecting to owner preview',changed=false;
const check=name=>{ledger.checks.push(name);console.log(`PASS ${name}`);};
async function shot(name){await page.screenshot({path:`${out}/${name}.png`,fullPage:true,mask:[page.getByLabel('Administrator key',{exact:true})]});ledger.screenshots.push(`${name}.png`);}
async function uiMutation(action){const response=page.waitForResponse(r=>r.url()===`${base}/api/editorial/articles/`&&r.request().method()==='POST');await action();const r=await response;assert.equal(r.status(),200,'Editor mutation failed');changed=true;await page.waitForFunction(()=>document.querySelector('[role=status]')?.textContent?.startsWith('Saved.')||document.querySelector('[role=status]')?.textContent?.startsWith('Imported as'));return r.json();}
function queueItem(slug){return page.locator('section').filter({has:page.getByRole('heading',{name:'Publication queue',exact:true})}).locator('li').filter({hasText:slug});}
async function selectOnly(slugs){for(const box of await page.locator('section').filter({has:page.getByRole('heading',{name:'Publication queue',exact:true})}).getByRole('checkbox').all())await box.uncheck();for(const slug of slugs)await queueItem(slug).getByRole('checkbox').check();}
async function http(path,expected){const r=await context.request.get(base+path);ledger.http.push({path,status:r.status(),at:new Date().toISOString()});assert.equal(r.status(),expected,`HTTP ${path}`);const html=await r.text();for(const name of ['SUPABASE_SECRET_KEY','SUPABASE_SERVICE_ROLE_KEY','BLOG_ADMIN_SECRET'])if(local[name])assert(!html.includes(local[name]),'Public response must not contain a server credential');return html;}
async function absent(slug){for(const locale of ['en','ko']){const p=locale==='ko'?'/ko':'';await http(`${p}/blog/${slug}/`,404);assert(!(await http(`${p}/blog/`,200)).includes(`href="${p}/blog/${slug}/"`));}}
async function createThroughForm(a){
 await page.getByRole('button',{name:'Create article',exact:true}).click();
 for(const [name,value]of [['URL slug',a.slug],['Author / editorial organization',a.author],['Category',a.category],['Proposed publication instant (ISO date/time with offset)',a.publishAt]])await page.getByLabel(name,{exact:true}).fill(value);
 await page.getByLabel('Associated featured image').selectOption(a.image);
 for(const lang of ['en','ko']){
  if(lang==='ko')await page.getByRole('button',{name:/Editing English/}).click();
  for(const [name,value]of [['Title',a[lang].title],['Introduction',a[lang].description],['Primary keyword',a[lang].primaryKeyword],['Secondary keywords (comma separated)',a[lang].secondaryKeywords.join(', ')],['SEO title',a[lang].seoTitle],['Meta description',a[lang].metaDescription]])await page.getByLabel(name,{exact:true}).fill(value);
  for(let i=0;i<a[lang].sections.length;i++){
   if(await page.getByRole('group',{name:`Section ${i+1}`,exact:true}).count()===0)await page.getByRole('button',{name:'Add section',exact:true}).click();
   const field=page.getByRole('group',{name:`Section ${i+1}`,exact:true});await field.getByLabel('Heading',{exact:true}).fill(a[lang].sections[i].heading);await field.getByLabel('Paragraphs (one per line)',{exact:true}).fill(a[lang].sections[i].paragraphs.join('\n'));
  }
  await page.getByRole('button',{name:'Preview unsaved article',exact:true}).click();assert((await page.locator('main article').innerText()).includes(a[lang].title));await shot(`private-preview-${lang}`);await page.getByRole('button',{name:'Return to editor',exact:true}).click();
 }
 // Select existing approved references without guessing labels or identifiers.
 await page.getByRole('group',{name:'Related services',exact:true}).getByRole('checkbox').first().check();
 await page.getByRole('group',{name:'Related approved engineers',exact:true}).getByRole('checkbox').first().check();
 for(const source of a.sources){await page.getByRole('button',{name:'Add reference',exact:true}).click();await page.getByLabel('Reference title',{exact:true}).last().fill(source.title);await page.getByLabel('HTTPS URL',{exact:true}).last().fill(source.url);}
 return uiMutation(()=>page.getByRole('button',{name:'Save as draft / withdraw publication',exact:true}).click());
}
try{
 await fetch(base+'/admin/blog/',{signal:AbortSignal.timeout(5000)});
 browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
 context=await browser.newContext();page=await context.newPage();
 page.on('pageerror',()=>ledger.javascriptErrors++);page.on('console',m=>{if(['warning','error'].includes(m.type())&&/hydrat|server rendered|did not match/i.test(m.text()))ledger.hydrationErrors++;});
 await page.route('**/api/contact/**',route=>route.abort());
 stage='administrator authentication';
 assert.equal((await context.request.get(base+'/api/editorial/articles/')).status(),401);
 assert.equal((await context.request.post(base+'/api/editorial/session/',{headers:{Origin:base},data:{secret:'deliberately-invalid-test-key'}})).status(),401);
 assert.equal((await page.goto(base+'/admin/blog/')).status(),200);await shot('admin-sign-in');
 await page.getByLabel('Administrator key',{exact:true}).fill(local.BLOG_ADMIN_SECRET);
 await page.getByRole('button',{name:'Sign in',exact:true}).click();await page.getByRole('button',{name:'Create article',exact:true}).waitFor();
 const cookies=await context.cookies();const cookie=cookies.find(c=>c.name==='oit_editor');assert(cookie?.httpOnly&&cookie.sameSite==='Strict');
 assert.equal((await context.request.post(base+'/api/editorial/articles/',{headers:{Origin:'https://invalid.example'},data:{action:'schedule'}})).status(),403);
 const privateResponse=await context.request.get(base+'/api/editorial/articles/');assert.match(privateResponse.headers()['cache-control'],/no-store/);
 await shot('admin-original-drafts');check('Actual UI sign-in; wrong-key/unauthenticated/cross-origin denial; HttpOnly Strict cookie and private no-store response');
 stage='actual UI bilingual creation and previews';
 const seed=structuredClone(snapshot.payload.articles[0]);seed.slug=`${prefix}-00`;seed.category='Technical Guides';seed.en.title=seed.slug+' EN';seed.ko.title=seed.slug+' KO';seed.publishAt='2099-01-01T00:00:00Z';seed.status='draft';
 let current=await createThroughForm(seed);check('Actual create form, EN/KO fields, SEO, image/reference association, unsaved bilingual previews and draft persistence');
 await absent(seed.slug);for(const a of snapshot.payload.articles)await http(`/blog/${a.slug}/`,404);check('Original unapproved drafts and newly created draft remain HTTP404');
 stage='actual UI editing and batch import';
 await queueItem(seed.slug).getByRole('button',{name:'Edit / preview',exact:true}).click();
 await page.getByLabel('Title',{exact:true}).fill(seed.ko.title+' edited');current=await uiMutation(()=>page.getByRole('button',{name:'Save as draft / withdraw publication',exact:true}).click());
 assert.equal(current.payload.articles.find(a=>a.slug===seed.slug).ko.title,seed.ko.title+' edited');
 const copies=Array.from({length:29},(_,i)=>({...structuredClone(seed),slug:`${prefix}-${String(i+1).padStart(2,'0')}`,en:{...seed.en,title:`${prefix}-${String(i+1).padStart(2,'0')} EN`},ko:{...seed.ko,title:`${prefix}-${String(i+1).padStart(2,'0')} KO`}}));
 current=await uiMutation(()=>page.getByLabel('Article JSON file',{exact:true}).setInputFiles({name:'synthetic-articles.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({articles:copies}))}));
 const slugs=[seed.slug,...copies.map(a=>a.slug)];assert.equal(current.payload.articles.filter(a=>slugs.includes(a.slug)).length,30);check('Actual UI edit and JSON batch import of 29 additional synthetic bilingual drafts');
 stage='actual seven and thirty scheduling';
 await selectOnly(slugs.slice(0,7));await page.getByLabel('First publication date',{exact:true}).fill('2099-01-01');
 current=await uiMutation(()=>page.getByRole('button',{name:'Approve and schedule one per day',exact:true}).click());assert.equal(current.payload.articles.filter(a=>slugs.includes(a.slug)&&a.status==='approved').length,7);
 await selectOnly(slugs);current=await uiMutation(()=>page.getByRole('button',{name:'Approve and schedule one per day',exact:true}).click());assert.equal(current.payload.articles.filter(a=>slugs.includes(a.slug)&&a.status==='approved').length,30);await shot('admin-thirty-scheduled');await absent(seed.slug);check('Actual UI seven/thirty daily queues and HTTP future-article privacy');
 stage='wall-clock scheduled publication and warm cache';
 await selectOnly([seed.slug]);
 const due=Math.ceil((Date.now()+65000)/60000)*60000,seoul=new Date(due+9*3600000).toISOString();
 await page.getByLabel('Time zone',{exact:true}).fill('Asia/Seoul');await page.getByLabel('Daily publication time',{exact:true}).fill(seoul.slice(11,16));await page.getByLabel('First publication date',{exact:true}).fill(seoul.slice(0,10));
 current=await uiMutation(()=>page.getByRole('button',{name:'Approve and schedule one per day',exact:true}).click());assert.equal(Date.parse(current.payload.articles.find(a=>a.slug===seed.slug).publishAt),due);
 ledger.scheduledFor={utc:new Date(due).toISOString(),seoul:seoul.slice(0,19)+'+09:00'};
 await absent(seed.slug);await http('/sitemap.xml',200);check('Scheduled article is HTTP404 and absent from warmed bilingual hubs before its real due time');
 console.log('WAITING for the real scheduled instant; server/build stays unchanged.');
 while(Date.now()<due+300)await new Promise(resolve=>setTimeout(resolve,Math.min(1000,due+300-Date.now())));
 for(const locale of ['en','ko']){
  const p=locale==='ko'?'/ko':'';
  const html=await http(`${p}/blog/${seed.slug}/`,200);assert(html.includes(seed.slug));
  assert((await http(`${p}/blog/`,200)).includes(`href="${p}/blog/${seed.slug}/"`));
  assert((await http(`${p}/blog/?category=Technical%20Guides`,200)).includes(`href="${p}/blog/${seed.slug}/"`));
  assert((await http(`${p}/blog/?q=${prefix}`,200)).includes(`href="${p}/blog/${seed.slug}/"`));
 }
 ledger.firstObservedPublishedAt=new Date().toISOString();
 const published=(await readEditorialStore()).payload.articles.filter(a=>a.slug===seed.slug);assert(sitemapEntries(true,true,published).some(e=>e.url.endsWith(`/blog/${seed.slug}/`)));
 const xml=await http('/sitemap.xml',200);assert(!xml.includes('<url>'),'Local indexing safeguard must remain closed');
 check('Real wall-clock publication on warmed Next server without rebuild/restart/deployment; EN/KO article, hub, category, search and real-data sitemap eligibility; local XML remains gated');
 stage='browser navigation hydration and mobile';
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:900});
  for(const path of ['/admin/blog/','/blog/','/ko/blog/',`/blog/${seed.slug}/`,`/ko/blog/${seed.slug}/`]){
   const r=await page.goto(base+path,{waitUntil:'networkidle'});assert.equal(r.status(),200);assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)),'Horizontal overflow');await shot(`${width}-${path.replaceAll('/','-')}`);
  }
 }
 await page.goto(base+'/blog/');await page.getByLabel('Search resources',{exact:true}).fill(prefix);await Promise.all([page.waitForURL(/q=/),page.getByRole('button',{name:'Search',exact:true}).click()]);await page.locator(`a[href='/blog/${seed.slug}/']`).first().click();await page.waitForURL(`**/blog/${seed.slug}/`);check('Actual hydrated EN/KO navigation, browser search-to-article flow and desktop/mobile screenshots with no overflow');
 stage='warm-cache withdrawal through editor';
 await page.goto(base+'/admin/blog/');await page.getByLabel('Administrator key',{exact:true}).fill(local.BLOG_ADMIN_SECRET);await page.getByRole('button',{name:'Sign in',exact:true}).click();await page.getByRole('button',{name:'Create article',exact:true}).waitFor();
 await queueItem(seed.slug).getByRole('button',{name:'Edit / preview',exact:true}).click();await uiMutation(()=>page.getByRole('button',{name:'Save as draft / withdraw publication',exact:true}).click());
 await absent(seed.slug);check('Actual UI draft withdrawal immediately invalidates warmed Next article/hub collection');
 assert.equal(fs.readFileSync('.next/BUILD_ID','utf8'),buildBefore);ledger.buildUnchanged=true;
 assert.equal(ledger.javascriptErrors,0);assert.equal(ledger.hydrationErrors,0);check('No observed browser JavaScript/hydration errors; build identity unchanged');
 ledger.status='passed';
}catch(error){
 ledger.status='failed';ledger.failedStage=stage;process.exitCode=1;
 // Redact every configured credential before retaining a bounded local diagnostic.
 let diagnostic=String(error?.message||'Unknown failure');
 for(const [name,value]of Object.entries(local))if(/KEY|SECRET|TOKEN/.test(name)&&value)diagnostic=diagnostic.replaceAll(value,'[redacted]');
 ledger.diagnostic=diagnostic.slice(0,1800);
 if(page)try{await shot('failure-state');}catch{}
 console.log(`FAIL during ${stage}; sanitized diagnostic retained in the local ledger.`);
}
finally{
 if(changed){try{
  const now=await readEditorialStore();const originals=now.payload.articles.filter(a=>!a.slug.startsWith(prefix));
  const unchanged=JSON.stringify(originals)===JSON.stringify(snapshot.payload.articles);
  const payload={articles:originals,schedule:snapshot.payload.schedule};
  await writeEditorialStore(now.revision,payload);
  if(context){const latest=await readEditorialStore();const r=await context.request.post(base+'/api/editorial/articles/',{headers:{Origin:base},data:{action:'schedule',revision:latest.revision,schedule:snapshot.payload.schedule}});assert.equal(r.status(),200);}
  const restored=await readEditorialStore();assert(!restored.payload.articles.some(a=>a.slug.startsWith(prefix)));
  ledger.restoration={originalArticlesUnchanged:unchanged,articleCount:restored.payload.articles.length,allDrafts:restored.payload.articles.every(a=>a.status==='draft'&&!a.approvalDigest),testRecordsRemaining:0};
  check('Synthetic records removed with revision guard, original schedule restored and Next tag expired');
 }catch{ledger.status='cleanup requires review';ledger.cleanupPrefix=prefix;process.exitCode=1;}}
 if(context){try{await context.request.delete(base+'/api/editorial/session/',{headers:{Origin:base}});assert.equal((await context.request.get(base+'/api/editorial/articles/')).status(),401);check('Logout revokes browser access to private API');}catch{ledger.status='logout check failed';process.exitCode=1;}}
 if(browser)await browser.close();
 fs.writeFileSync(`${out}/results.json`,JSON.stringify(ledger,null,2)+'\n');
 fs.writeFileSync(`${out}/gallery.html`,`<!doctype html><meta charset="utf-8"><title>Actual local CMS acceptance</title><h1>Actual local CMS interface</h1><p>Status: ${ledger.status}. Synthetic development articles only.</p>${ledger.screenshots.map(s=>`<h2>${s}</h2><a href="${s}"><img style="max-width:100%;width:900px" alt="${s}" src="${s}"></a>`).join('')}`);
 console.log(`CMS browser acceptance: ${ledger.status}. Sanitized evidence: ${out}/results.json`);
}
