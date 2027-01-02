import fs from 'node:fs';
import assert from 'node:assert/strict';
const root='verification/master-seo-2026-12-31';
const before=JSON.parse(fs.readFileSync(root+'/before/routes.json')).rows;
const after=JSON.parse(fs.readFileSync(root+'/after/routes.json')).rows;
const graph=row=>row.schemas.flatMap(s=>s['@graph']||[s]);
let services=0,articles=0,profiles=0;
for(const row of after){
 const previous=before.find(p=>p.url===row.url),nodes=graph(row),old=graph(previous);
 assert.deepEqual(nodes.map(n=>n['@id']).filter(Boolean).sort(),old.map(n=>n['@id']).filter(Boolean).sort(),row.url+' graph identity');
 for(const node of nodes){const type=node['@type'];
  if(type==='Service'){services++;assert(node.name&&node.provider&&node.areaServed,row.url+' service fields');}
  if(type==='BlogPosting'){articles++;assert(node.headline&&node.publisher&&node.author&&node.image&&node.datePublished,row.url+' blog fields');}
  if(type==='Person'){profiles++;const person=old.find(n=>n['@id']===node['@id']);assert.deepEqual(node.knowsAbout,person.knowsAbout);assert.deepEqual(node.knowsLanguage,person.knowsLanguage);}
  const match=old.find(n=>n['@id']&&n['@id']===node['@id']);
  if(match)for(const field of ['datePublished','dateModified','author','publisher'])assert.deepEqual(node[field],match[field],row.url+' '+field);
  if(['Review','AggregateRating','JobPosting'].includes(type))assert(old.some(n=>n['@type']===type),'No fabricated schema');
 }
}
assert.equal(services,20);assert.equal(articles,after.filter(row=>/^\/(ko\/)?blog\/[^/]+\/$/.test(row.url)).length);assert.equal(profiles,20);
fs.writeFileSync(root+'/schema-validation.json',JSON.stringify({passed:true,routes:after.length,services,articles,profiles,graphIdentities:true,datesAndAttribution:true,personSkillsAndLanguages:true},null,2));
console.log(`PASS schema field checks, stable graph identities/dates/attribution; ${services} Service, ${articles} BlogPosting, ${profiles} Person nodes.`);
