import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),AxeBuilder=require(`${process.env.TEMP}/oit-accessibility/node_modules/@axe-core/playwright`).default;
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`}),results=[];
try{for(const locale of ['en','ko'])for(const width of [390,1440]){
 const context=await browser.newContext({viewport:{width,height:900}}),page=await context.newPage();
 for(const slug of (process.argv[2]==='homepages'?['']:['','engineers','services/network-infrastructure','book-engineer','get-quotation','become-a-partner','pricing','about','blog'])){
 const route=`/${locale==='ko'?'ko/':''}${slug?slug+'/':''}`;await page.goto('http://127.0.0.1:3103'+route,{waitUntil:'networkidle'});
 const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();results.push({route,width,violations:audit.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)}))});
 }await context.close();
}}finally{await browser.close();}
fs.mkdirSync('verification/predeployment',{recursive:true});fs.writeFileSync(`verification/predeployment/accessibility${process.argv[2]==='homepages'?'-homepage-final':''}.json`,JSON.stringify({checkedAt:new Date().toISOString(),method:'Automated axe WCAG2 A/AA and2.1AA; not a complete manual accessibility certification',results},null,2)+'\n');const failures=results.filter(r=>r.violations.length);console.log(`Accessibility: ${results.length} actual route/viewport checks; ${failures.length} with findings.`);if(failures.length)process.exitCode=1;
