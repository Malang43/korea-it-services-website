import fs from 'node:fs';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadTypeScript as load} from './test-loader.mjs';

const {publishedEngineers}=load('src/lib/engineers.ts');
const {engineerFaq}=load('src/content/engineer-faq.ts');
const {engineerProjectScope}=load('src/content/engineer-project-scope.ts');
const {engineerProfileMetadata,engineerRegion}=load('src/lib/engineer-profile-content.ts');
const {engineerPresentation}=load('src/lib/engineer-presentation.ts');
const {publicProfiles}=load('src/lib/platform-catalog.ts');
const {ProfileCard}=load('src/components/koreatech/featured-engineers.tsx'),{ProfileInformation}=load('src/components/koreatech/engineer-profile-information.tsx');
const expectedNames=['Lee','Deep','Engli','Jeff','Jhon','Kathi','Kim','Park','Ravi','Stefan'];
assert.equal(publishedEngineers.length,10);assert.deepEqual(publicProfiles().slice(0,2).map(p=>p.displayName),['Lee','Deep']);
assert.deepEqual([...publishedEngineers.map(e=>e.displayName)].sort(),[...expectedNames].sort());
const directParticle=new RegExp(`\\b(?:${expectedNames.join('|')})(?:은|는|이|가|을|를|과|와|의|에게)`);
const placeholderParticle=/[은을이가과]\((?:는|를|가|와)\)/;
function checkKorean(text,label){assert(!directParticle.test(text),`Direct Latin-name particle: ${label}`);assert(!placeholderParticle.test(text),`Unresolved Korean particle: ${label}`);}
const descriptions=new Set(),results=[];
for(const e of publishedEngineers){
 const model=engineerPresentation(e),scope=engineerProjectScope[e.id];
 assert(model.summary.ko[0].startsWith(`${e.displayName} 엔지니어는 `));
 assert.equal(e.experienceVerified,false);assert.equal(e.credentialsVerified,false);
 assert.equal(e.certifications.length,0);
 for(const field of [scope.focus,scope.suitability,scope.preparation,...scope.responsibilities,...scope.equipment])checkKorean(field.ko,`${e.displayName} scope`);
 for(const locale of ['en','ko']){
  const meta=engineerProfileMetadata(e,locale),faq=engineerFaq(e,locale),profile=publicProfiles().find(p=>p.id===e.id);
  assert.equal(faq.length,8);assert(!descriptions.has(meta.description));descriptions.add(meta.description);
  assert(!/engineer support|support engineer support/i.test(meta.description));
  assert(!/\b(?:it|lan\/wan|msp|msps|microsoft)\b/.test(meta.title+' '+meta.description),'Technical capitalization');
  assert(meta.description.length>=60&&meta.description.length<=220,'Useful concise description');
  const card=renderToStaticMarkup(React.createElement(ProfileCard,{profile,locale,onView:()=>{}}));
  const popup=renderToStaticMarkup(React.createElement(ProfileInformation,{profile,locale}));
  assert(card.includes(`$${({L1:39,L2:59,L3:79})[e.level]}`));
  assert(popup.includes(`preferredEngineer=${e.id}`));
  if(locale==='ko'){
   checkKorean(JSON.stringify({meta,faq,summary:model.summary.ko}),`${e.displayName} copy`);
   checkKorean(card,`${e.displayName} card`);checkKorean(popup,`${e.displayName} popup`);
   assert(popup.includes(engineerRegion(e,'ko')),'Localized popup region');
   assert(faq[5].a.startsWith(`등록된 주요 서비스 지역은 ${engineerRegion(e,'ko')}입니다.`));
   assert(faq[5].q.includes(`${e.displayName} 엔지니어를`));assert(faq[6].q.includes(`${e.displayName} 엔지니어와`));
  }
  if(e.displayName==='Lee'&&locale==='en')assert(meta.description.includes('English — Advanced'));
  if(e.displayName==='Deep'&&locale==='en')assert(meta.description.includes('LAN/WAN')&&meta.description.includes('Korean — Advanced'));
  if(e.displayName==='Engli'&&locale==='en')assert(meta.description.includes('IT'));
  if(e.displayName==='Jhon'&&locale==='en')assert(meta.description.includes('MSPs'));
  results.push({engineer:e.displayName,locale,title:meta.title,description:meta.description,descriptionLength:meta.description.length,faqCount:faq.length,card:true,popup:true});
 }
}
assert.equal(descriptions.size,20);
fs.mkdirSync('verification/phase2-final',{recursive:true});
fs.writeFileSync('verification/phase2-final/copy-results.json',JSON.stringify({status:'passed',profiles:10,localizedCopies:20,localizedCardsAndPopups:40,latinNameParticles:'stable Korean noun endings',metadataCapitalization:true,descriptionsDistinct:20,results},null,2)+'\n');
console.log('PASS all ten identities: twenty distinct metadata sets, forty localized card/popup renders, Korean particle rules, native technical capitalization, unchanged rates and absence of unsupported credentials/history.');
