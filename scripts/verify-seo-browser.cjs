/* eslint-disable @typescript-eslint/no-require-imports -- Optional local browser tooling is outside the project. */
const {chromium}=require(process.env.TEMP+'/oit-browser/node_modules/playwright');
const AxeBuilder=require(process.env.TEMP+'/oit-browser/node_modules/@axe-core/playwright').default;
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const base=process.env.AUDIT_BASE||'http://localhost:3102';
 assert(['localhost','127.0.0.1'].includes(new URL(base).hostname),'Use an owner-started loopback preview; production browser probes are prohibited by this harness');
 const out='verification/seo-2026-12-15/browser';fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({headless:true,executablePath:process.env.LOCALAPPDATA+'/ms-playwright/chromium-1243/chrome-win64/chrome.exe'});
 const context=await browser.newContext();
 const page=await context.newPage();
 const runtimeErrors=[],hydrationErrors=[];
 page.on('pageerror',error=>runtimeErrors.push(error.message));
 page.on('console',message=>{if(['warning','error'].includes(message.type())&&/hydrat|server rendered|did not match/i.test(message.text()))hydrationErrors.push(message.text());});
 await page.route('**/api/contact/',route=>route.request().method()==='POST'?route.abort():route.continue());
 const results=[];
 const paths=['/','/ko/','/engineers/','/ko/engineers/','/engineers/oit-f8b2a288be87/','/ko/engineers/oit-f8b2a288be87/','/pricing/','/ko/pricing/','/blog/','/ko/blog/','/blog/how-to-book-it-engineer-south-korea/','/ko/blog/how-to-book-it-engineer-south-korea/'];
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  await page.setViewportSize(viewport);
  for(const path of paths){
   const response=await page.goto(base+path,{waitUntil:'networkidle'});
   assert.equal(response.status(),200,path);
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
   assert(!overflow,`Horizontal overflow ${path} ${viewport.width}`);
   const file=`${viewport.width}-${path.replaceAll('/','-')||'home'}.png`;
   await page.screenshot({path:`${out}/${file}`,fullPage:true});
   const violations=viewport.width===390?(await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})):[];
   results.push({path,width:viewport.width,status:response.status(),overflow,violations,screenshot:file});
  }
 }
 await page.goto(base+'/pricing/');
 await page.getByLabel('Engineer category',{exact:true}).selectOption('L2');
 await page.getByLabel('Engagement',{exact:true}).selectOption('fullDay');
 await page.waitForFunction(()=>document.querySelector('.kt-estimate-summary').textContent.includes('$472.00'));
 await page.getByLabel('Number of engineers',{exact:true}).fill('2');await page.getByLabel('Working days',{exact:true}).fill('2');
 await page.waitForFunction(()=>document.querySelector('.kt-estimate-summary').textContent.includes('$1,888.00'));
 await page.getByLabel('Travel required (onsite only)',{exact:true}).check();
 assert((await page.locator('.kt-estimate-summary').innerText()).includes('$1,888.00'));
 await page.getByLabel('Total additional hours per engineer',{exact:true}).fill('2');
 await page.waitForFunction(()=>document.querySelector('.kt-estimate-summary').textContent.includes('$2,124.00'));
 const href=await page.getByRole('link',{name:'Request a Quote',exact:true}).getAttribute('href');
 const url=new URL(href,base);assert.equal(url.searchParams.get('duration'),'18');assert.equal(url.searchParams.get('engineers'),'2');assert(url.searchParams.get('notes').includes('2 day(s)'));
 await page.goto(base+url.pathname+url.search);await page.waitForTimeout(300);
 assert.equal(await page.getByLabel('Duration (hours, 1–720)',{exact:true}).inputValue(),'18');
 assert((await page.locator('body').innerText()).includes('$2,124'));
 await page.goto(base+'/blog/?q=procurement');assert.equal(await page.locator('main article').count(),1);
 const ledger={checkedAt:new Date().toISOString(),results,runtimeErrors,hydrationErrors,pricingAndQuotationCarryover:'pass',blogSearch:'pass',emailsSent:0};
 fs.writeFileSync(`${out}/results.json`,JSON.stringify(ledger,null,2));
 fs.writeFileSync(`${out}/gallery.html`,`<!doctype html><meta charset="utf-8"><title>SEO local preview gallery</title><h1>Local SEO review — desktop and mobile</h1><p>Blog screenshots use labeled synthetic publication previews. Real drafts remain unapproved.</p>${results.map(r=>`<h2>${r.path} · ${r.width}px</h2><a href="${r.screenshot}"><img src="${r.screenshot}" style="max-width:720px;width:100%" alt="${r.path} at ${r.width}px"></a>`).join('')}`);
 await browser.close();
 assert.equal(runtimeErrors.length,0,'Browser JavaScript errors');assert.equal(hydrationErrors.length,0,'React hydration errors');
 const serious=results.flatMap(r=>r.violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>({path:r.path,...v})));
 console.log(JSON.stringify({screenshots:results.length,serious,pricingAndQuotationCarryover:'pass',blogSearch:'pass',emailsSent:0}));
 if(serious.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
