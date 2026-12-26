// Diagnostic CSS isolation only. These altered pages are never acceptance scores.
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const base=process.env.UX_BASE_URL||'http://127.0.0.1:3106';
const html=await(await fetch(base+'/')).text(),results=[];
const cases=[
 ['baseline',''],
 ['hero-only','main>.ep-content,main>.commercial-scope,main>.emergency-support,.ep-footer,.ep-support{display:none!important}'],
 ['without-hero','.ep-hero{display:none!important}'],
 ['without-services','.ep-services{display:none!important}'],
 ['without-engineers','.ep-engineers{display:none!important}'],
 ['without-coverage','#coverage{display:none!important}'],
 ['without-footer','.ep-footer{display:none!important}'],
 ['without-lower-copy','.commercial-scope,.field-notes,.emergency-support,.ep-how,.ep-tech{display:none!important}'],
 ['system-font','html body,html body *{font-family:Arial,sans-serif!important}'],
 ['natural-wrapping','*{text-wrap:wrap!important;word-break:normal!important}'],
 ['production-word-break','html[lang=en] body{word-break:keep-all!important}'],
 ['without-korean-label','.ep-language{display:none!important}'],
 ['explicit-korean-fallback','html[lang=en] body{font-family:LocalLatinSubset,Arial,"Malgun Gothic",sans-serif!important}'],
 ['inline-size-containment','.ep-hero-content,.ep-service-card,.mc-person-card{contain:inline-size layout style!important}'],
 ['no-intrinsic-grids','.ep-service-grid,.kt-coverage,.ep-footer-main,.mc-featured-carousel,.ep-how,.commercial-scope>.kt-container{display:block!important}'],
 ['baseline-repeat',''],
];
const browser=await chromium.launch({executablePath:process.env.UX_CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try{for(const [name,css] of cases){
 if(process.env.UX_LAYOUT_CASES&&!process.env.UX_LAYOUT_CASES.split(',').includes(name))continue;
 const context=await browser.newContext({viewport:{width:412,height:823},deviceScaleFactor:1.75,isMobile:true,hasTouch:true}),page=await context.newPage(),cdp=await context.newCDPSession(page);
 await cdp.send('Performance.enable');await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 await page.route(base+'/',route=>route.fulfill({contentType:'text/html',body:html.replace('</head>',`<style>${css}</style></head>`)}));
 await page.goto(base+'/',{waitUntil:'load'});await page.waitForTimeout(4000);
 const metrics=Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
 const blocks=await page.locator('main > *,main > .ep-content > *').evaluateAll(es=>es.map(e=>({className:e.className,height:e.getBoundingClientRect().height})));
 results.push({name,metrics,blocks});console.log(JSON.stringify({name,layout:metrics.LayoutDuration,style:metrics.RecalcStyleDuration,script:metrics.ScriptDuration}));
 await context.close();
}}finally{await browser.close();fs.mkdirSync('verification/performance-final/layout-isolation',{recursive:true});fs.writeFileSync('verification/performance-final/layout-isolation/sections.json',JSON.stringify({scope:'Diagnostic altered CSS only, not real performance acceptance tests.',results},null,2));}
