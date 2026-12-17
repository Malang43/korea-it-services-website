import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {loadTypeScript as load} from './test-loader.mjs';
const {publicProfiles,platformServices}=load('src/lib/platform-catalog.ts'),{serviceCommercialDetail}=load('src/content/service-commercial-detail.ts');
const profiles=publicProfiles();assert.equal(profiles[0].displayName,'Lee');const base='http://127.0.0.1:3103',out='verification/predeployment/after-navigation';fs.mkdirSync(out,{recursive:true});
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const result={status:'running',checkedAt:new Date().toISOString(),localBuild:fs.readFileSync('.next/BUILD_ID','utf8').trim(),cards:[],popups:[],profiles:[],services:[],servicePopups:[],screenshots:[],javascriptErrors:0,hydrationErrors:0};let stage='server connection';
const normalized=s=>s.replace(/\s+/g,' ').trim();
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}});page.on('pageerror',()=>result.javascriptErrors++);page.on('console',m=>{if(['warning','error'].includes(m.type())&&/hydrat|server rendered|did not match/i.test(m.text()))result.hydrationErrors++;});
 async function shot(name,fullPage=false){await page.screenshot({path:`${out}/${name}.png`,fullPage});result.screenshots.push(name+'.png');}
 async function home(locale){const url=base+(locale==='ko'?'/ko/':'/');if(page.url()!==url){if(await page.locator('header .ep-brand').count())await page.locator('header .ep-brand').first().click();else await page.goto(url);await page.waitForLoadState('networkidle');}assert.equal(page.url(),url);}
 for(const locale of ['en','ko']){
  const root=locale==='ko'?'/ko':'',view=locale==='ko'?'프로필 보기':'View Profile',all=locale==='ko'?'전체 엔지니어 보기':'View All Engineers';
  const response=await page.goto(base+root+'/',{waitUntil:'networkidle'});assert.equal(response.status(),200);assert((await response.text()).includes(result.localBuild),'Running server must match the latest completed build');result.servedLatestCompletedBuild=true;
  assert.equal(await page.locator('#engineers [data-profile-id]').first().getAttribute('data-profile-id'),'oit-188e7c63f710');
  assert.equal(await page.locator('footer .ep-business-trust li').count(),4);
  assert.equal(await page.locator('footer .ep-business-trust a[href="https://clutch.co/profile/onsite-it-support"]').count(),1);

  for(const p of profiles){
   stage=`${locale} homepage card/popup/full-profile ${p.id}`;await home(locale);await page.getByRole('button',{name:all,exact:true}).click();
   const card=page.locator(`dialog[open] [data-profile-id="${p.id}"]`);assert.equal(await card.locator('.mc-location + .mc-language-top').count(),1);assert.equal(await card.locator('.mc-language-top li').count(),p.languages.length);assert((await card.innerText()).includes('$'+p.hourly));
   await card.scrollIntoViewIfNeeded();result.cards.push({locale,id:p.id,languagesImmediatelyBelowClassification:true});
   await card.getByRole('button',{name:view,exact:true}).click();await page.waitForLoadState('networkidle');const dialog=page.locator('dialog[open]').last(),cv=dialog.locator(`[data-engineer-cv="${p.id}"]`);assert.equal(await cv.count(),1);
   const text=normalized(await cv.innerText());for(const paragraph of p.presentation.summary[locale])assert(text.includes(normalized(paragraph)));assert.equal(await cv.locator('.cv-engineer-faq details').count(),8);assert(!/Level not yet confirmed|published specialization|These links explain|listed general skills/.test(text));if(p.displayName==='Lee'&&locale==='en'){assert(text.includes('Native'));assert(text.includes('Advanced'));}assert.equal(await cv.locator('.cv-skill-badge').count(),p.skills.length);assert.equal(await cv.locator('.cv-language li').count(),p.languages.length);
   const booking=cv.getByRole('link',{name:locale==='ko'?'이 엔지니어 예약':'Book This Engineer',exact:true});assert((await booking.getAttribute('href')).includes('preferredEngineer='+p.id));await shot(`${locale}-${p.id}-popup-top`);
   await cv.locator('.cv-skill-badge').first().scrollIntoViewIfNeeded();await shot(`${locale}-${p.id}-popup-skills`);result.popups.push({locale,id:p.id,fullSummary:true,categorizedSkills:true,bookingPreserved:true});
   await cv.getByRole('link',{name:locale==='ko'?'전체 프로필 페이지':'Full profile page',exact:true}).click();await page.waitForLoadState('networkidle');assert.equal(page.url(),`${base}${root}/engineers/${p.id}/`);assert.equal(await page.locator('main h1').count(),1);
   const body=normalized(await page.locator('main').innerText());for(const paragraph of p.presentation.summary[locale])assert(body.includes(normalized(paragraph)));assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),`https://onsiteitdesk.com${root}/engineers/${p.id}/`);assert(await page.locator('link[hreflang="en"]').count());assert(await page.locator('link[hreflang="ko"]').count());
   await shot(`${locale}-${p.id}-profile`,true);result.profiles.push({locale,id:p.id,reachedFromHomepagePopup:true});
  }
  stage=locale+' standalone directory';await page.goto(base+root+'/engineers/',{waitUntil:'networkidle'});assert.equal(await page.locator('main [data-profile-id]').count(),10);
  // Test mobile cards and popups through the real homepage directory as well.
  await page.setViewportSize({width:390,height:844});await page.goto(base+root+'/',{waitUntil:'networkidle'});await page.getByRole('button',{name:all,exact:true}).click();
  for(const p of profiles){stage=`${locale} mobile ${p.id}`;const card=page.locator(`dialog[open] [data-profile-id="${p.id}"]`);await card.getByRole('button',{name:view,exact:true}).click();const dialog=page.locator('dialog[open]').last();assert(await dialog.locator(`[data-engineer-cv="${p.id}"]`).count());assert(!(await dialog.evaluate(e=>e.scrollWidth>e.clientWidth+1)));await shot(`${locale}-${p.id}-mobile-popup`);await dialog.getByRole('button',{name:locale==='ko'?'닫기':'Close panel',exact:true}).click();}
  await page.locator('dialog[open]').last().getByRole('button',{name:locale==='ko'?'닫기':'Close panel',exact:true}).click();await page.setViewportSize({width:1440,height:1000});
  // Follow the homepage Services link and the actual directory cards for every URL.
  for(const slug of new Set(platformServices.map(s=>s.slug))){
   stage=`${locale} customer service navigation ${slug}`;await home(locale);await page.locator(`#services a[href="${root}/services/"]`).click();await page.waitForLoadState('networkidle');const card=page.locator(`.ep-service-card a.ep-service-link[href^="${root}/services/${slug}/"]`).first();await card.click();await page.waitForLoadState('networkidle');
   assert.equal(new URL(page.url()).pathname,`${root}/services/${slug}/`);const details=page.locator('.ep-information-grid .cv-section-target');assert(await details.count()>0,'Detailed capabilities must be inside the original visible capabilities section');
   for(const s of platformServices.filter(s=>s.slug===slug)){const section=page.locator('#service-scope-'+s.id),text=normalized(await section.innerText());assert.equal(serviceCommercialDetail[s.id].faq.length,8);assert.equal(await page.locator('#service-planning-'+s.id+' details').count(),8);for(const copy of serviceCommercialDetail[s.id].sections)assert(text.includes(normalized(copy.body[locale])));}
   assert.equal(await page.locator('main h1').count(),1);await details.first().scrollIntoViewIfNeeded();await shot(`${locale}-${slug}-capabilities`);await shot(`${locale}-${slug}-service`,true);
   await page.locator('.cv-service-planning details summary').first().click();assert(await page.locator('.cv-service-planning details[open]').count());
   await page.setViewportSize({width:390,height:844});assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)));await shot(`${locale}-${slug}-mobile-service`);await page.setViewportSize({width:1440,height:1000});result.services.push({locale,slug,reachedFromHomepageDirectory:true,capabilitiesInOriginalSection:true});
  }
  stage=locale+' homepage service popup';await home(locale);await page.locator('#services .ep-service-photo').first().click();const serviceDialog=page.locator('dialog[open]').last();assert(await serviceDialog.locator('.ep-service-popup-detail').count());await shot(`${locale}-homepage-service-popup`);result.servicePopups.push(locale);await serviceDialog.getByRole('button',{name:locale==='ko'?'닫기':'Close panel',exact:true}).click();
 }
 for(const locale of ['en','ko'])for(const slug of ['pricing','book-engineer','get-quotation','become-a-partner','about','contact','blog']){
  stage=`${locale} additional customer route ${slug}`;const response=await page.goto(`${base}/${locale==='ko'?'ko/':''}${slug}/`,{waitUntil:'networkidle'});assert.equal(response.status(),200);assert.equal(await page.locator('main h1').count(),1);if(slug==='about')assert.equal(await page.locator('main .ep-business-trust').count(),1);await shot(`${locale}-${slug}-desktop`,true);await page.setViewportSize({width:390,height:844});assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)));await shot(`${locale}-${slug}-mobile`,true);await page.setViewportSize({width:1440,height:1000});
 }
 stage='unauthorized administration';const denied=await page.request.get(base+'/api/editorial/articles/');assert.equal(denied.status(),401);await page.goto(base+'/admin/blog/',{waitUntil:'networkidle'});await shot('protected-admin-login',true);
 assert.equal(result.javascriptErrors,0);assert.equal(result.hydrationErrors,0);assert.equal(result.popups.length,20);assert.equal(result.profiles.length,20);assert.equal(result.services.length,14);result.status='passed';
}catch(error){result.status='failed';result.stage=stage;result.error=error.name;result.diagnostic=String(error.message).slice(0,1200);process.exitCode=1;}
finally{await browser.close();fs.writeFileSync(`${out}/results.json`,JSON.stringify(result,null,2)+'\n');fs.writeFileSync('verification/predeployment/navigation-gallery.html','<!doctype html><meta charset="utf-8"><h1>Actual customer navigation: before and after</h1><p>Owner-started local website, not standalone mock previews.</p><h2>Before</h2>'+fs.readdirSync('verification/customer-facing-correction/before').filter(f=>f.endsWith('.png')).map(f=>`<p><a href="../customer-facing-correction/before/${f}">${f}</a></p>`).join('')+'<h2>After</h2>'+result.screenshots.map(f=>`<p><a href="after-navigation/${f}">${f}</a></p>`).join(''));}
console.log(`Actual customer navigation: ${result.status}; ${result.popups.length} bilingual popups; ${result.profiles.length} profiles; ${result.services.length} service pages; ${result.screenshots.length} screenshots.`);
