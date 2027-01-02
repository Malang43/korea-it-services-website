import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
const base=process.env.AUDIT_BASE||'http://127.0.0.1:3104';
const stage=process.env.AUDIT_STAGE||'after';
const out=`verification/master-seo-2026-12-31/${stage}`;fs.mkdirSync(out,{recursive:true});
const require=createRequire(import.meta.url),{chromium}=require(path.join(process.env.TEMP,'oit-browser/node_modules/playwright'));
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
// Preview builds intentionally exclude URLs from their sitemap. Use one frozen
// public inventory for both candidates, while separately testing the gate.
const inventory='verification/master-seo-2026-12-31/sources/public-sitemap.xml';
if(!fs.existsSync(inventory))fs.writeFileSync(inventory,await (await fetch('https://onsiteitdesk.com/sitemap.xml')).text());
const sitemap=fs.readFileSync(inventory,'utf8');
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
assert(urls.length>=134,'Public sitemap inventory is missing');
const rows=[];
for(const url of urls){
 const response=await fetch(base+url);const html=await response.text();
 const attr=(tag,name)=>tag.match(new RegExp(name+'="([^"]*)"','i'))?.[1];
 const links=[...html.matchAll(/<link\b[^>]*>/g)].map(m=>m[0]);
 const canonical=links.filter(l=>attr(l,'rel')==='canonical').map(l=>attr(l,'href'));
 const hreflang=links.filter(l=>attr(l,'rel')==='alternate'&&attr(l,'hrefLang')).map(l=>[attr(l,'hrefLang'),attr(l,'href')]);
 const description=html.match(/<meta name="description" content="([^"]*)"/)?.[1];
 const title=html.match(/<title>(.*?)<\/title>/s)?.[1];
 const schemas=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
 assert.equal(response.status,200,url);assert.equal(canonical.length,1,url);assert.equal(canonical[0],'https://onsiteitdesk.com'+url,url);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,url);assert(title&&description,url);
 for(const language of ['en','ko','x-default'])assert(hreflang.some(([lang,href])=>lang===language&&href==='https://onsiteitdesk.com'+(language==='ko'?'/ko':'')+'/'+url.replace(/^\/(ko\/)?/,'').replace(/\/$/,'')+(url==='/'||url==='/ko/'?'':'/')),url+' hreflang '+language);
 const anchors=[...html.matchAll(/<a\b[^>]*href="([^"]*)"/g)].map(m=>m[1].replaceAll('&amp;','&'));
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||'';
 const bodyAnchors=[...main.matchAll(/<a\b[^>]*href="([^"]*)"/g)].map(m=>m[1].replaceAll('&amp;','&'));
 const mainText=main.replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/g,'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
 const textDigest=createHash('sha256').update(mainText).digest('hex');
 rows.push({url,title,description,canonical,hreflang,schemas,anchors,bodyAnchors,textDigest,bytes:Buffer.byteLength(html)});
}
const localTargets=new Set(rows.flatMap(r=>r.anchors.filter(h=>h.startsWith('/')&&!h.startsWith('//')).map(h=>h.split(/[?#]/)[0])));
const broken=[];for(const target of localTargets){if(!target||target.startsWith('/api/')||target.startsWith('/admin/'))continue;const r=await fetch(base+target,{method:'HEAD'});if(r.status>=400)broken.push({target,status:r.status});}
fs.writeFileSync(out+'/routes.json',JSON.stringify({base,stage,rows,broken},null,2));
assert.equal(broken.length,0,JSON.stringify(broken));
if(stage==='after')for(const prefix of ['','/ko'])for(const [service,article] of [['microsoft-endpoint-support','intune-autopilot-onsite-deployment-guide'],['structured-cabling-migration','structured-cabling-fiber-optics-seoul-guide']]){
 const serviceUrl=prefix+'/services/'+service+'/',articleUrl=prefix+'/blog/'+article+'/';
 assert(rows.find(r=>r.url===serviceUrl)?.bodyAnchors.includes(articleUrl),serviceUrl+' direct guide link');
 assert(rows.find(r=>r.url===articleUrl)?.bodyAnchors.includes(serviceUrl),articleUrl+' direct service link');
}
const services=['remote-smart-hands','desktop-euc-support','server-data-center','network-infrastructure','onsite-it-field-engineering','structured-cabling-migration','it-asset-lifecycle','it-equipment-supply-fiber-optics','microsoft-endpoint-support','av-workplace-technology'];
const routes=process.env.AUDIT_ROUTES?process.env.AUDIT_ROUTES.split(','):process.env.AFFECTED_ONLY?['onsite-it-field-engineering','structured-cabling-migration','microsoft-endpoint-support'].map(s=>'services/'+s):services.map(s=>'services/'+s).concat(['blog/intune-autopilot-onsite-deployment-guide','blog/structured-cabling-fiber-optics-seoul-guide']);
const a11y=[];
for(const locale of (process.env.SKIP_SCREENSHOTS?[]:['en','ko']))for(const viewport of [{width:390,height:844},{width:1440,height:1000}]){
 const context=await browser.newContext({viewport});const page=await context.newPage();
 for(const route of routes){const url='/'+(locale==='ko'?'ko/':'')+route+'/';await page.goto(base+url,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+url);
  // Materialize deferred sections and lazy photos for full-page documentation
  // only. Lighthouse uses the unmodified page.
  await page.evaluate(async()=>{for(const el of document.querySelectorAll('*'))if(getComputedStyle(el).contentVisibility==='auto')el.style.contentVisibility='visible';for(const image of document.images)image.loading='eager';await Promise.all([...document.images].map(image=>image.decode().catch(()=>{})));});
  await page.screenshot({path:out+'/'+locale+'-'+route.replaceAll('/','-')+'-'+viewport.width+'.png',fullPage:true});
  if(stage==='after'&&viewport.width===390){const AxeBuilder=require(path.join(process.env.TEMP,'oit-accessibility/node_modules/@axe-core/playwright')).default;const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();a11y.push({url,violations:result.violations});}
 }
 await context.close();
}
await browser.close();
const retained=(process.env.AUDIT_ROUTES||process.env.AFFECTED_ONLY||process.env.SKIP_SCREENSHOTS)&&fs.existsSync(out+'/accessibility.json')?JSON.parse(fs.readFileSync(out+'/accessibility.json')).filter(r=>!a11y.some(n=>n.url===r.url)):[];
fs.writeFileSync(out+'/accessibility.json',JSON.stringify([...retained,...a11y],null,2));
if(stage==='after')assert(!a11y.some(r=>r.violations.length),'accessibility violations');
console.log(JSON.stringify({stage,routes:rows.length,internalTargets:localTargets.size,broken,screenshots:process.env.SKIP_SCREENSHOTS?0:routes.length*4,a11yRoutes:a11y.length}));
