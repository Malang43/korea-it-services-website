import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const mode=process.argv[2]||'before',out=`verification/predeployment/${mode}`;fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const results=[];
try{for(const width of [390,1440])for(const route of ['/','/services/network-infrastructure/'])for(let run=1;run<=3;run++){
 const context=await browser.newContext({viewport:{width,height:900}});const page=await context.newPage();
 await page.addInitScript(()=>{window.__vitals={lcp:0,cls:0};new PerformanceObserver(list=>{for(const e of list.getEntries())window.__vitals.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__vitals.cls+=e.value;}).observe({type:'layout-shift',buffered:true});});
 const response=await page.goto('http://127.0.0.1:3103'+route,{waitUntil:'networkidle'});await page.waitForTimeout(700);
 results.push({route,width,run,status:response.status(),...await page.evaluate(()=>({...window.__vitals,resourceRequests:performance.getEntriesByType('resource').length,transferBytes:performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0),navigationMs:performance.getEntriesByType('navigation')[0].duration}))});
 if(run===1){if(route==='/')await page.locator('#engineers').scrollIntoViewIfNeeded();await page.screenshot({path:`${out}/${route==='/'?'cards':'network'}-${width}.png`,fullPage:route!=='/'});}
 await context.close();
}}finally{await browser.close();}
fs.writeFileSync(`${out}/performance.json`,JSON.stringify({method:'Fresh Chromium contexts, unthrottled local laboratory measurements; not field Core Web Vitals. INP not measured.',results},null,2)+'\n');console.log(`${mode}: ${results.length} local measurements saved.`);
