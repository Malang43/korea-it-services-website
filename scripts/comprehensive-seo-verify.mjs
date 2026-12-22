import fs from 'node:fs';
import assert from 'node:assert/strict';
import {parse} from './comprehensive-seo-research.mjs';
import {loadTypeScript as load} from './test-loader.mjs';
const out='seo-audit-reports/2026-12-22/evidence',base='http://127.0.0.1:3110',origin='https://onsiteitdesk.com';
const {pages}=load('src/lib/routes.ts'),{publishedEngineers}=load('src/lib/engineers.ts'),{sitemapEntries}=load('src/lib/sitemap-entries.ts');
const rows=[],failures=[],titles=new Set(),descriptions=new Set(),eligible=sitemapEntries(true,false,[]);
const check=(condition,message)=>{if(!condition)failures.push(message);};
for(const page of pages)for(const locale of ['en','ko']){
 const path=(locale==='ko'?'/ko':'')+'/'+(page.slug?page.slug+'/':'');
 const response=await fetch(base+path),html=await response.text(),p=parse(html,origin+path);
 check(response.status===200,`${path} HTTP ${response.status}`);
 check(p.h1.length===1,`${path} H1 count ${p.h1.length}`);
 check(p.canonical===origin+path,`${path} canonical`);
 check(!!p.title&&!titles.has(p.title),`${path} missing/duplicate title`);titles.add(p.title);
 check(!!p.description&&!descriptions.has(p.description),`${path} missing/duplicate description`);descriptions.add(p.description);
 for(const language of ['en','ko','x-default']){const expected=origin+(language==='ko'?'/ko':'')+'/'+(page.slug?page.slug+'/':'');check(p.hreflang.some(a=>a.hreflang===language&&a.href===expected),`${path} ${language} alternate`);}
 check(p.imagesMissingAlt===0,`${path} image alt`);
 check(/noindex/.test(p.robots),`${path} local publication gate`);
 const graph=p.schemas.flatMap(s=>s['@graph']||[]),web=graph.find(n=>['WebPage','ProfilePage','ContactPage','AboutPage','CollectionPage'].includes(n['@type']));
 check(!!web,`${path} page graph`);
 check(graph.some(n=>n['@id']===origin+'/#organization'),`${path} organization identity`);
 check(!graph.some(n=>n.aggregateRating||n.review),`${path} unsupported review`);
 check(p.schemas.every(s=>!s.invalidJson),`${path} invalid JSON-LD`);
 const meta=load('src/content/search.ts').searchMetadata(page,locale);
 check(web?.name===meta.title&&web?.description===meta.description,`${path} graph metadata consistency`);
 if(page.slug.startsWith('services/')){const s=graph.find(n=>n['@type']==='Service');check(s?.provider?.['@id']===origin+'/#organization',`${path} Service provider`);}
 if(['services/onsite-it-field-engineering','services/microsoft-endpoint-support','services/structured-cabling-migration'].includes(page.slug)){
  check(html.includes('L1 USD 39')&&html.includes('L2 USD 59')&&html.includes('L3 USD 79'),`${path} visible approved rates`);
 }
 if(page.slug.startsWith('engineers/')){
  const person=graph.find(n=>n['@type']==='Person');check(web?.mainEntity?.['@id']===person?.['@id'],`${path} profile mainEntity`);
  check(!person?.worksFor,`${path} independent engineer employment`);
  check(p.links.some(l=>l.url.includes(`preferredEngineer=${page.slug.split('/')[1]}`)),`${path} booking identity`);
  check(eligible.some(e=>e.url===origin+path),`${path} approved sitemap profile`);
 }
 rows.push({...p,status:response.status,path,locale,slug:page.slug,headers:{csp:response.headers.get('content-security-policy'),contentTypeOptions:response.headers.get('x-content-type-options'),xRobots:response.headers.get('x-robots-tag')}});
}
// Verify public internal HTML targets once, ignoring hashes/query parameters.
const links=[...new Set(rows.flatMap(r=>r.links).filter(l=>l.url.startsWith(origin+'/')).map(l=>new URL(l.url).pathname))];
const broken=[];
for(const path of links){if(/\.(?:webp|png|jpg|svg|ico|woff2|pdf)$/.test(path))continue;const r=await fetch(base+path);if(r.status>=400)broken.push({path,status:r.status});}
const robots=await (await fetch(base+'/robots.txt')).text(),sitemap=await(await fetch(base+'/sitemap.xml')).text();
check(/User-Agent: GPTBot\s+Disallow: \//i.test(robots),'GPTBot training policy preserved');
check(!sitemap.includes('<url>'),'Local sitemap empty');
check(eligible.length===104,'104 eligible static language URLs');
check(publishedEngineers.length===10,'10 approved engineers');
check(eligible.filter(e=>/\/engineers\/[^/]+\/$/.test(e.url)).length===20,'20 profile sitemap URLs');
assert(eligible.every(e=>e.alternates.languages.en&&e.alternates.languages.ko));
const expectedDate=['https://onsiteitdesk.com/','https://onsiteitdesk.com/ko/','https://onsiteitdesk.com/services/remote-smart-hands/','https://onsiteitdesk.com/ko/services/remote-smart-hands/'];
check(expectedDate.every(url=>eligible.find(e=>e.url===url)?.lastModified==='2026-12-22'),'Material-change dates');
check(eligible.filter(e=>/\/services\/[^/]+\/$/.test(e.url)).every(e=>e.lastModified==='2026-12-22'),'All ten materially changed service pairs have accurate dates');
const secretNames=['SUPABASE_SECRET_KEY','SUPABASE_SERVICE_ROLE_KEY','BLOG_ADMIN_SECRET','RESEND_API_KEY','SMTP_PASSWORD'];
const {parseEnv}=await import('node:util'),env=parseEnv(fs.readFileSync('.env.local','utf8')),values=secretNames.map(k=>env[k]).filter(v=>v&&v.length>12);
const assets=fs.readdirSync('.next/static',{recursive:true}).filter(f=>f.endsWith('.js'));
for(const file of assets){const body=fs.readFileSync('.next/static/'+file,'utf8');for(const value of values)check(!body.includes(value),'Secret in public asset (value omitted)');}
fs.writeFileSync(`${out}/local-html-verification.json`,JSON.stringify({checkedAt:new Date().toISOString(),rows,failures,brokenLinks:broken,internalPathsChecked:links.length,eligibleStaticUrls:eligible.length,engineers:publishedEngineers.length,clientAssetsScanned:assets.length,robots,localSitemapEmpty:!sitemap.includes('<url>')},null,2));
console.log(JSON.stringify({pages:rows.length,failures,brokenLinks:broken,eligibleStaticUrls:eligible.length,clientAssets:assets.length}));
if(failures.length||broken.length)process.exitCode=1;
