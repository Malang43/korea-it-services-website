import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {loadTypeScript as load} from './test-loader.mjs';
const {publishedEngineers}=load('src/lib/engineers.ts'),{platformServices}=load('src/lib/platform-catalog.ts'),{serviceCommercialDetail}=load('src/content/service-commercial-detail.ts'),{pages}=load('src/lib/routes.ts'),{pageMetadata}=load('src/lib/metadata.ts');
const summaries=JSON.parse(fs.readFileSync('src/content/engineer-mini-cv.json','utf8'));
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),base='http://127.0.0.1:3103';
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const result={status:'running',scope:'Read-only actual HTTP HTML: authored content equality, SEO metadata/schema, service categories and private-link exclusion',checkedAt:new Date().toISOString(),pages:[],serviceCategories:[],confirmedContextTerms:[],structuredDataPages:0};
let stage='connection';
const normalize=s=>s.replace(/\s+/g,' ').trim();
try{
 const parser=await browser.newPage();
 const slugs=[...publishedEngineers.map(e=>'engineers/'+e.id),...new Set(platformServices.map(s=>'services/'+s.slug))];
 for(const locale of ['en','ko'])for(const slug of slugs){
  stage=(locale==='ko'?'/ko':'')+'/'+slug+'/';const response=await fetch(base+stage);assert.equal(response.status,200);const html=await response.text();
  const dom=await parser.evaluate(html=>{
   const doc=new DOMParser().parseFromString(html,'text/html'),main=doc.querySelector('main');
   const graphs=[...main.querySelectorAll('script[type="application/ld+json"]')].flatMap(s=>JSON.parse(s.textContent)['@graph']||[]);
   main.querySelectorAll('script,style').forEach(n=>n.remove());
   return {graphs,text:main.textContent,title:doc.title,description:doc.querySelector('meta[name="description"]')?.content,robots:doc.querySelector('meta[name="robots"]')?.content,sections:[...main.querySelectorAll('.cv-section-target')].map(n=>({id:n.id,text:n.textContent})),blogArticleLinks:[...main.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>/^\/(ko\/)?blog\/.+\//.test(h)),imageSources:[...main.querySelectorAll('.cv-header img')].map(i=>i.getAttribute('src'))};
  },html);
  const body=normalize(dom.text),page=pages.find(p=>p.slug===slug),meta=pageMetadata(page,locale);
  assert.equal(dom.title,String(meta.title));assert.equal(dom.description,meta.description);assert(/noindex/.test(dom.robots));assert.equal(dom.blogArticleLinks.length,0,'Unapproved articles must not acquire public links');assert(!body.includes('???'));assert(!body.includes('\uFFFD'));
  const engineer=publishedEngineers.find(e=>slug==='engineers/'+e.id);
  assert(dom.graphs.some(g=>g['@type']==='BreadcrumbList'));
  for(const type of engineer?['Person','ProfilePage']:['Service'])assert(dom.graphs.some(g=>g['@type']===type));result.structuredDataPages++;
  if(engineer){
   for(const paragraph of summaries[engineer.id][locale])assert(body.includes(normalize(paragraph)),'Full authored professional summary is actually served');
   assert(dom.imageSources.some(src=>src.includes(engineer.photo)||new URL(src,base).searchParams.get('url')===engineer.photo));
  }else{
   const categories=platformServices.filter(s=>slug==='services/'+s.slug);assert.equal(dom.sections.length,categories.length);
   for(const category of categories){
    const copy=serviceCommercialDetail[category.id],section=dom.sections.find(s=>s.id==='service-scope-'+category.id);assert(section);
    for(const s of copy.sections){assert(normalize(section.text).includes(normalize(s.heading[locale])));assert(normalize(section.text).includes(normalize(s.body[locale])));}
    for(const p of copy.preparation)assert(body.includes(normalize(p[locale])));
    result.serviceCategories.push(locale+':'+category.id);
   }
   if(slug.endsWith('network-infrastructure'))for(const term of ['Cisco','Meraki','Fortinet','Juniper','Aruba']){assert(body.includes(term));result.confirmedContextTerms.push(locale+':'+term);}
   if(slug.endsWith('desktop-euc-support'))for(const term of ['Microsoft Intune','Windows Autopilot','Active Directory','Microsoft 365','Configuration Manager']){assert(body.includes(term));result.confirmedContextTerms.push(locale+':'+term);}
  }
  result.pages.push(stage);
 }
 assert.equal(result.pages.length,34);assert.equal(result.serviceCategories.length,16);result.status='passed';
}catch(error){result.status='failed';result.stage=stage;result.error=error.name;result.diagnostic=String(error.message).slice(0,700);process.exitCode=1;}
finally{await browser.close();fs.writeFileSync('verification/mini-cv/runtime/content-seo.json',JSON.stringify(result,null,2)+'\n');}
console.log(`Actual content/SEO: ${result.status}; ${result.pages.length} pages; ${result.serviceCategories.length} localized service categories; no writes.`);
