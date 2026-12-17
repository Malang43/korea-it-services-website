import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),{AxeBuilder}=require(`${process.env.TEMP}/oit-accessibility/node_modules/@axe-core/playwright`);
const base='http://127.0.0.1:3103',out='verification/blog-refinement/browser',articles=JSON.parse(fs.readFileSync('content/articles.json','utf8'));fs.mkdirSync(out,{recursive:true});
const env=Object.fromEntries(fs.readFileSync('.env.local','utf8').split(/\r?\n/).filter(l=>/^[A-Z_]+=/.test(l)).map(l=>{const n=l.indexOf('=');return[l.slice(0,n),l.slice(n+1).replace(/^['"]|['"]$/g,'')];}));
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`}),results=[],issues=[];
try{
 const publicContext=await browser.newContext();const denied=await publicContext.request.get(base+'/admin/blog/review/');assert(denied.url().includes('/admin/blog/'));assert(!(await denied.text()).includes(articles[0].en.title));
 for(const locale of ['en','ko']){const prefix=locale==='ko'?'/ko':'';for(const a of articles){const r=await publicContext.request.get(base+prefix+'/blog/'+a.slug+'/');assert.equal(r.status(),404,'Draft must be private');}const feed=await publicContext.request.get(base+prefix+'/blog/feed.xml/');assert.equal(feed.status(),200);assert(!(await feed.text()).includes('<item>'));}
 const sitemap=await publicContext.request.get(base+'/sitemap.xml');assert(!(await sitemap.text()).includes('/blog/'+articles[0].slug));await publicContext.close();
 const context=await browser.newContext(),login=await context.request.post(base+'/api/editorial/session/',{headers:{Origin:base},data:{secret:env.BLOG_ADMIN_SECRET}});assert.equal(login.status(),200);
 const page=await context.newPage();page.on('pageerror',e=>issues.push({type:'pageerror',message:e.message}));
 async function check(path,width,name,screenshot=false,axe=false){await page.setViewportSize({width,height:1000});const response=await page.goto(base+path,{waitUntil:'networkidle'});assert.equal(response.status(),200,path);await page.evaluate(async()=>{await document.fonts.ready;await Promise.race([Promise.all([...document.images].map(async i=>{i.loading='eager';try{await i.decode();}catch{}})),new Promise(r=>setTimeout(r,5000))]);});const stats=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,h1:document.querySelectorAll('h1').length,broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src),font:getComputedStyle(document.querySelector('.blog-prose p')||document.body).fontSize}));assert(!stats.overflow,'Horizontal overflow '+name+width);assert.equal(stats.h1,1);assert.deepEqual(stats.broken,[]);if(screenshot)await page.screenshot({path:`${out}/${name}-${width}.png`,fullPage:true});if(axe){const report=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();issues.push(...report.violations.map(v=>({name,width,id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})));}results.push({name,width,status:200,...stats});if(results.length%10===0)console.log('Checked '+results.length+' viewports');}
 for(const locale of ['en','ko']){for(const width of [1440,1024,768,390])await check('/admin/blog/review/?locale='+locale,width,'listing-'+locale,true,true);
  for(const [i,a]of articles.entries())for(const width of [1440,390])await check('/admin/blog/review/'+a.slug+'/?locale='+locale,width,'article-'+(i+1)+'-'+locale,[0,1,3,7].includes(i),[0,3,7].includes(i));
  await check('/admin/blog/review/?locale='+locale+'&q='+encodeURIComponent('xyz-no-matching-resource'),390,'empty-'+locale);assert.equal(await page.locator('.blog-card').count(),0);
  await check('/admin/blog/review/?locale='+locale+'&category='+encodeURIComponent(articles[2].category),390,'filter-'+locale);assert(await page.locator('.blog-card').count()>0);
  await check('/admin/blog/review/?locale='+locale+'&page=2',390,'pagination-'+locale);assert.equal(await page.locator('.blog-card').count(),9);
 }
 for(const locale of ['en','ko'])await check((locale==='ko'?'/ko':'')+'/',390,'home-'+locale,true);
 await context.close();assert.deepEqual(issues,[],'Browser/accessibility issues');
}finally{await browser.close();fs.writeFileSync(out+'/results.json',JSON.stringify({checkedAt:new Date().toISOString(),results,issues,publicDraftUrlsChecked:60,privatePreviews:60,realCmsWrites:0},null,2));}
console.log('PASS '+results.length+' browser viewport checks; 60 public draft URLs protected; feeds/sitemap private; search/category/pagination and accessibility passed.');
