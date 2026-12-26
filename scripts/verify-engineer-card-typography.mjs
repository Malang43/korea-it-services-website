import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const offline=process.argv.includes('--offline'),out=`verification/card-typography/${offline?'offline':'runtime'}`;
fs.mkdirSync(out,{recursive:true});
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const results=[];
try{const page=await browser.newPage();for(const locale of ['en','ko'])for(const [width,height]of [[1920,1080],[1440,900],[1366,768],[390,844]]){
 await page.setViewportSize({width,height});await page.goto(offline?pathToFileURL(path.resolve(`verification/mini-cv/cards-${locale}.html`)).href:`http://127.0.0.1:3103/${locale==='ko'?'ko/':''}engineers/`,{waitUntil:'networkidle'});
 const cards=await page.locator('[data-profile-id]').evaluateAll(nodes=>nodes.map(el=>{const size=s=>parseFloat(getComputedStyle(el.querySelector(s)).fontSize);return {id:el.dataset.profileId,name:el.querySelector('.mc-person-name').textContent,sizes:{name:size('.mc-person-name a'),role:size('.mc-job-title'),classification:size('.pro-classification'),location:size('.mc-location>span:last-child'),language:size('.mc-language-top li'),biography:size('.mc-summary'),skill:size('.ep-skill-tags span'),button:size('.mc-card-actions .ep-button'),price:size('.mc-price strong')},languages:[...el.querySelectorAll('.mc-language-top li')].map(n=>n.textContent),summaryClamped:getComputedStyle(el.querySelector('.mc-summary')).webkitLineClamp,newProfile:!!el.querySelector('.mc-new-profile')};}));
 assert.equal(cards.length,10);assert.equal(cards[0].name,'Lee');assert.equal(cards[1].name,'Deep');
 const minimum={name:22,role:16,classification:14,location:14,language:14,biography:15,skill:13,button:15,price:28};
 for(const card of cards){for(const [key,min]of Object.entries(minimum))assert(card.sizes[key]>=min,`${locale} ${width} ${card.name} ${key}: ${card.sizes[key]} < ${min}`);assert(!card.newProfile);assert(['none','unset',''].includes(card.summaryClamped));}
 if(locale==='en'){assert(cards[0].languages.includes('Korean — Native'));assert(cards[0].languages.includes('English — Advanced'));assert(cards[1].languages.includes('English — Native'));assert(cards[1].languages.includes('Korean — Advanced'));}
 const nav=await page.locator('header nav :is(a,summary,button), header .ep-header-actions :is(a,button)').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>({text:n.textContent,size:parseFloat(getComputedStyle(n).fontSize)})));for(const item of nav)assert(item.size>=15,`Navigation ${item.text}: ${item.size}`);
 assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)),'Page overflow');
 await page.screenshot({path:`${out}/${locale}-${width}x${height}.png`});results.push({locale,width,height,cards,nav});
 }}finally{await browser.close();fs.writeFileSync(out+'/results.json',JSON.stringify({scope:offline?'Offline source-rendered computed styles; not running-site acceptance':'Actual owner-run production-server computed styles',results},null,2));}
console.log(`${offline?'Offline':'Runtime'} card typography: ${results.length} locale/viewport combinations, all ten cards checked.`);
