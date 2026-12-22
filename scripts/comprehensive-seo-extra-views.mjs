import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const out='seo-audit-reports/2026-12-22/evidence/remaining-service-views';fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const rows=[],errors=[];
try{for(const slug of ['network-infrastructure','server-data-center','desktop-euc-support','av-workplace-technology','it-asset-lifecycle','it-equipment-supply-fiber-optics','microsoft-endpoint-support','structured-cabling-migration','onsite-it-field-engineering'])for(const locale of ['en','ko'])for(const width of [390,1440]){
 const c=await b.newContext({viewport:{width,height:950}}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));
 const url=`http://127.0.0.1:3110/${locale==='ko'?'ko/':''}services/${slug}/`,r=await p.goto(url,{waitUntil:'networkidle'});
 assert.equal(r.status(),200);assert.equal(await p.locator('h1').count(),1);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await p.screenshot({path:`${out}/${locale}-${slug}-${width}.png`});
 if(['onsite-it-field-engineering','microsoft-endpoint-support','structured-cabling-migration'].includes(slug)){
  const panel=p.locator('.cv-panel').filter({has:p.getByRole('heading',{name:locale==='ko'?'요금과 엔지니어 요청':'Pricing and engineer requests',exact:true})});
  assert((await panel.innerText()).includes('L1 USD 39'));
  await panel.screenshot({path:`${out}/${locale}-${slug}-${width}-pricing.png`});
 }
 rows.push({slug,locale,width,status:r.status(),h1:await p.locator('h1').innerText()});await c.close();
}}finally{await b.close();fs.writeFileSync(`${out}/results.json`,JSON.stringify({rows,errors},null,2));}
assert.equal(errors.length,0);console.log(`PASS ${rows.length} additional service-page viewport captures.`);
