import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import ts from 'typescript';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const require=createRequire(import.meta.url),out='verification/mini-cv',cache=new Map();
fs.mkdirSync(out,{recursive:true});
function load(filename,baseline=false){
 let file=path.resolve(filename);if(!fs.existsSync(file))file=[file+'.ts',file+'.tsx',file+'.json'].find(fs.existsSync)||file;
 if(file.endsWith('.css'))return {};
 const key=file+(baseline?':baseline':'');if(cache.has(key))return cache.get(key);
 if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));
 const mod={exports:{}};cache.set(key,mod.exports);
 let source=fs.readFileSync(baseline?(file.endsWith('platform-pages.tsx')?'verification/mini-cv/platform-pages-before.txt':'verification/mini-cv/website-before.txt'):file,'utf8');
 if(file.endsWith('website.tsx'))source=source.replace('function ServiceDetail(','export function ServiceDetail(');
 const output=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;
 const localRequire=id=>{
  if(id==='server-only')return {};
  // Offline content rendering only: do not invoke the database or claim hydration.
  if(id==='./related-articles')return {RelatedArticles:()=>null};
  if(id==='next/image')return {__esModule:true,default:({src,alt,width,height,style,className})=>React.createElement('img',{src:pathToFileURL(path.resolve('public',src.slice(1))).href,alt,width,height,style,className})};
  return id.startsWith('@/')?load('src/'+id.slice(2)):id.startsWith('.')?load(path.resolve(path.dirname(file),id)):require(id);
 };
 new Function('exports','require','module',output)(mod.exports,localRequire,mod);return mod.exports;
}
const {publishedEngineers}=load('src/lib/engineers.ts'),{platformServices}=load('src/lib/platform-catalog.ts'),{services}=load('src/content/koreatech.ts'),{pages}=load('src/lib/routes.ts');
const {PlatformPage}=load('src/components/koreatech/platform-pages.tsx'),Before=load('src/components/koreatech/platform-pages.tsx',true).PlatformPage,{EngineerLanding}=load('src/components/koreatech/engineer-landing.tsx');
const {pageGraph}=load('src/lib/structured-data.ts'),{pageMetadata}=load('src/lib/metadata.ts'),{engineerCv,approvedValue,approvedValues,proficiencyLabels}=load('src/lib/engineer-cv.ts');
const {articleDigest}=load('src/lib/article-model.ts'),{relatedArticlesFor}=load('src/lib/related-article-selection.ts');
const drafts=JSON.parse(fs.readFileSync('content/articles.json','utf8')),now=Date.parse('2026-12-16T01:00:00Z');
assert.equal(relatedArticlesFor(drafts,{engineer:publishedEngineers[0].id},now).length,0);
const due={...structuredClone(drafts[0]),status:'approved',approvedAt:'2026-12-16T00:00:00Z',approvedBy:'Synthetic isolated reviewer',publishAt:new Date(now).toISOString(),engineers:[publishedEngineers[0].id]};due.approvalDigest=articleDigest(due);
assert.equal(relatedArticlesFor([due],{engineer:publishedEngineers[0].id},now-1).length,0);
assert.equal(relatedArticlesFor([due],{engineer:publishedEngineers[0].id},now).length,1);
assert.equal(relatedArticlesFor([due],{engineer:publishedEngineers[1].id},now).length,0);
assert.equal(relatedArticlesFor([{...due,status:'draft'}],{engineer:publishedEngineers[0].id},now).length,0);
const baseline=JSON.parse(fs.readFileSync(out+'/baseline-engineers.json','utf8'));
assert.equal(publishedEngineers[0].displayName,'Lee');
for(const e of publishedEngineers){const prior=structuredClone(baseline.find(p=>p.id===e.id));if(e.id==='oit-188e7c63f710')prior.languages=['Korean','English'];if(e.id==='oit-f8b2a288be87')prior.languages=['English','Korean'];assert.deepEqual(e,prior,'All identities/photos/rates and other facts preserved; only owner-confirmed Lee languages differ');}

assert.equal(publishedEngineers.length,10);assert.equal(Object.keys(proficiencyLabels).length,8);
for(const flags of [{verified:false,publicationApproved:true},{verified:true,publicationApproved:false},{verified:false,publicationApproved:false}])assert.equal(approvedValue({...flags,value:'PRIVATE'}),undefined);
assert.deepEqual(approvedValues([{verified:true,publicationApproved:true,value:'OK'},{verified:false,publicationApproved:true,value:'PRIVATE'}]),['OK']);
const css=fs.readdirSync('.next/static/chunks').filter(f=>f.endsWith('.css')).map(f=>fs.readFileSync('.next/static/chunks/'+f,'utf8')).join('\n')+'\n'+fs.readFileSync('src/components/koreatech/mini-cv.css','utf8')+'\n'+fs.readFileSync('src/app/professional-refinement.css','utf8');
const links=[],counts=[],mapping=[],allowed=new Set([...pages.map(p=>'/'+p.slug+(p.slug?'/':'')),'/blog/']);
const text=html=>html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<[^>]+>/g,' ').replace(/&[^;]+;/g,' ').replace(/\s+/g,' ').trim();
const words=html=>text(html).split(/\s+/).filter(Boolean).length;
function render(slug,locale,body){
 const page=pages.find(p=>p.slug===slug);assert(page);const meta=pageMetadata(page,locale),graph=pageGraph(slug,locale,page.title[locale],page.description[locale]);
 const html=`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${page.title[locale]}</title><style>${css}</style></head><body><aside style="padding:1rem;background:#fff2cc">PRIVATE OFFLINE CONTENT REVIEW — not a running or hydrated Next.js page</aside><main>${body.includes('<h1')?'':`<section class="kt-section"><div class="kt-container"><h1>${page.title[locale]}</h1><p>${page.description[locale]}</p></div></section>`}${body}</main></body></html>`;
 assert(!html.includes('???'));assert(!html.includes('\uFFFD'));assert.equal((html.match(/<h1\b/g)||[]).length,1);
 for(const [,href]of body.matchAll(/href="([^"#]+)[^"]*"/g)){
  if(!href.startsWith('/')||href.startsWith('//'))continue;const dest=href.split(/[?#]/)[0].replace(/^\/ko\//,'/');assert(allowed.has(dest),`Unknown link ${href}`);
 }
 const canonical=(locale==='ko'?'/ko':'')+'/'+slug+'/';assert.equal(meta.alternates.canonical,canonical);assert(meta.alternates.languages.en&&meta.alternates.languages.ko);
 const name=slug.replaceAll('/','--')+'-'+locale+'.html';fs.writeFileSync(out+'/'+name,html);links.push({name,locale,slug});return graph;
}
for(const e of publishedEngineers)for(const locale of ['en','ko']){
 const body=renderToStaticMarkup(React.createElement(EngineerLanding,{id:e.id,locale}));
 const graph=render('engineers/'+e.id,locale,body);assert(graph['@graph'].some(g=>g['@type']==='Person'));assert(graph['@graph'].some(g=>g['@type']==='ProfilePage'));
 assert(body.includes('preferredEngineer='+e.id));assert(body.includes(e.photo.split('/').at(-1)));
 if(!e.experienceVerified)assert(!body.includes(locale==='en'?'Verified professional experience':'확인된 전문 경력'));
 for(const heading of ['Professional experience','Project experience','Professional qualifications','Supported technologies'])assert(!body.includes(`<h2>${heading}</h2>`));
 counts.push({kind:'engineer',id:e.id,locale,before:'not measured',after:words(body)});
 if(locale==='en')mapping.push({kind:'engineer',id:e.id,url:'/engineers/'+e.id+'/',primary:e.displayName+' '+e.title+' '+e.regions[0],primaryKo:e.displayName+' '+e.titleKo,secondary:e.skills.join('; '),longTail:'Book '+e.displayName+' '+e.level+' engineer in '+e.regions[0],scope:'Only approved skills; exact proficiency/years/employment/projects pending'});
}
// Prove full approved optional sections render while unapproved personal records do not.
const b={en:'Synthetic public example',ko:'격리 시험 예시'},fact=value=>({verified:true,publicationApproved:true,value}),id=publishedEngineers[0].id,savedCv=structuredClone(engineerCv[publishedEngineers[0].id]);
engineerCv[id]={proficiency:{English:fact('expert')},languageQualifications:[fact(b)],technologies:[fact('Approved platform')],experience:[fact({title:b,period:b,environment:b,responsibilities:[b],technologies:['Approved platform'],achievements:[b]})],projects:[fact({title:b,industry:b,location:b,scope:b,responsibilities:[b],technologies:['Approved platform'],keywords:[b],deliverables:[b],outcomes:[b],photographs:[]})],qualifications:[fact(b)]};
let synthetic=renderToStaticMarkup(React.createElement(EngineerLanding,{id,locale:'en'}));for(const title of ['Professional experience','Project experience','Professional qualifications','Supported technologies','Advanced'])assert(synthetic.includes(title));
for(const field of ['experience','projects','technologies','qualifications','languageQualifications'])engineerCv[id][field].forEach(f=>f.publicationApproved=false);engineerCv[id].proficiency.English.publicationApproved=false;
synthetic=renderToStaticMarkup(React.createElement(EngineerLanding,{id,locale:'en'}));assert(!synthetic.includes('Synthetic public example'));assert(!synthetic.includes('Approved platform'));engineerCv[id]=savedCv;
for(const s of services.filter(s=>platformServices.some(p=>p.slug===s.slug)))for(const locale of ['en','ko']){
 const props={slug:'services/'+s.slug,locale,graph:{},contacts:{}};const extract=html=>html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];const body=extract(renderToStaticMarkup(React.createElement(PlatformPage,props))),before=extract(renderToStaticMarkup(React.createElement(Before,props)));render('services/'+s.slug,locale,body);
 if(s.slug==='server-data-center')assert.equal((body.match(/id="rack-and-stack"/g)||[]).length,1);
 counts.push({kind:'service',id:s.slug,locale,before:words(before),after:words(body)});
}
for(const s of platformServices)mapping.push({kind:'service',id:s.id,url:'/services/'+s.slug+'/'+(s.id==='rack'?'#rack-and-stack':''),primary:s.title.en+' South Korea',primaryKo:s.title.ko+' 한국',secondary:s.skills.join('; '),longTail:'Request '+s.title.en+' for an international MSP in Korea',scope:'Reused service-seo-keyword-register, master library and50-company research; capabilities matched individually; no vendor certification/partnership claim'});
const csv=rows=>{const keys=Object.keys(rows[0]);return [keys,...rows.map(r=>keys.map(k=>r[k]))].map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n';};
fs.writeFileSync('service-profile-word-counts.csv',csv(counts));fs.writeFileSync('engineer-mini-cv-keyword-mapping.csv',csv(mapping.filter(r=>r.kind==='engineer')));fs.writeFileSync('expanded-service-keyword-mapping.csv',csv(mapping.filter(r=>r.kind==='service')));
fs.writeFileSync(out+'/gallery.html','<!doctype html><meta charset="utf-8"><h1>Engineer mini-CVs and service scope: offline review</h1><p>Actual server-component content, offline rendering only. No CMS writes or approvals.</p>'+links.map(l=>`<p><a href="${l.name}">${l.locale} · ${l.slug}</a></p>`).join(''));
fs.writeFileSync(out+'/results.json',JSON.stringify({status:'passed',date:'2026-12-16',scope:'Offline SSR and model/link/metadata checks; not HTTP/hydration',engineers:10,engineerLocalizedPages:20,serviceCategories:8,serviceLocalizedPages:14,previews:links.length,namesPhotosAndExistingFactsUnchanged:true,unverifiedCvFactsHidden:true,approvedOptionalSectionsTested:true,counts},null,2)+'\n');
console.log(`Mini-CV/service checks passed; ${links.length} local previews, preserved ten identities, safe optional CV sections and bilingual links/metadata.`);
const {PlatformFooter}=load('src/components/koreatech/platform-footer.tsx');
const {PlatformHeader}=load('src/components/koreatech/platform-ui.tsx');
const {EngineerSection}=load('src/components/koreatech/featured-engineers.tsx'),{publicProfiles:cardProfiles}=load('src/lib/platform-catalog.ts');
for(const locale of ['en','ko'])fs.writeFileSync(`${out}/cards-${locale}.html`,`<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style><body><aside>Private offline card typography check; not runtime acceptance</aside><div class="ep-site">${renderToStaticMarkup(React.createElement(PlatformHeader,{locale,slug:'engineers'})).replaceAll('href="/images/', 'href="'+pathToFileURL(path.resolve('public/images')).href+'/')}<main>${renderToStaticMarkup(React.createElement(EngineerSection,{locale,profiles:cardProfiles(),directoryPage:true})).replaceAll('href="/images/', 'href="'+pathToFileURL(path.resolve('public/images')).href+'/')}</main></div></body></html>`);
for(const locale of ['en','ko'])fs.writeFileSync(`${out}/footer-${locale}.html`,`<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style><body><aside>Private offline layout check; not runtime acceptance</aside><div class="ep-site">${renderToStaticMarkup(React.createElement(PlatformFooter,{locale})).replaceAll('src="/images/', 'src="'+pathToFileURL(path.resolve('public/images')).href+'/').replaceAll('href="/images/', 'href="'+pathToFileURL(path.resolve('public/images')).href+'/')}</div></body></html>`);
