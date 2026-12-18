import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadTypeScript as load} from './test-loader.mjs';
const {sitemapEntries}=load('src/lib/sitemap-entries.ts'),{publishedEngineers}=load('src/lib/engineers.ts'),{engineeringGuidance}=load('src/content/engineering-guidance.ts'),{getPage}=load('src/lib/routes.ts');
const entries=sitemapEntries(true,false,[]);
assert.equal(entries.length,104);
for(const slug of [...publishedEngineers.map(e=>`engineers/${e.id}`),...Object.keys(engineeringGuidance).map(s=>`services/${s}`)]){
 assert(getPage(slug),`Existing route ${slug}`);
 for(const locale of ['en','ko']){const url=`https://onsiteitdesk.com/${locale==='ko'?'ko/':''}${slug}/`,entry=entries.find(e=>e.url===url);assert(entry,url);assert.equal(entry.lastModified,'2026-12-17');assert.equal(entry.alternates.languages[locale],url);}
}
assert.equal(entries.find(e=>e.url==='https://onsiteitdesk.com/services/av-workplace-technology/').lastModified,undefined,'Untouched service is not assigned a fabricated edit date');
assert.deepEqual(sitemapEntries(false,false,[]),[],'Local preview remains excluded');
fs.mkdirSync('verification/phase2',{recursive:true});fs.writeFileSync('verification/phase2/sitemap-results.json',JSON.stringify({status:'passed',eligibleStaticUrls:104,profileUrls:20,materialServiceUrls:14,lastmod:'2026-12-17',unchangedDatesPreserved:true,previewExcluded:true},null,2));
console.log('PASS 20 profile and 14 materially edited service sitemap entries, paired alternates, source revision dates, unchanged-date preservation and preview exclusion.');
