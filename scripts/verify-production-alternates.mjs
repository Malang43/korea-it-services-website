import fs from 'node:fs';
import assert from 'node:assert/strict';
const baseline=JSON.parse(fs.readFileSync('verification/seo-2026-12-15/baseline.json','utf8'));
const byUrl=new Map(baseline.results.map(r=>[r.url,r]));
for(const page of baseline.results){
 const languages=Object.fromEntries(page.hreflang.map(a=>[a.hreflang,a.href]));
 assert.equal(languages['x-default'],languages.en);
 for(const locale of ['en','ko']){
  const counterpart=byUrl.get(languages[locale]);assert(counterpart);assert.equal(counterpart.status,200);
  const back=Object.fromEntries(counterpart.hreflang.map(a=>[a.hreflang,a.href]));assert.equal(back.en,languages.en);assert.equal(back.ko,languages.ko);
 }
}
console.log(`PASS ${baseline.results.length} production baseline pages have reciprocal EN/KO/x-default alternates with successful canonical targets.`);
