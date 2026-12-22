import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const out='seo-audit-reports/2026-12-22/evidence',base='http://127.0.0.1:3110';
const b=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const result={passed:false,checks:[],posts:0,errors:[]};
try{
 const context=await b.newContext({viewport:{width:390,height:950}}),p=await context.newPage();
 await p.route('**/api/**',r=>{if(r.request().method()!=='GET'){result.posts++;return r.abort();}return r.continue();});
 p.on('pageerror',e=>result.errors.push(e.message));
 for(const locale of ['en','ko']){
  const ko=locale==='ko',prefix=ko?'/ko':'';
  await p.goto(base+prefix+'/',{waitUntil:'networkidle'});
  const menu=p.locator('header .ep-menu');await menu.click();await assert.doesNotReject(()=>p.locator('#ep-navigation.is-open').waitFor());assert.equal(await menu.getAttribute('aria-expanded'),'true');await menu.click();
  const language=p.locator('header .ep-language');assert.equal(await language.getAttribute('href'),ko?'/':'/ko/');await language.click();await p.waitForLoadState('networkidle');assert.equal(new URL(p.url()).pathname,ko?'/':'/ko/');
  result.checks.push({locale,mobileNavigation:true,languageSwitch:true});
  await p.goto(base+prefix+'/pricing/',{waitUntil:'networkidle'});
  await p.getByLabel(ko?'엔지니어 유형':'Engineer category',{exact:false}).selectOption('L2');
  await p.getByLabel(ko?'엔지니어 수':'Number of engineers',{exact:true}).fill('2');
  await p.getByLabel(ko?'엔지니어 1명당 일일 기본 시간':'Base hours per engineer per day',{exact:true}).fill('2');
  await p.waitForFunction(()=>document.querySelector('.kt-estimate-total')?.textContent.includes('236'));
  const quote=await p.locator('.kt-estimate-summary a[href*="get-quotation"]').first().getAttribute('href'),q=new URL(quote,base);
  assert.equal(q.searchParams.get('engineers'),'2');assert.equal(q.searchParams.get('duration'),'2');
  result.checks.push({locale,calculatorLabour:236,quotationParameters:true});
  await p.goto(base+prefix+'/book-engineer/?preferredEngineer=oit-188e7c63f710',{waitUntil:'networkidle'});
  const selected=p.locator('select[name="preferredEngineer"]');assert.equal(await selected.inputValue(),'oit-188e7c63f710');assert.equal(await selected.locator('option').count(),11);
  await selected.selectOption('oit-107b7b350409');assert.equal(await selected.inputValue(),'oit-107b7b350409');assert((await p.locator('.booking-rate').innerText()).includes('79'));
  for(const name of ['name','email','address','message'])assert(await p.locator(`[name="${name}"]`).count());
  assert(await p.locator('.oit-short-booking form button[type="submit"], .oit-short-booking form > button').isDisabled());
  result.checks.push({locale,currentSimplifiedBooking:true,tenEngineerOptions:true,individualSelection:true,previewDeliveryDisabled:true});
  // Quotation retains the multi-step flow; check first stage without submission.
  await p.goto(base+prefix+'/get-quotation/',{waitUntil:'networkidle'});
  assert(await p.locator('main form').count());assert(await p.locator('main input,main textarea,main select').count()>3);
  result.checks.push({locale,quotationFormRenders:true});
 }
 assert.equal(result.posts,0);assert.equal(result.errors.length,0);result.passed=true;
}catch(e){result.failure=e.message;process.exitCode=1;}finally{await b.close();fs.writeFileSync(out+'/interaction-results.json',JSON.stringify(result,null,2));}
console.log(JSON.stringify(result));
