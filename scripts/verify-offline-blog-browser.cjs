/* eslint-disable @typescript-eslint/no-require-imports -- Optional local browser tooling; no web server is started. */
const {chromium}=require(process.env.TEMP+'/oit-browser/node_modules/playwright');
const AxeBuilder=require(process.env.TEMP+'/oit-browser/node_modules/@axe-core/playwright').default;
const {pathToFileURL}=require('node:url');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.LOCALAPPDATA+'/ms-playwright/chromium-1243/chrome-win64/chrome.exe'});
 try{
  const context=await browser.newContext();
  const page=await context.newPage();
  const folder='verification/offline-blog-previews',out='verification/seo-2026-12-15/offline-browser';fs.mkdirSync(out,{recursive:true});
  const files=fs.readdirSync(folder).filter(f=>f.endsWith('.html')&&f!=='gallery.html');const results=[];
  for(const width of [1440,390]){
   await page.setViewportSize({width,height:900});
   for(const file of files){
    await page.goto(pathToFileURL(path.resolve(folder,file)).href,{waitUntil:'networkidle'});
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
    const brokenImages=await page.locator('img').evaluateAll(images=>images.filter(i=>!i.complete||i.naturalWidth===0).length);
    const screenshot=`${width}-${file.replace('.html','.png')}`;
    await page.screenshot({path:`${out}/${screenshot}`,fullPage:true});
    let violations=[];
    if(width===390&&['index-en.html','index-ko.html','how-to-book-it-engineer-south-korea-en.html','how-to-book-it-engineer-south-korea-ko.html'].includes(file))violations=(await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));
    results.push({file,width,overflow,brokenImages,violations,screenshot});
   }
  }
  fs.writeFileSync(`${out}/results.json`,JSON.stringify({checkedAt:new Date().toISOString(),scope:'Offline rendered component snapshots; no hydration, live route or form interaction assertions',results},null,2));
  fs.writeFileSync(`${out}/gallery.html`,`<!doctype html><meta charset="utf-8"><h1>Offline bilingual blog screenshot gallery</h1><p>Drafts remain private. These are offline component renders, not live HTTP tests.</p>${results.map(r=>`<h2>${r.file} · ${r.width}px</h2><a href="${r.screenshot}"><img src="${r.screenshot}" style="width:100%;max-width:720px" alt="${r.file} at ${r.width}px"></a>`).join('')}`);
  const failures=results.filter(r=>r.overflow||r.brokenImages||r.violations.some(v=>['critical','serious'].includes(v.impact)));
  console.log(JSON.stringify({screenshots:results.length,failures}));assert.equal(failures.length,0);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
