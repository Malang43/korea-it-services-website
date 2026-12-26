import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium,devices}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),AxeBuilder=require(`${process.env.TEMP}/oit-accessibility/node_modules/@axe-core/playwright`).default;
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const base=process.env.UX_BASE_URL||'http://127.0.0.1:3105',results=[];
try {
 for(const locale of ['en','ko'])for(const width of [390,1440]) {
  const context=await browser.newContext({viewport:{width,height:900}}),page=await context.newPage();
  for(const slug of ['', 'engineers/','book-engineer/','pricing/']) {
   const route=`/${locale==='ko'?'ko/':''}${slug}`;
   await page.goto(base+route,{waitUntil:'networkidle'});
   if(!slug){await page.locator('#coverage').scrollIntoViewIfNeeded();await page.locator('.leaflet-marker-icon').first().waitFor();}
   // Audit every offscreen block too; this is separate from unmodified Lighthouse.
   await page.addStyleTag({content:'*{content-visibility:visible!important}'});
   const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   results.push({route,width,violations:audit.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)}))});
  }
  await context.close();
 }
 const context=await browser.newContext({...devices['Pixel 7']}),page=await context.newPage();
 await page.route('https://tile.openstreetmap.org/**',r=>r.abort());
 await page.goto(base,{waitUntil:'load'});await page.locator('#coverage').scrollIntoViewIfNeeded();
 await page.getByText('Some map content could not load. Use the location list below.').waitFor();
 await page.locator('.kt-region-list button').filter({hasText:'Jeju'}).click();assert.equal(await page.locator('.kt-region-detail h3').innerText(),'Jeju');
 await page.screenshot({path:'verification/ux-refinement/map-failure.png'});
 await page.evaluate(()=>scrollTo(0,0));
 await page.locator('.ep-menu').click();assert.equal(await page.locator('.ep-menu').getAttribute('aria-expanded'),'true');
 await page.keyboard.press('Escape');assert.equal(await page.locator('.ep-menu').getAttribute('aria-expanded'),'false');
 await context.close();
}finally{await browser.close();fs.writeFileSync('verification/ux-refinement/accessibility.json',JSON.stringify(results,null,2));}
const failures=results.filter(r=>r.violations.length);console.log(`Axe: ${results.length} pages/widths, ${failures.length} with findings; map failure and mobile navigation checked.`);if(failures.length)process.exitCode=1;
