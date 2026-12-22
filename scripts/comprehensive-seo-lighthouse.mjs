import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const tooling=path.join(process.env.TEMP,'oit-browser/node_modules');
const {default:lighthouse}=await import(pathToFileURL(path.join(tooling,'lighthouse/core/index.js')));
const {launch}=await import(pathToFileURL(path.join(tooling,'chrome-launcher/dist/index.js')));
const {default:desktop}=await import(pathToFileURL(path.join(tooling,'lighthouse/core/config/desktop-config.js')));
const mode=process.argv[2]||'after',out=`seo-audit-reports/2026-12-22/evidence/lighthouse-${mode}`;
fs.mkdirSync(out,{recursive:true});
const chrome=await launch({chromePath:path.join(process.env.LOCALAPPDATA,'ms-playwright/chromium-1243/chrome-win64/chrome.exe'),chromeFlags:['--headless','--no-first-run']});
const rows=[];
try{for(const route of ['/','/services/remote-smart-hands/'])for(const profile of ['mobile','desktop']){
 const result=await lighthouse(`http://127.0.0.1:3110${route}`,{port:chrome.port,output:'json',logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']},profile==='desktop'?desktop:undefined);
 const r=result.lhr;
 fs.writeFileSync(`${out}/${route==='/'?'home':'hands'}-${profile}.json`,JSON.stringify(r));
 rows.push({route,profile,performance:r.categories.performance.score,accessibility:r.categories.accessibility.score,seo:r.categories.seo.score,lcp:r.audits['largest-contentful-paint'].numericValue,cls:r.audits['cumulative-layout-shift'].numericValue,tbt:r.audits['total-blocking-time'].numericValue,runtimeError:r.runtimeError});
}}finally{await chrome.kill();}
fs.writeFileSync(`${out}/summary.json`,JSON.stringify({mode,method:'Single local Lighthouse observation per page/profile. Local noindex intentionally reduces SEO score. Not field CWV; compare with caution.',rows},null,2));
console.log(JSON.stringify(rows));
