import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const stage=process.argv[2]||'before',out=`${process.env.CAPTURE_OUTPUT||'verification/home-simplification'}/${stage}`;
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const measurements=[];
try{for(const locale of ['en','ko'])for(const width of [1440,390]){
 const page=await browser.newPage({viewport:{width,height:1000}});
 await page.goto(`${process.env.PREVIEW_BASE||'http://127.0.0.1:3103'}/${locale==='ko'?'ko/':''}`,{waitUntil:'networkidle'});
 await page.addStyleTag({content:'*{content-visibility:visible!important}nextjs-portal{display:none!important}'});
 for(let y=0;y<await page.locator('body').evaluate(e=>e.scrollHeight);y+=800){await page.evaluate(y=>window.scrollTo(0,y),y);await page.waitForTimeout(80);}
 await page.addStyleTag({content:'nextjs-portal{display:none!important}'});
 await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(300);
 await page.screenshot({path:`${out}/${locale}-${width}-homepage.png`,fullPage:true});
 for(const [name,selector] of [['services','.ep-service-grid'],['engineers','#engineers'],['emergency','.emergency-support'],['coverage',stage==='before'?'.kt-coverage-section':'.home-support-coverage']]){const el=page.locator(selector).first();if(await el.count())await el.screenshot({path:`${out}/${locale}-${width}-${name}.png`,style:'.ep-header,.skip-link,.ep-support{visibility:hidden!important}'});}
 measurements.push({locale,width,...await page.evaluate(()=>({height:document.body.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth,resources:performance.getEntriesByType('resource').map(r=>({name:r.name.split('/').pop(),bytes:r.transferSize})),navigation:performance.getEntriesByType('navigation')[0].toJSON()}))});
 await page.close();
}}finally{await browser.close();}
fs.writeFileSync(`${out}/measurements.json`,JSON.stringify(measurements,null,2));
