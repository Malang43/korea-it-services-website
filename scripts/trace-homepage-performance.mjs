import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium,devices}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const browser=await chromium.launch({executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const page=await browser.newPage({...devices['Pixel 7']}),cdp=await page.context().newCDPSession(page);
await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
await cdp.send('Tracing.start',{categories:'devtools.timeline,blink.user_timing,disabled-by-default-devtools.timeline,disabled-by-default-devtools.timeline.stack',transferMode:'ReturnAsStream'});
await page.goto(process.env.UX_BASE_URL||'http://127.0.0.1:3106',{waitUntil:'load'});await page.waitForTimeout(5000);
const completed=new Promise(resolve=>cdp.once('Tracing.tracingComplete',resolve));await cdp.send('Tracing.end');const {stream}=await completed;
let data='';while(true){const chunk=await cdp.send('IO.read',{handle:stream});data+=chunk.data;if(chunk.eof)break;}
await cdp.send('IO.close',{handle:stream});
fs.writeFileSync('verification/performance-final/home-trace.json',data);
console.log(await page.evaluate(()=>({wordBreak:getComputedStyle(document.body).wordBreak,nodes:document.querySelectorAll('*').length,fonts:document.fonts.status})));
await browser.close();
const trace=JSON.parse(data),events=trace.traceEvents.filter(e=>['Layout','UpdateLayoutTree','RecalculateStyles','FunctionCall','EvaluateScript','ParseHTML'].includes(e.name)).sort((a,b)=>(b.dur||0)-(a.dur||0));
console.log(JSON.stringify(events.slice(0,12),null,2));
