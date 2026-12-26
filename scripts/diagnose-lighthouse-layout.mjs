// Altered CSS on a local diagnostic proxy. Never use these as release scores.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const tooling=path.join(process.env.TEMP,'oit-browser/node_modules');
const {default:lighthouse}=await import(pathToFileURL(path.join(tooling,'lighthouse/core/index.js')));
const {launch}=await import(pathToFileURL(path.join(tooling,'chrome-launcher/dist/index.js')));
const base=process.env.UX_BASE_URL||'http://127.0.0.1:3106';
let css='';
const server=http.createServer(async(req,res)=>{try{
 const upstream=await fetch(base+req.url),headers=Object.fromEntries(upstream.headers);
 delete headers['content-encoding'];delete headers['content-length'];delete headers['transfer-encoding'];
 let body=Buffer.from(await upstream.arrayBuffer());
 if(headers['content-type']?.includes('text/html'))body=Buffer.from(body.toString().replace('</head>',`<style>${css}</style></head>`));
 res.writeHead(upstream.status,headers);res.end(body);
}catch{res.writeHead(502);res.end();}});
await new Promise(resolve=>server.listen(3107,'127.0.0.1',resolve));
const chrome=await launch({chromePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',chromeFlags:['--headless','--no-first-run']});
const cases=[['baseline',''],['hero-only','main>.ep-content,main>.commercial-scope,main>.emergency-support,.ep-footer,.ep-support{display:none!important}'],['without-services','.ep-services{display:none!important}'],['without-engineers','.ep-engineers{display:none!important}'],['without-coverage','#coverage{display:none!important}'],['without-footer','.ep-footer{display:none!important}'],['without-containment','*{content-visibility:visible!important;contain:none!important;contain-intrinsic-size:none!important}'],['system-font','html body,html body *{font-family:Arial,sans-serif!important}'],['baseline-repeat','']],results=[];
try{for(const [name,override] of cases){
 if(process.env.UX_LAYOUT_CASES&&!process.env.UX_LAYOUT_CASES.split(',').includes(name))continue;
 css=override;
 const result=await lighthouse('http://127.0.0.1:3107/',{port:chrome.port,output:'json',logLevel:'error',onlyCategories:['performance']});
 const r=result.lhr,row={name,score:r.categories.performance.score,lcp:r.audits['largest-contentful-paint'].numericValue,fcp:r.audits['first-contentful-paint'].numericValue,tbt:r.audits['total-blocking-time'].numericValue,mainThread:r.audits['mainthread-work-breakdown'].details.items};
 results.push(row);console.log(JSON.stringify(row));
}}finally{await chrome.kill();await new Promise(resolve=>server.close(resolve));fs.mkdirSync('verification/performance-final/lighthouse-isolation',{recursive:true});fs.writeFileSync('verification/performance-final/lighthouse-isolation/diagnostics.json',JSON.stringify({scope:'Altered-page CSS isolation only, not real acceptance scores.',results},null,2));}
