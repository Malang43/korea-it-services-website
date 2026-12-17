import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import sharp from 'sharp';
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`),base='http://127.0.0.1:3103',out='verification/official-branding';
const assets=['/favicon.ico','/icons/favicon.ico','/icons/favicon-48.png','/icons/favicon-96.png','/icons/favicon-192.png','/icons/favicon-512.png','/icons/apple-touch-icon.png','/images/brand/onsiteitdesk-logo.png'];
const agents={'Googlebot':'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)','Googlebot-Image':'Googlebot-Image/1.0'};
const result={status:'running',checkedAt:new Date().toISOString(),scope:'Owner-started local HTTP/browser only; user-agent simulations are not real crawler visits',assets:[],metadata:[],social:[],javascriptErrors:0,hydrationErrors:0};let stage='server connection',browser;
try{
 const robotsResponse=await fetch(base+'/robots.txt');assert.equal(robotsResponse.status,200);const robots=await robotsResponse.text();
 const wildcard=robots.split(/User-agent:/i).find(g=>g.trim().startsWith('*'));assert(wildcard);assert(/Allow:\s*\//i.test(wildcard));assert(!/Disallow:\s*\/(?:icons|favicon|images)/i.test(wildcard));
 for(const [name,userAgent]of Object.entries(agents))for(const url of assets){
  stage=name+':'+url;const r=await fetch(base+url,{headers:{'User-Agent':userAgent}});assert.equal(r.status,200);const type=r.headers.get('content-type');assert(url.endsWith('.ico')?/image\/(x-icon|vnd\.microsoft\.icon)/.test(type):type?.includes('image/png'));
  const bytes=Buffer.from(await r.arrayBuffer());assert.deepEqual(bytes,fs.readFileSync('public'+url),'HTTP must serve the generated official bytes');
  result.assets.push({agent:name,url,status:r.status,contentType:type,bytes:bytes.length,previewRobotsHeader:r.headers.get('x-robots-tag')});
 }
 browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});const page=await browser.newPage({viewport:{width:1440,height:1000}});
 page.on('pageerror',()=>result.javascriptErrors++);page.on('console',m=>{if(['warning','error'].includes(m.type())&&/hydrat|server rendered|did not match/i.test(m.text()))result.hydrationErrors++;});
 for(const path of ['/','/ko/','/services/network-infrastructure/','/ko/services/network-infrastructure/','/engineers/oit-f8b2a288be87/','/ko/engineers/oit-f8b2a288be87/','/blog/','/ko/blog/']){
  stage=path;assert.equal((await page.goto(base+path,{waitUntil:'networkidle'})).status(),200);
  const icons=await page.locator('link[rel="icon"]').evaluateAll(nodes=>nodes.map(n=>({url:new URL(n.href).pathname,type:n.type,sizes:n.getAttribute('sizes')})));
  assert.equal(icons.length,5);assert.equal(new Set(icons.map(i=>i.url)).size,5);assert(icons.some(i=>i.url==='/favicon.ico'));assert(icons.every(i=>assets.includes(i.url)));assert(!icons.some(i=>i.url.endsWith('.svg')));
  assert.equal(await page.locator('link[rel="apple-touch-icon"]').count(),1);assert((await page.locator('link[rel="apple-touch-icon"]').getAttribute('href')).includes('/icons/apple-touch-icon.png'));
  const graphs=(await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap(s=>{const d=JSON.parse(s);return d['@graph']||[d];});
  const org=graphs.find(g=>g['@type']==='Organization');if(org)assert.equal(org.logo.url,'https://onsiteitdesk.com/images/brand/onsiteitdesk-logo.png');else assert(path.includes('/blog/'),'Ordinary page must retain Organization graph');
  const og=await page.locator('meta[property="og:image"]').evaluateAll(nodes=>nodes.map(n=>n.content));assert(og.length>0);if(path.includes('/engineers/'))assert(og.some(u=>u.includes('/home-share-image/')));
  result.metadata.push({path,icons:icons.length,apple:1,organization:!!org,sharingImages:og});
  if(process.argv.includes('--brand-mark')){
   const marks=page.locator('.ep-brand svg image');assert(await marks.count()>=2,'Header/footer must use official artwork');
   for(const mark of await marks.all())assert.equal(await mark.getAttribute('href'),'/images/brand/onsiteitdesk-logo.png');
   if(path==='/'||path==='/ko/'){
    const name=path==='/'?'home-en':'home-ko';await page.screenshot({path:`${out}/${name}-official-desktop.png`,fullPage:true});
    await page.setViewportSize({width:390,height:844});assert(!(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)));await page.screenshot({path:`${out}/${name}-official-mobile.png`,fullPage:true});await page.setViewportSize({width:1440,height:1000});
   }
  }
 }
 for(const path of ['/home-share-image/','/page-share-image/en--home/','/page-share-image/en--services--network-infrastructure/','/page-share-image/ko--home/','/images/social/ko/home.png']){
  stage=path;const r=await fetch(base+path);assert.equal(r.status,200);assert(r.headers.get('content-type')?.includes('image/png'));const bytes=Buffer.from(await r.arrayBuffer()),m=await sharp(bytes).metadata();assert.equal(m.width,1200);assert.equal(m.height,630);const pixel=await sharp(bytes).extract({left:1034,top:50,width:1,height:1}).removeAlpha().raw().toBuffer();assert(pixel.every(v=>v>220),'Official logo visible in served image');result.social.push({path,status:200,contentType:r.headers.get('content-type'),width:m.width,height:m.height});
 }
 assert.equal(result.javascriptErrors,0);assert.equal(result.hydrationErrors,0);result.headerFooterVerified=process.argv.includes('--brand-mark');result.status='passed';
}catch(error){result.status='failed';result.stage=stage;result.error=error.name;result.diagnostic=String(error.message).slice(0,700);process.exitCode=1;}
finally{if(browser)await browser.close();fs.writeFileSync(out+'/runtime.json',JSON.stringify(result,null,2)+'\n');}
console.log(`Official branding runtime: ${result.status}; ${result.assets.length} bot-agent asset responses; ${result.metadata.length} metadata pages; ${result.social.length} social images.`);
