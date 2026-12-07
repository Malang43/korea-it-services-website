import fs from 'node:fs';
import ts from 'typescript';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
function load(file){const output=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;const mod={exports:{}};const localRequire=id=>id.startsWith('@/')?load('src/'+id.slice(2)+'.ts'):require(id);new Function('exports','require','module',output)(mod.exports,localRequire,mod);return mod.exports;}
const {calculateEstimate,pricing}=load('src/lib/pricing.ts');
const input={mode:'onsite',engagement:'fullDay',engineers:2,days:3,hours:4,additionalHours:0,weekend:false,travel:false};
assert.equal(calculateEstimate(input).total,null);
assert.equal(calculateEstimate(input).base,null);
assert.equal(pricing.onsite.fullDay,null);
// Synthetic fixtures test arithmetic only; these are not approved or published prices.
const rates={hourly:10,halfDay:40,fullDay:80,additionalHour:15};const fixture={onsite:rates,remote:rates,weekend:null,travel:null};
assert.equal(calculateEstimate(input,fixture).total,480);
assert.equal(calculateEstimate({...input,engagement:'hourly'},fixture).total,240);
assert.equal(calculateEstimate({...input,engagement:'halfDay'},fixture).total,240);
assert.equal(calculateEstimate({...input,additionalHours:2},fixture).total,660);
assert.equal(calculateEstimate({...input,mode:'remote'},fixture).total,480);
assert.equal(calculateEstimate({...input,weekend:true},fixture).total,null);
assert.equal(calculateEstimate({...input,travel:true},fixture).total,null);
for(const n of [-1,0,1.5,NaN,Infinity,366])assert.equal(calculateEstimate({...input,days:n},fixture).valid,false);
assert.equal(calculateEstimate({...input,engineers:51},fixture).valid,false);
assert.equal(calculateEstimate({...input,engagement:'hourly',hours:24,additionalHours:1},fixture).valid,false);
assert.equal(calculateEstimate(input,{...fixture,onsite:{...rates,fullDay:-20}}).total,null);
const {indexingAllowed,publicIndexing,searchEligible}=load('src/lib/indexing.ts');assert.equal(publicIndexing,false);
assert.equal(searchEligible('privacy'),false);assert.equal(searchEligible('contact'),false);
const {pages}=load('src/lib/routes.ts');
assert.equal(new Set(pages.map(page=>page.slug)).size,pages.length);
assert.equal(pages.length,40);assert.equal(pages.filter(page=>searchEligible(page.slug)).length*2,76);
const env={NODE_ENV:'production',NETLIFY:'true',CONTEXT:'production',NEXT_PUBLIC_SITE_URL:'https://onsiteitdesk.com',SEARCH_LAUNCH_APPROVED:'true',SEARCH_INDEXING_APPROVED:'true',CONTENT_PUBLICATION_APPROVED:'true'};
for(const flag of ['SEARCH_LAUNCH_APPROVED','SEARCH_INDEXING_APPROVED','CONTENT_PUBLICATION_APPROVED','NETLIFY','CONTEXT']) assert.equal(indexingAllowed({...env,[flag]:undefined}),false);
assert.equal(indexingAllowed({...env,NEXT_PUBLIC_SITE_URL:'https://branch.netlify.app'}),false);
assert.equal(indexingAllowed({...env,CONTEXT:'deploy-preview'}),false);assert.equal(indexingAllowed({...env,VERCEL_ENV:'preview'}),false);assert.equal(indexingAllowed(env),true);assert.equal(indexingAllowed({...env,NEXT_PUBLIC_SITE_URL:'http://localhost'}),false);
const {buildBusinessConfig}=load('src/lib/business-config.ts');
for(const platform of [{NODE_ENV:'production'},{NETLIFY:'true'},{VERCEL:'1'}]){
  for(const url of [undefined,'http://example.com','https://localhost','https://127.0.0.1','https://user:secret@example.com','https://example.com/path','https://example.com/?query=1','https://example.com/#fragment'])assert.throws(()=>buildBusinessConfig({...platform,NEXT_PUBLIC_SITE_URL:url}));
  assert.equal(buildBusinessConfig({...platform,NEXT_PUBLIC_SITE_URL:'https://example.netlify.app'}).origin,'https://example.netlify.app');
}
assert.equal(buildBusinessConfig({NODE_ENV:'development'}).origin,'https://onsiteitdesk.com');
console.log('PASS pricing arithmetic, unapproved rates, bounds, unknown charges, indexing gates and production origin validation');
