import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const out='verification/customer-facing-correction/after';
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const shots=[];
try {
 const page=await browser.newPage();
 for(const locale of ['en','ko'])for(const width of [1440,390]){
  await page.setViewportSize({width,height:width===390?844:1000});
  await page.goto(`http://127.0.0.1:3103/${locale==='ko'?'ko/':''}`,{waitUntil:'networkidle'});
  await page.locator('#engineers').scrollIntoViewIfNeeded();
  const name=`${locale}-homepage-engineer-cards-${width}.png`;
  await page.screenshot({path:`${out}/${name}`});shots.push(name);
 }
}finally{await browser.close();}
const gallery='verification/customer-facing-correction/gallery.html';
fs.appendFileSync(gallery,'<h2>Homepage engineer cards</h2>'+shots.map(f=>`<p><a href="after/${f}">${f}</a></p>`).join(''));
fs.writeFileSync(`${out}/card-screenshots.json`,JSON.stringify(shots,null,2)+'\n');
console.log(`Captured ${shots.length} actual desktop/mobile homepage card screenshots.`);
