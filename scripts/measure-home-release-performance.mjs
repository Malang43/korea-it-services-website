import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const tooling=path.join(process.env.TEMP,'oit-browser/node_modules');
const {default:lighthouse}=await import(pathToFileURL(path.join(tooling,'lighthouse/core/index.js')));
const {launch}=await import(pathToFileURL(path.join(tooling,'chrome-launcher/dist/index.js')));
const out=process.env.PERF_OUTPUT||'verification/home-performance-release/comparison';fs.mkdirSync(out,{recursive:true});
const targets={production:'https://onsiteitdesk.com',local:process.env.UX_BASE_URL||'http://127.0.0.1:3104'};
const chrome=await launch({chromePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`,chromeFlags:['--headless','--no-first-run']});
const results=[];let auditSettings;
try{for(let trial=1;trial<=Number(process.env.PERF_TRIALS||3);trial++)for(const locale of ['en','ko'])for(const target of trial%2?['production','local']:['local','production']){
 const url=targets[target]+(locale==='ko'?'/ko/':'/');
 const result=await lighthouse(url,{port:chrome.port,output:['json','html'],logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']});
 const r=result.lhr,requests=r.audits['network-requests'].details.items;
 fs.writeFileSync(`${out}/${target}-${locale}-${trial}.json`,JSON.stringify(r));fs.writeFileSync(`${out}/${target}-${locale}-${trial}.html`,result.report[1]);
 if(trial===1)fs.writeFileSync(`${out}/trace-${target}-${locale}.json`,JSON.stringify(result.artifacts.Trace));
 const settings={throttling:r.configSettings.throttling,throttlingMethod:r.configSettings.throttlingMethod,screenEmulation:r.configSettings.screenEmulation,formFactor:r.configSettings.formFactor};
 if(auditSettings)assert.deepEqual(settings,auditSettings);else auditSettings=settings;
 const row={target,locale,trial,url,timestamp:r.fetchTime,lighthouseVersion:r.lighthouseVersion,userAgent:r.environment.networkUserAgent,benchmarkIndex:r.environment.benchmarkIndex,performance:Math.round(r.categories.performance.score*100),accessibility:Math.round(r.categories.accessibility.score*100),seo:Math.round(r.categories.seo.score*100),...Object.fromEntries([['lcp','largest-contentful-paint'],['tbt','total-blocking-time'],['cls','cumulative-layout-shift'],['fcp','first-contentful-paint'],['speedIndex','speed-index']].map(([key,audit])=>[key,r.audits[audit].numericValue])),runtimeError:r.runtimeError,mainThread:r.audits['mainthread-work-breakdown'].details.items,resourceBytes:Object.fromEntries(['Document','Script','Stylesheet','Image','Font'].map(type=>[type,requests.filter(x=>x.resourceType===type).reduce((sum,x)=>sum+x.transferSize,0)])),initialMapTileRequests:requests.filter(x=>new URL(x.url).hostname==='tile.openstreetmap.org').length,badgeRequests:requests.filter(x=>x.url.includes('/.netlify/scripts/hud')).map(x=>({url:x.url,bytes:x.transferSize})),unusedJs:r.audits['unused-javascript'].details?.overallSavingsBytes,unusedCss:r.audits['unused-css-rules'].details?.overallSavingsBytes};
 results.push(row);console.log(JSON.stringify({target,locale,trial,performance:row.performance,lcp:row.lcp,tbt:row.tbt,cls:row.cls}));
}}finally{await chrome.kill();}
const median=xs=>[...xs].sort((a,b)=>a-b)[Math.floor(xs.length/2)];
const medians=Object.keys(targets).flatMap(target=>['en','ko'].map(locale=>({target,locale,...Object.fromEntries(['performance','accessibility','lcp','tbt','cls','fcp','speedIndex'].map(k=>[k,median(results.filter(r=>r.target===target&&r.locale===locale).map(r=>r[k]))]))})));
fs.writeFileSync(`${out}/summary.json`,JSON.stringify({scope:'Same machine, Chrome binary, Lighthouse version and unmodified default mobile settings; three cold-browser-cache trials per target/locale, alternating target order each round. No resource interception, audit detection or content overrides. Production includes hosting/CDN/HTTPS and Netlify badge; local is next start over loopback HTTP, so hosting transport is not identical. Local noindex intentionally affects SEO score. These are lab results, not field Core Web Vitals.',targets,auditSettings,results,medians},null,2));
assert.equal(results.length,Number(process.env.PERF_TRIALS||3)*4);assert(!results.some(r=>r.runtimeError));
console.log(JSON.stringify({medians},null,2));
