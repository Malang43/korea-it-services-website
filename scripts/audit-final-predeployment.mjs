import fs from 'node:fs';
import {createRequire} from 'node:module';
import {loadTypeScript as load} from './test-loader.mjs';
const {pages}=load('src/lib/routes.ts'),{sitemapEntries}=load('src/lib/sitemap-entries.ts');
const mode=process.argv[2]||'after',base='http://127.0.0.1:3103',out='verification/predeployment';fs.mkdirSync(out,{recursive:true});
const require=createRequire(import.meta.url),{chromium}=require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const browser=await chromium.launch({headless:true,executablePath:`${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe`});
const results=[],findings=[],targets=new Set(),metadata={title:new Map(),description:new Map()};
try{const page=await browser.newPage();for(const locale of ['en','ko'])for(const definition of pages){
 const route=`/${locale==='ko'?'ko/':''}${definition.slug?definition.slug+'/':''}`,response=await fetch(base+route),html=await response.text();
 const dom=await page.evaluate(html=>{const d=new DOMParser().parseFromString(html,'text/html'),m=d.querySelector('main');return {title:d.title,description:d.querySelector('meta[name="description"]')?.content,canonical:d.querySelector('link[rel="canonical"]')?.href,alternates:[...d.querySelectorAll('link[hreflang]')].map(e=>[e.hreflang,e.href]),robots:d.querySelector('meta[name="robots"]')?.content,h1:m?.querySelectorAll('h1').length,text:m?.textContent.length,headings:[...m?.querySelectorAll('h1,h2,h3,h4,h5,h6')||[]].map(h=>Number(h.tagName.slice(1))),missingAlt:[...d.images].filter(i=>!i.hasAttribute('alt')).length,links:[...d.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')),graphs:[...d.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent))};},html);
 const issues=[];if(response.status!==200)issues.push('HTTP '+response.status);if(dom.h1!==1)issues.push('primary H1 count');if(!dom.text)issues.push('missing server-rendered main content');if(dom.canonical!==`https://onsiteitdesk.com${route}`)issues.push('canonical');
 for(const lang of ['en','ko'])if(!dom.alternates.some(([l,url])=>l===lang&&url===`https://onsiteitdesk.com/${lang==='ko'?'ko/':''}${definition.slug?definition.slug+'/':''}`))issues.push('hreflang '+lang);
 for(const key of ['title','description']){if(!dom[key])issues.push('missing '+key);else if(metadata[key].has(dom[key]))issues.push('duplicate '+key+' with '+metadata[key].get(dom[key]));else metadata[key].set(dom[key],route);}
 if(dom.missingAlt)issues.push('images without alt');if(dom.headings.some((n,i)=>i&&n>dom.headings[i-1]+1))issues.push('heading hierarchy');if(!dom.robots?.includes('noindex'))issues.push('local noindex missing');
 for(const href of dom.links){try{const u=new URL(href,`https://onsiteitdesk.com${route}`);if(u.origin==='https://onsiteitdesk.com'&&!u.pathname.startsWith('/api/'))targets.add(u.pathname);}catch{issues.push('invalid link');}}
 const nodes=dom.graphs.flatMap(g=>g['@graph']||[g]);if(!nodes.some(n=>n['@type']==='BreadcrumbList'))issues.push('breadcrumb schema missing');
 if(nodes.some(n=>n['@type']==='Organization'&&n.sameAs?.some(s=>s.includes('review.clutch.co'))))issues.push('review link in sameAs');
 if(issues.length)findings.push({route,issues});results.push({route,status:response.status,issues});
 }
 const broken=[];for(const target of targets){const r=await fetch(base+target,{redirect:'manual'});if(r.status>=400)broken.push({target,status:r.status});}
 const sitemap=await (await fetch(base+'/sitemap.xml')).text(),robots=await (await fetch(base+'/robots.txt')).text();
 fs.writeFileSync(`${out}/${mode}-technical-seo.json`,JSON.stringify({checkedAt:new Date().toISOString(),scope:'Actual HTTP HTML; local noindex gates remain enabled. Not a claim of production indexing or crawler visits.',routes:results.length,findings,internalTargets:targets.size,broken,sitemapLocalUrls:(sitemap.match(/<loc>/g)||[]).length,eligibleStaticUrls:sitemapEntries(true,false,[]).length,robots:{faviconAllowed:!robots.includes('Disallow: /icons'),trainingBlockPreserved:robots.includes('GPTBot')&&robots.includes('Disallow: /'),adminExcluded:robots.includes('/admin/')},results},null,2)+'\n');
 console.log(`Actual technical audit: ${results.length} routes, ${findings.length} routes with findings, ${broken.length} broken internal targets.`);
}finally{await browser.close();}
