import fs from 'node:fs';
import assert from 'node:assert/strict';
import {loadTypeScript} from './test-loader.mjs';
const {publicProfiles}=loadTypeScript('src/lib/platform-catalog.ts');
const {pricing}=loadTypeScript('src/lib/pricing.ts');
const profiles=publicProfiles(),results=[];
assert.equal(profiles.length,10);
for(const p of profiles)for(const locale of ['en','ko']){
 const route=`/${locale==='ko'?'ko/':''}engineers/${p.id}/`;
 const response=await fetch('http://127.0.0.1:3104'+route),html=await response.text();
 assert.equal(response.status,200);assert.equal(p.hourly,pricing.engineerHourly[p.level]);
 const text=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<[^>]*>/g,'');
 assert(text.includes(`USD ${p.hourly}`),route+' rate');
 assert.equal(p.skills.length,10);assert(html.includes(p.photo));
 results.push({route,rate:p.hourly,skills:p.skills.length,portrait:true});
}
fs.writeFileSync('verification/home-simplification/profile-pricing.json',JSON.stringify(results,null,2));
console.log('PASS all 20 bilingual profile rates, ten technical skills and preserved portraits.');
