import fs from 'node:fs/promises';
import {loadTypeScript as load} from './test-loader.mjs';

const out='seo-audit-reports/2026-12-22';
await fs.mkdir(`${out}/evidence`,{recursive:true});
const strip=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
export function parse(html,url){
 const tags=[...html.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(m=>Object.fromEntries([...m[0].matchAll(/([\w:-]+)=["']([^"']*)["']/g)].map(a=>[a[1].toLowerCase(),a[2]])));
 const links=[...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gis)].flatMap(m=>{try{return [{url:new URL(m[1].replaceAll('&amp;','&'),url).href,anchor:strip(m[2])}];}catch{return [];}});
 return {url,title:html.match(/<title[^>]*>(.*?)<\/title>/is)?.[1],description:tags.find(t=>t.name==='description')?.content,canonical:tags.find(t=>t.rel==='canonical')?.href,robots:tags.find(t=>t.name==='robots')?.content,h1:[...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gis)].map(m=>strip(m[1])),h2:[...html.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/gis)].map(m=>strip(m[1])),hreflang:tags.filter(t=>t.hreflang),links,schemas:[...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>(.*?)<\/script>/gs)].map(m=>{try{return JSON.parse(m[1]);}catch{return {invalidJson:true};}}),textLength:strip(html).length,korean:/[가-힣]{3}/.test(strip(html)),imagesMissingAlt:[...html.matchAll(/<img\b[^>]*>/gi)].filter(m=>!(/\balt=/.test(m[0]))).length,terms:['smart hands','smart hand','remote hands','field service','dispatch','rack','MSP','pricing','booking','registration','English','Korean'].filter(t=>strip(html).toLowerCase().includes(t.toLowerCase()))};
}
async function get(url,agent){const start=performance.now();try{const r=await fetch(url,{signal:AbortSignal.timeout(20000),headers:{'User-Agent':agent||'OnsiteITDeskPublicSEOAudit/1.0'}});const body=await r.text();return {status:r.status,finalUrl:r.url,redirected:r.redirected,xRobots:r.headers.get('x-robots-tag'),contentType:r.headers.get('content-type'),elapsedMs:Math.round(performance.now()-start),bytes:Buffer.byteLength(body),body};}catch(e){return {error:e.cause?.code||e.message};}}
async function pool(items,fn,count=4){let i=0;const rows=[];await Promise.all(Array.from({length:count},async()=>{while(i<items.length){const item=items[i++];rows.push(await fn(item));}}));return rows;}
const save=(name,value)=>fs.writeFile(`${out}/evidence/${name}.json`,JSON.stringify(value,null,2));
if(process.argv[2]==='baseline'){
 const origin='https://onsiteitdesk.com',resources={};
 for(const name of ['robots.txt','sitemap.xml','rss.xml']){const r=await get(`${origin}/${name}`);resources[name]=r;await fs.writeFile(`${out}/evidence/production-${name.replaceAll('/','-')}`,r.body||r.error);}
 const {pages}=load('src/lib/routes.ts');
 const urls=[...new Set([...pages.flatMap(p=>['en','ko'].map(l=>origin+(l==='ko'?'/ko':'')+'/'+(p.slug?p.slug+'/':''))),...[...(resources['sitemap.xml'].body||'').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])])];
 const rows=await pool(urls,async url=>{const {body,...http}=await get(url);return {...http,...(body?parse(body,url):{url})};});
 const bots=await pool(['Googlebot','bingbot','OAI-SearchBot','Claude-SearchBot','PerplexityBot'],async bot=>{const {body,...http}=await get(origin+'/',bot);return {bot,...http,hasH1:!!body?.includes('<h1'),robots:body?.match(/name="robots" content="([^"]*)/)?.[1]};});
 await save('production-baseline',{checkedAt:new Date().toISOString(),location:'Execution network egress unknown; not a South Korea device simulation',device:'Node HTTP, no viewport',limitations:'User-agent simulation does not prove verified-bot CDN access. Timings are single HTTP observations, not CWV.',resources:Object.fromEntries(Object.entries(resources).map(([k,v])=>[k,{status:v.status,finalUrl:v.finalUrl,xRobots:v.xRobots,contentType:v.contentType,elapsedMs:v.elapsedMs,bytes:v.bytes,error:v.error}])),rows,bots});
 await save('source-before',pages.flatMap(p=>['en','ko'].map(locale=>({slug:p.slug,locale,...load('src/content/search.ts').searchMetadata(p,locale)}))));
 console.log(JSON.stringify({urls:rows.length,ok:rows.filter(r=>r.status===200).length,errors:rows.filter(r=>r.error).length,noindex:rows.filter(r=>/noindex/.test(`${r.robots} ${r.xRobots}`)).length}));
}
if(process.argv[2]==='competitors'){
 const domains='kurotech.io snskoreatech.com blueit.kr itisitinc.com rebootmonkey.com it-concept.kr equinix.com coraise.kr signalblue-korea.com kdatacenter.com orbidut.com dacoreit.com inwinteck.com fieldengineer.com hemmersbach.com excis.com neweratech.com aoitgroup.com sycomp.com kinettix.com getronics.com stefanini.com wwts.com parkplacetechnologies.com nscglobal.com kinx.net global.ntt digitalrealty.com'.split(' ');
 domains.push('servcom.my','ongyeol.com','vivoldi.com','stscycle.com');
 const rows=await pool(domains,async domain=>{
  try{return JSON.parse(await fs.readFile(`${out}/evidence/competitor-${domain}.json`,'utf8'));}catch{}
  const pages=[],resources={};const home=await get(`https://${domain}/`);const {body,...http}=home;pages.push({...http,...(body?parse(body,home.finalUrl):{url:`https://${domain}/`})});
  const root=home.finalUrl?new URL(home.finalUrl).origin:`https://${domain}`;
  for(const path of ['/robots.txt','/sitemap.xml']){const r=await get(root+path);resources[path]=r;}
  // Public sitemap inventory; bounded requests avoid crawling entire multinational sites.
  const locs=[...(resources['/sitemap.xml'].body||'').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  const internal=(pages[0].links||[]).filter(l=>new URL(l.url).origin===root);
  const targets=[...new Set([...(domain==='kurotech.io'||domain==='snskoreatech.com'?internal.filter(l=>/service|about|blog|contact|korea|hands|field/i.test(l.url)).map(l=>l.url):internal.filter(l=>/korea|seoul|hands|field-service/i.test(l.url)).map(l=>l.url)),...locs.filter(u=>/korea|seoul|smart-hands|remote-hands/i.test(u))])].slice(0,domain==='kurotech.io'||domain==='snskoreatech.com'?12:2);
  for(const url of targets){const {body,...http}=await get(url);pages.push({...http,...(body?parse(body,http.finalUrl):{url})});}
  const row={domain,checkedAt:new Date().toISOString(),pages,discoveredPublicUrls:[...new Set([...internal.map(l=>l.url),...locs])],inventoryLimit:'Homepage links and top-level sitemap only; not a complete site census. Nested sitemap indexes not expanded.',resources:Object.fromEntries(Object.entries(resources).map(([k,{body,...r}])=>[k,{...r,body:body?.slice(0,300000)}])),unavailable:['Authenticated rankings','AI product recommendations','Backlink totals','Field CWV','Private registration verification']};
  await save(`competitor-${domain}`,row);console.log(`${domain}: ${home.status||home.error}; ${pages.length} HTML samples`);return row;
 },3);
 await save('competitors',rows);
}
