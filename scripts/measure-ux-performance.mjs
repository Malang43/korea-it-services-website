import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const tooling=path.join(process.env.TEMP,'oit-browser/node_modules');
const {default:lighthouse}=await import(pathToFileURL(path.join(tooling,'lighthouse/core/index.js')));
const {launch}=await import(pathToFileURL(path.join(tooling,'chrome-launcher/dist/index.js')));
const base=process.env.UX_BASE_URL||'http://127.0.0.1:3106',stage=process.env.UX_PERF_STAGE||'final',trials=Number(process.env.UX_PERF_TRIALS||1);
const out=`verification/performance-final/${stage}`;fs.mkdirSync(out,{recursive:true});
const chrome=await launch({chromePath:process.env.UX_CHROME_PATH||path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1243/chrome-win64/chrome.exe'),chromeFlags:['--headless','--no-first-run']});
const results=[],locales=(process.env.UX_PERF_LOCALES||'en,ko').split(',');
try{for(let trial=1;trial<=trials;trial++)for(const locale of locales){
 const result=await lighthouse(`${base}/${locale==='ko'?'ko/':''}`,{port:chrome.port,output:['json','html'],logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']});
 const r=result.lhr,requests=r.audits['network-requests'].details.items;
 if(process.env.UX_PERF_TRACE==='true')fs.writeFileSync(`${out}/trace-${locale}-${trial}.json`,JSON.stringify(result.artifacts.Trace));
 fs.writeFileSync(`${out}/lighthouse-${locale}-${trial}.json`,JSON.stringify(r));fs.writeFileSync(`${out}/lighthouse-${locale}-${trial}.html`,result.report[1]);
 const observation={trial,locale,performance:r.categories.performance.score,accessibility:r.categories.accessibility.score,seo:r.categories.seo.score,lcp:r.audits['largest-contentful-paint'].numericValue,cls:r.audits['cumulative-layout-shift'].numericValue,tbt:r.audits['total-blocking-time'].numericValue,fcp:r.audits['first-contentful-paint'].numericValue,speedIndex:r.audits['speed-index'].numericValue,lighthouseVersion:r.lighthouseVersion,userAgent:r.environment.networkUserAgent,throttling:r.configSettings.throttling,screenEmulation:r.configSettings.screenEmulation,runtimeError:r.runtimeError,mainThread:r.audits['mainthread-work-breakdown'].details.items,initialMapRequests:requests.filter(x=>new URL(x.url).hostname==='tile.openstreetmap.org'),imageRequests:requests.filter(x=>x.resourceType==='Image').map(x=>({url:x.url,bytes:x.transferSize})),resourceBytes:Object.fromEntries(['Document','Script','Stylesheet','Image','Font'].map(type=>[type,requests.filter(x=>x.resourceType===type).reduce((sum,x)=>sum+x.transferSize,0)]))};
 results.push(observation);console.log(JSON.stringify({trial,locale,score:observation.performance,lcp:observation.lcp,tbt:observation.tbt,cls:observation.cls}));
}}finally{await chrome.kill();}
const median=xs=>[...xs].sort((a,b)=>a-b)[Math.floor(xs.length/2)];
fs.writeFileSync(`${out}/summary.json`,JSON.stringify({scope:'Unmodified default Lighthouse mobile configuration on local production build. No resource interception, content hiding, audit detection or throttling changes. Not field Core Web Vitals. Local noindex intentionally reduces SEO score.',base,stage,trials,results,medians:locales.map(locale=>({locale,...Object.fromEntries(['performance','accessibility','lcp','tbt','cls','fcp','speedIndex'].map(key=>[key,median(results.filter(x=>x.locale===locale).map(x=>x[key]))]))}))},null,2));
