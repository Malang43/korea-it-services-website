import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const {default:AxeBuilder}=require(`${process.env.TEMP}/oit-accessibility/node_modules/@axe-core/playwright`);
const mode=process.argv[2]||'after',base=process.env.AUDIT_BASE||'http://127.0.0.1:3110',out=`seo-audit-reports/2026-12-22/evidence/browser-${mode}`;
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const rows=[],errors=[],failures=[];
const paths=['/','/ko/','/services/remote-smart-hands/','/ko/services/remote-smart-hands/','/services/onsite-it-field-engineering/','/ko/services/onsite-it-field-engineering/'];
try{
 for(const path of paths)for(const width of [390,768,1440]){
  const context=await browser.newContext({viewport:{width,height:950}}),p=await context.newPage();
  await p.route('**/api/**',r=>r.request().method()==='GET'?r.continue():r.abort());
  p.on('pageerror',e=>errors.push({path,width,message:e.message}));
  await p.addInitScript(()=>{window.__seoVitals={lcp:0,cls:0};new PerformanceObserver(l=>{for(const e of l.getEntries())window.__seoVitals.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__seoVitals.cls+=e.value;}).observe({type:'layout-shift',buffered:true});});
  const response=await p.goto(base+path,{waitUntil:'networkidle'});await p.waitForTimeout(500);
  const row={path,width,status:response.status(),...await p.evaluate(()=>({h1:[...document.querySelectorAll('h1')].map(e=>e.textContent),title:document.title,description:document.querySelector('meta[name="description"]')?.content,scrollWidth:document.documentElement.scrollWidth,viewport:innerWidth,...window.__seoVitals,requests:performance.getEntriesByType('resource').length,transferBytes:performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0)}))};
  try{assert.equal(row.status,200);assert.equal(row.h1.length,1);assert(row.scrollWidth<=width+1,`Overflow ${path} ${width}`);}catch(e){failures.push(e.message);}
  if(mode==='after'&&width!==768){
   // Render offscreen content before checking contrast. content-visibility:auto
   // can otherwise leave skipped layout boxes under axe's color sampling.
   await p.addStyleTag({content:'*{content-visibility:visible!important}'});
   const scan=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();row.accessibility=scan.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)}));if(row.accessibility.length)failures.push(`Accessibility ${path} ${width}`);
  }
  await p.screenshot({path:`${out}/${path.replaceAll('/','-')||'home'}-${width}.png`,fullPage:true,style:'*{content-visibility:visible!important}'});
  await p.screenshot({path:`${out}/${path.replaceAll('/','-')||'home'}-${width}-viewport.png`});
  rows.push(row);await context.close();
 }
}finally{await browser.close();}
fs.writeFileSync(`${out}/results.json`,JSON.stringify({mode,base,checkedAt:new Date().toISOString(),method:'Headless local Chromium; one unthrottled observation per page/viewport, not field CWV or Lighthouse. API writes blocked.',rows,errors,failures},null,2));
console.log(JSON.stringify({mode,pages:paths.length,views:rows.length,errors:errors.length,failures}));
if(failures.length||errors.length)process.exitCode=1;
