import fs from 'node:fs';
import {createRequire} from 'node:module';
import {loadTypeScript as load} from './test-loader.mjs';
const out='verification/customer-facing-correction/before';fs.mkdirSync(out,{recursive:true});
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),{publishedEngineers}=load('src/lib/engineers.ts');
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const result={checkedAt:new Date().toISOString(),localBuild:fs.readFileSync('.next/BUILD_ID','utf8').trim(),pages:[],popups:[]};
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),response=await page.goto('http://127.0.0.1:3103/',{waitUntil:'networkidle'});result.http=response.status();result.servedLatestCompletedBuild=(await response.text()).includes(result.localBuild);
 for(const locale of ['en','ko']){
  await page.goto('http://127.0.0.1:3103/'+(locale==='ko'?'ko/':''),{waitUntil:'networkidle'});await page.locator('#engineers').scrollIntoViewIfNeeded();await page.screenshot({path:`${out}/${locale}-homepage-cards.png`});
  await page.getByRole('button',{name:locale==='en'?'View All Engineers':'전체 엔지니어 보기',exact:true}).click();
  for(const engineer of publishedEngineers){
   await page.locator(`dialog[open] [data-profile-id="${engineer.id}"]`).getByRole('button',{name:locale==='en'?'View Profile':'프로필 보기',exact:true}).click();
   const dialog=page.locator('dialog[open]').last(),text=await dialog.innerText();result.popups.push({locale,id:engineer.id,hasProfessionalSummary:text.includes(locale==='en'?'Professional summary':'전문 요약'),hasCategorizedCv:await dialog.locator('.cv-panel').count()>0,text});await page.screenshot({path:`${out}/${locale}-${engineer.id}-popup.png`});await dialog.getByRole('button',{name:locale==='en'?'Close panel':'닫기',exact:true}).click();
  }
  await page.locator('dialog[open]').last().getByRole('button',{name:locale==='en'?'Close panel':'닫기',exact:true}).click();
  const link=page.locator(`#services a.ep-service-link[href="/${locale==='ko'?'ko/':''}services/network-infrastructure/"]`).first();await link.click();await page.waitForLoadState('networkidle');await page.screenshot({path:`${out}/${locale}-network-service-top.png`});result.pages.push({locale,url:page.url(),expandedSections:await page.locator('.cv-section-target').count(),expandedTop:await page.locator('.cv-section-target').first().evaluate(e=>e.getBoundingClientRect().top+scrollY)});
 }
}finally{await browser.close();fs.writeFileSync(`${out}/results.json`,JSON.stringify(result,null,2)+'\n');}
console.log(`Actual before navigation captured; latest completed build match: ${result.servedLatestCompletedBuild}; ${result.popups.length} popup records.`);
