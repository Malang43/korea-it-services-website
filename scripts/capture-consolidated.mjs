import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const stage=process.argv[2]||'before',out=`verification/consolidated/${stage}`;fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const results=[];
try{const page=await browser.newPage();
if(stage==='research'){
for(const [name,url] of [['fieldnation','https://fieldnation.com/find-talent/how-it-works'],['ibm','https://www.ibm.com/services/technology-lifecycle-services'],['computacenter','https://www.computacenter.com/'],['parkplace','https://www.parkplacetechnologies.com/']])for(const width of [1366,390]){
await page.setViewportSize({width,height:900});try{await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await page.waitForTimeout(2500);await page.screenshot({path:`${out}/${name}-${width}.png`,fullPage:true});results.push({name,width,title:await page.title(),url:page.url()});}catch(e){results.push({name,width,error:e.message});}}
}else for(const locale of ['en','ko'])for(const width of [1920,1366,768,390]){
await page.setViewportSize({width,height:1000});await page.goto(`http://127.0.0.1:3103/${locale==='ko'?'ko/':''}`,{waitUntil:'load',timeout:120000});await page.waitForTimeout(1500);await page.screenshot({path:`${out}/${locale}-${width}-full.png`,fullPage:true,style:'*{content-visibility:visible!important}'});
const clean=await page.addStyleTag({content:'.ep-header{position:static!important}.ep-support{visibility:hidden!important}'});
for(const [name,selector]of [['header','.ep-header'],['engineers','#engineers'],['how','.ep-how'],['scope','.commercial-scope,main > .kt-section'],['emergency','.emergency-support'],['footer','footer']]){const el=page.locator(selector).first();if(await el.count())await el.screenshot({path:`${out}/${locale}-${width}-${name}.png`,animations:'disabled'});}
await clean.evaluate(e=>e.remove());
results.push({locale,width,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),title:await page.title()});}
}finally{await browser.close();}fs.writeFileSync(`${out}/results.json`,JSON.stringify(results,null,2));console.log(JSON.stringify(results));
