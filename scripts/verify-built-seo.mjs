import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import pages from './audit-routes.cjs';
const result=[];
const descriptions=new Set(),titles=new Set();
for(const locale of ['en','ko'])for(const page of pages){
 const route=`${locale==='ko'?'/ko':''}/${page.slug?page.slug+'/':''}`;
 const relative=locale==='ko'?['ko',page.slug].filter(Boolean).join('/'):page.slug||'index';
 const file=path.join('.next/server/app',relative)+'.html';
 const html=fs.readFileSync(file,'utf8');
 const tags=[...html.matchAll(/<(?:meta|link)\b[^>]*>/g)].map(m=>Object.fromEntries([...m[0].matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1].toLowerCase(),m[2]])));
 const title=html.match(/<title>(.*?)<\/title>/s)?.[1],description=tags.find(t=>t.name==='description')?.content;
 assert(title&&!titles.has(title),`Unique title ${route}`);titles.add(title);
 assert(description&&!descriptions.has(description),`Unique description ${route}`);descriptions.add(description);
 assert.equal([...html.matchAll(/<h1\b/g)].length,1,route);
 const headings=[...html.matchAll(/<h([1-6])\b/g)].map(m=>+m[1]);
 assert(!headings.some((h,i)=>i&&h>headings[i-1]+1),`Heading hierarchy ${route}`);
 assert.equal(tags.find(t=>t.rel==='canonical')?.href,`https://onsiteitdesk.com${route}`);
 for(const language of ['en','ko','x-default']) assert(tags.some(t=>t.hreflang===language&&t.href===`https://onsiteitdesk.com${language==='ko'?'/ko':''}/${page.slug?page.slug+'/':''}`));
 assert(tags.some(t=>t.name==='robots'&&t.content==='noindex, follow'),route);
 for(const block of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)){
  const graph=JSON.parse(block[1]);
  for(const organization of graph['@graph']?.filter(n=>n['@type']==='Organization')||[]) {
   assert(organization.sameAs.includes('https://techbehemoths.com/company/onsiteitdeskcom'));
   assert(!organization.sameAs.some(url=>url.includes('review.clutch.co')));
  }
 }
 result.push({route,title,canonical:'pass',hreflang:'pass',headingHierarchy:'pass',previewNoindex:'pass'});
}
fs.writeFileSync('verification/seo-2026-12-15/built-html-verification.json',JSON.stringify({checkedAt:new Date().toISOString(),routes:result},null,2));
console.log(`PASS ${result.length} final built pages: unique metadata, heading hierarchy, canonical/hreflang, noindex, JSON-LD and company/review link separation. This is an offline build check, not HTTP runtime testing.`);
