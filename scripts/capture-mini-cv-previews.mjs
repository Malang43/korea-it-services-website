import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),out='verification/mini-cv',dir=out+'/screenshots';fs.mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const results={status:'running',scope:'Actual rendered component content in offline files; no local server, hydration or live HTTP test',desktop:0,mobile:0,overflowFailures:[],screenshots:[]};
try{
 const page=await browser.newPage();
 const files=fs.readdirSync(out).filter(f=>f.endsWith('.html')&&f!=='gallery.html'&&f!=='screenshots.html');
 for(const file of files){
  await page.setViewportSize({width:1440,height:1000});await page.goto(pathToFileURL(path.resolve(out,file)).href);await page.evaluate(()=>document.fonts.ready);
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))results.overflowFailures.push(file+':desktop');
  const name=file.replace('.html','')+'-desktop.png';await page.screenshot({path:dir+'/'+name,fullPage:true});results.screenshots.push(name);results.desktop++;
  if(file.includes('oit-f8b2a288be87')||file.includes('server-data-center')||file.includes('network-infrastructure')){
   await page.setViewportSize({width:390,height:844});const mobile=file.replace('.html','')+'-mobile.png';await page.screenshot({path:dir+'/'+mobile,fullPage:true});results.screenshots.push(mobile);results.mobile++;
   if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))results.overflowFailures.push(file+':mobile');
   if(file.startsWith('engineers')){await page.locator('details').first().locator('summary').click();assert(await page.locator('details').first().getAttribute('open')!==null);}
  }
 }
 assert.equal(results.overflowFailures.length,0);results.status='passed';
}finally{await browser.close();fs.writeFileSync(out+'/screenshots.json',JSON.stringify(results,null,2)+'\n');fs.writeFileSync(out+'/screenshots.html','<!doctype html><meta charset="utf-8"><h1>Offline mini-CV and service screenshots</h1><p>Static component review, not HTTP or hydration acceptance.</p>'+results.screenshots.map(s=>`<p><a href="screenshots/${s}">${s}</a></p>`).join(''));}
console.log(`Offline screenshots: ${results.status}; ${results.desktop} desktop and ${results.mobile} mobile; no server started.`);
