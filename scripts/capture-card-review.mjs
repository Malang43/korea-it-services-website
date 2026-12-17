import fs from 'node:fs';import {createRequire} from 'node:module';
const stage=process.argv[2]||'before',out=`verification/card-typography/${stage}`;fs.mkdirSync(out,{recursive:true});
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
try{const page=await browser.newPage();for(const locale of ['en','ko'])for(const [width,height]of [[1920,1080],[1440,900],[1366,768],[390,844]]){
 await page.setViewportSize({width,height});await page.goto(`http://127.0.0.1:3103/${locale==='ko'?'ko/':''}`,{waitUntil:'networkidle'});await page.locator('#engineers').scrollIntoViewIfNeeded();await page.screenshot({path:`${out}/${locale}-${width}x${height}-homepage.png`});
 }}finally{await browser.close();}console.log(`Captured eight actual ${stage} homepage engineer views; no interactions or writes.`);
