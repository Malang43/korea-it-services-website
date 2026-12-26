import fs from 'node:fs';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup as render} from 'react-dom/server';
import {loadTypeScript as load} from './test-loader.mjs';
const {publicProfiles}=load('src/lib/platform-catalog.ts'),{ProfileCard}=load('src/components/koreatech/featured-engineers.tsx'),{ProfileInformation}=load('src/components/koreatech/engineer-profile-information.tsx'),{engineerCv}=load('src/lib/engineer-cv.ts'),{engineerPresentation}=load('src/lib/engineer-presentation.ts');
const profiles=publicProfiles();assert.equal(profiles.length,10);
for(const profile of profiles)for(const locale of ['en','ko']){
 const card=render(React.createElement(ProfileCard,{profile,locale,onView:()=>{}})),popup=render(React.createElement(ProfileInformation,{profile,locale}));
 assert(card.indexOf('mc-language-top')>card.indexOf('mc-location'));assert(card.indexOf('mc-language-top')<card.indexOf('mc-summary'),'Language must precede summary and skills');
 for(const paragraph of profile.presentation.summary[locale])assert(popup.includes(render(React.createElement('p',null,paragraph))),'Popup uses the full shared professional summary');
 assert(popup.includes(`data-engineer-cv="${profile.id}"`));assert(popup.includes(`preferredEngineer=${profile.id}`));assert(popup.includes(`engineers/${profile.id}/`));
 assert(!card.includes('Level not yet confirmed'));assert(!card.includes(' years verified experience'));
 if(profile.id==='oit-188e7c63f710'&&locale==='en'){assert(card.includes('Native'));assert(card.includes('Advanced'));}

}
const p=profiles[0],id=p.id,entry={proficiency:{English:{verified:false,publicationApproved:true,value:'advanced'}},projects:[{verified:false,publicationApproved:true,value:{confidential:'PRIVATE PROJECT MUST NOT LEAK'}}]};
engineerCv[id]=entry;let model=engineerPresentation(p.presentation.engineer);assert(!JSON.stringify(model).includes('PRIVATE PROJECT'));assert(!JSON.stringify(model.cv).includes('advanced'));
entry.proficiency.English.verified=true;model=engineerPresentation(p.presentation.engineer);let html=render(React.createElement(ProfileCard,{profile:{...p,presentation:model},locale:'en',onView:()=>{}}));assert(html.includes('Advanced'));
entry.proficiency.English.publicationApproved=false;model=engineerPresentation(p.presentation.engineer);html=render(React.createElement(ProfileCard,{profile:{...p,presentation:model},locale:'en',onView:()=>{}}));assert(!html.includes('Advanced'));delete engineerCv[id];
const confirmed={...p.presentation.engineer,experienceVerified:true,yearsExperience:3};html=render(React.createElement(ProfileCard,{profile:{...p,presentation:engineerPresentation(confirmed)},locale:'en',onView:()=>{}}));assert(html.includes('3 years verified experience'));
fs.mkdirSync('verification/customer-facing-correction',{recursive:true});fs.writeFileSync('verification/customer-facing-correction/shared-model.json',JSON.stringify({status:'passed',profiles:10,localizedCardsAndPopups:20,languagesAboveSummary:true,fullSharedSummaries:true,unapprovedExtensionValuesNotSerialized:true,proficiencyAndExperienceGates:true,realEngineerFactsModified:false},null,2)+'\n');
console.log('Shared engineer views passed:20 localized cards/popups, language position, full summaries, approval gates and private-value exclusion.');
