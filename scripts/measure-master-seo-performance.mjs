import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const tooling=path.join(process.env.TEMP,'oit-browser/node_modules');
const {default:lighthouse}=await import(pathToFileURL(path.join(tooling,'lighthouse/core/index.js')));
const {launch}=await import(pathToFileURL(path.join(tooling,'chrome-launcher/dist/index.js')));
const actual=(process.env.PERF_MODE||'').startsWith('devtools')||process.env.PERF_MODE==='confirm-home-devtools';
const confirmation=(process.env.PERF_MODE||'').startsWith('confirm-home');
const outputName=process.env.PERF_OUTPUT||(confirmation?(actual?'performance-home-actual':'performance-home-confirmation'):process.env.PERF_MODE==='clean'?'performance-clean':actual?(process.env.PERF_MODE==='devtools-final'?'performance-devtools-final':'performance-devtools'):'performance-final');
assert(/^[a-z0-9-]+$/.test(outputName));
const out='verification/master-seo-2026-12-31/'+outputName;fs.mkdirSync(out,{recursive:true});
const targets={baseline:'http://127.0.0.1:3106',candidate:process.env.PERF_CANDIDATE||(confirmation?'http://127.0.0.1:3108':'http://127.0.0.1:3104')};
const routes=process.env.PERF_ROUTES==='desktop'?['/services/desktop-euc-support/']:confirmation||process.env.PERF_ROUTES==='home'?['/']:actual?['/services/microsoft-endpoint-support/']:['/','/services/microsoft-endpoint-support/'];const results=[];let settings;
const locales=process.env.PERF_LOCALE?[process.env.PERF_LOCALE]:confirmation?['en']:['en','ko'];
const trialCount=Number(process.env.PERF_TRIALS||3);assert([3,5].includes(trialCount));
for(let trial=1;trial<=trialCount;trial++)for(const route of routes)for(const locale of locales)for(const target of trial%2?['baseline','candidate']:['candidate','baseline']){
 const url=targets[target]+(locale==='ko'?'/ko':'')+route;
 const file=`${out}/${target}-${locale}-${route==='/'?'home':route.includes('desktop-euc')?'desktop':'endpoint'}-${trial}.json`;
 let r;
 const valid=a=>!a.runtimeError&&typeof a.categories.performance.score==='number'&&['largest-contentful-paint','total-blocking-time','first-contentful-paint','cumulative-layout-shift','speed-index'].every(id=>Number.isFinite(a.audits[id].numericValue));
 if(fs.existsSync(file)){r=JSON.parse(fs.readFileSync(file));if(!valid(r)){fs.renameSync(file,file+'.failed-'+Date.now());r=undefined;}}
 if(!r){
  const chrome=await launch({chromePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`,chromeFlags:['--headless','--no-first-run']});
  try{const result=await lighthouse(url,{port:chrome.port,output:'json',logLevel:'error',onlyCategories:['performance'],...(actual?{throttlingMethod:'devtools'}:{})});r=result.lhr;fs.writeFileSync(file,JSON.stringify(r));}finally{await chrome.kill();}
 }
 assert(valid(r),'Invalid audit, excluded from valid trial counts: '+JSON.stringify(r.runtimeError||r.runWarnings));
 const config={throttling:r.configSettings.throttling,method:r.configSettings.throttlingMethod,screen:r.configSettings.screenEmulation,formFactor:r.configSettings.formFactor};
 if(settings)assert.deepEqual(config,settings);else settings=config;
 const row={target,locale,route,trial,score:Math.round(r.categories.performance.score*100),...Object.fromEntries([['lcp','largest-contentful-paint'],['tbt','total-blocking-time'],['fcp','first-contentful-paint'],['cls','cumulative-layout-shift'],['speedIndex','speed-index']].map(([key,id])=>[key,r.audits[id].numericValue])),timestamp:r.fetchTime,version:r.lighthouseVersion,benchmark:r.environment.benchmarkIndex};
 results.push(row);console.log(JSON.stringify(row));
}
const median=values=>values.sort((a,b)=>a-b)[Math.floor(values.length/2)];
const medians=routes.flatMap(route=>locales.flatMap(locale=>Object.keys(targets).map(target=>({route,locale,target,...Object.fromEntries(['score','lcp','tbt','fcp','cls','speedIndex'].map(k=>[k,median(results.filter(r=>r.target===target&&r.locale===locale&&r.route===route).map(r=>r[k]))]))}))));
fs.writeFileSync(out+'/summary.json',JSON.stringify({targets,settings,trials:trialCount,runs:results.length,conditions:'Sequential alternating cold-cache runs; same physical host, Chrome binary, Lighthouse version, loopback HTTP transport, Next production mode, identical frozen local copy of verified production CMS payload and process publication flag. Live CMS network latency is excluded from this content-change comparison. No builds or browser tests run concurrently. Local noindex is intentional. Lab TBT is not field INP.',results,medians},null,2));
assert.equal(results.length,routes.length*locales.length*2*trialCount);console.log(JSON.stringify({medians},null,2));
