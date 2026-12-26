import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {loadTypeScript as load} from './test-loader.mjs';
const require=createRequire(import.meta.url);
const {chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const {default:AxeBuilder}=require(`${process.env.TEMP}/oit-accessibility/node_modules/@axe-core/playwright`);
const {publishedEngineers}=load('src/lib/engineers.ts');
const {engineerProjectScope}=load('src/content/engineer-project-scope.ts');
const {engineeringGuidance}=load('src/content/engineering-guidance.ts');
const {engineerFaq}=load('src/content/engineer-faq.ts');
const {engineerPresentation}=load('src/lib/engineer-presentation.ts');
const {engineerLanguages,engineerProfileMetadata,engineerRegion}=load('src/lib/engineer-profile-content.ts');
const base=process.env.AUDIT_BASE||'http://127.0.0.1:3103',out='verification/phase2';
fs.mkdirSync(`${out}/after`,{recursive:true});
const result={profiles:[],services:[],directories:[],accessibility:[],responsive:[],blockedPosts:0,consoleErrors:[],status:'running'};
const b=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
try{
 const context=await b.newContext(),p=await context.newPage();
 await p.route('**/api/**',r=>{if(r.request().method()!=='GET'){result.blockedPosts++;return r.abort();}return r.continue();});
 p.on('pageerror',e=>result.consoleErrors.push(e.message));
 const titles=new Set(),descriptions=new Set();
 async function responsive(path,width){await p.setViewportSize({width,height:960});const dimensions=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,view:innerWidth}));assert(dimensions.scroll<=dimensions.view+1,`Overflow ${path} at ${width}: ${JSON.stringify(dimensions)}`);result.responsive.push({path,width,...dimensions});}
 async function axe(path,width){const scan=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();result.accessibility.push({path,width,violations:scan.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});assert.equal(scan.violations.length,0,`Accessibility ${path} ${width}: ${scan.violations.map(v=>v.id).join(', ')}`);}
 for(const locale of ['en','ko'])for(const e of publishedEngineers){
  const prefix=locale==='ko'?'/ko':'',path=`${prefix}/engineers/${e.id}/`,scope=engineerProjectScope[e.id];
  assert.equal(scope.responsibilities.length,3);assert.equal(engineerFaq(e,locale).length,8);
  const response=await fetch(base+path);assert.equal(response.status,200,path);const html=await response.text();
  await p.setViewportSize({width:1440,height:960});await p.goto(base+path,{waitUntil:'networkidle'});
  const raw=await p.evaluate(source=>{const d=new DOMParser().parseFromString(source,'text/html');return {links:[...d.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')),title:d.title,description:d.querySelector('meta[name="description"]')?.content,canonical:d.querySelector('link[rel="canonical"]')?.href,alternates:[...d.querySelectorAll('link[hreflang]')].map(a=>[a.hreflang,a.href]),og:d.querySelector('meta[property="og:image"]')?.content,graph:JSON.parse(d.querySelector('script[type="application/ld+json"]').textContent)['@graph']};},html);
  assert(!titles.has(raw.title));titles.add(raw.title);assert(!descriptions.has(raw.description));descriptions.add(raw.description);
  assert.equal(raw.description,engineerProfileMetadata(e,locale).description,'Rendered metadata uses corrected editorial copy');
  assert(!/engineer support|support engineer support/i.test(raw.description));
  if(locale==='ko'){
   const badNameParticle=new RegExp(`\\b(?:${publishedEngineers.map(profile=>profile.displayName).join('|')})(?:은|는|이|가|을|를|과|와|의|에게)`);
   assert(!badNameParticle.test(html),'No incorrect Latin-name particles in initial HTML');
   assert(!/[은을이가과]\((?:는|를|가|와)\)/.test(html),'No unresolved Korean particle placeholders');
   assert((await p.locator('.pro-cv-classification').innerText()).includes(engineerRegion(e,locale)),'Localized profile region');
  }
  assert.equal(raw.canonical,`https://onsiteitdesk.com${path}`);
  for(const [language,href]of [['en',`https://onsiteitdesk.com/engineers/${e.id}/`],['ko',`https://onsiteitdesk.com/ko/engineers/${e.id}/`],['x-default',`https://onsiteitdesk.com/engineers/${e.id}/`]])assert(raw.alternates.some(x=>x[0]===language&&x[1]===href));
  assert(raw.og.endsWith(e.photo));assert.equal(await p.locator('h1').count(),1);assert.equal(await p.locator('.cv-engineer-faq details').count(),8);
  const text=await p.locator('main').innerText();for(const paragraph of engineerPresentation(e).summary[locale])assert(text.includes(paragraph));for(const task of scope.responsibilities)assert(text.includes(task[locale]));
  assert(text.includes(e.displayName));assert(text.includes(String(({L1:39,L2:59,L3:79})[e.level])));
  if(['Lee','Deep'].includes(e.displayName)){assert(text.includes(locale==='ko'?'고급 수준':'Advanced'));assert(engineerLanguages(e,locale).includes(locale==='ko'?'모국어':'Native'));}
  for(const service of scope.services)assert(raw.links.includes(`${prefix}/services/${service}/`),`Reciprocal service: ${path} ${service}`);
  assert(raw.links.some(h=>h.includes(`preferredEngineer=${e.id}`)));
  const person=raw.graph.find(n=>n['@type']==='Person'),profile=raw.graph.find(n=>n['@type']==='ProfilePage');
  assert.equal(person['@id'],`https://onsiteitdesk.com/engineers/${e.id}/#person`);assert.equal(profile.mainEntity['@id'],person['@id']);assert.equal(profile.publisher['@id'],'https://onsiteitdesk.com/#organization');assert.equal(profile.dateModified,'2026-12-17');assert.equal(person.description,engineerPresentation(e).summary[locale].join(' '));
  assert(!person.worksFor&&!person.hasCredential&&!person.aggregateRating);assert(raw.graph.some(n=>n['@type']==='BreadcrumbList'));
  for(const width of [1440,1280,768,390]){await responsive(path,width);if([1440,390].includes(width)){await p.screenshot({path:`${out}/after/${locale}-${e.id}-${width}.png`,fullPage:true,style:'*{content-visibility:visible!important}'});if(width===390||e===publishedEngineers[0])await axe(path,width);}}
  result.profiles.push({path,title:raw.title,description:raw.description,rawHtmlLinks:true,canonical:true,hreflang:true,structuredData:true,booking:true});
 }
 for(const locale of ['en','ko']){
  const prefix=locale==='ko'?'/ko':'';
  for(const [slug,data]of Object.entries(engineeringGuidance)){
   const path=`${prefix}/services/${slug}/`,r=await fetch(base+path);assert.equal(r.status,200,path);const html=await r.text();
   for(const question of data.questions)assert(html.includes(question.q[locale].replaceAll('&','&amp;').replaceAll("'",'&#x27;'))||html.includes(question.q[locale]),`Answer heading in HTML ${path}`);
   for(const id of data.engineers||[]){assert(html.includes(`href="${prefix}/engineers/${id}/"`),`Service to profile ${path}`);assert(engineerProjectScope[id].services.includes(slug),`Profile links back ${id} ${slug}`);}
   if(data.engineers){await p.goto(base+path,{waitUntil:'networkidle'});for(const width of [1440,390]){await responsive(path,width);await axe(path,width);await p.screenshot({path:`${out}/after/${locale}-${slug}-${width}.png`,fullPage:true,style:'*{content-visibility:visible!important}'});}}
   result.services.push({path,answers:data.questions.length,engineerLinks:data.engineers?.length||0,rawHtml:true});
  }
  const path=`${prefix}/engineers/`,html=await(await fetch(base+path)).text();for(const e of publishedEngineers)assert(html.includes(`href="${prefix}/engineers/${e.id}/"`));await p.goto(base+path,{waitUntil:'networkidle'});const order=await p.locator('[data-profile-id]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-profile-id')));assert.deepEqual(order.slice(0,2),['oit-188e7c63f710','oit-f8b2a288be87']);result.directories.push({path,profiles:10,leeFirstDeepSecond:true});
  if(locale==='ko'){
   await p.goto(base+'/ko/',{waitUntil:'networkidle'});await p.getByRole('button',{name:'전체 엔지니어 보기',exact:true}).click();
   const filter=p.locator('dialog[open] .mc-directory-filters label').filter({has:p.getByText('업무 언어',{exact:true})}).locator('select');
   assert.equal(await filter.locator('option[value="English"]').innerText(),'영어');assert.equal(await filter.locator('option[value="Korean"]').innerText(),'한국어');
   await filter.selectOption('Korean');assert(await p.locator('dialog[open] [data-profile-id]').count()>0,'Localized label retains working English filter values');
  }
 }
 assert.equal(result.blockedPosts,0);assert.deepEqual(result.consoleErrors,[]);result.status='passed';await context.close();
}catch(e){result.status='failed';result.error=e.stack;process.exitCode=1;}finally{await b.close();fs.writeFileSync(`${out}/runtime-results.json`,JSON.stringify(result,null,2)+'\n');}
console.log(JSON.stringify({status:result.status,profiles:result.profiles.length,services:result.services.length,responsive:result.responsive.length,accessibility:result.accessibility.length,error:result.error},null,2));
