import fs from 'node:fs';
import path from 'node:path';
import pages from './audit-routes.cjs';
const origin='https://onsiteitdesk.com';
const inventory=new Map();
for(const locale of ['en','ko'])for(const page of pages){
 const route=`${locale==='ko'?'/ko':''}/${page.slug?page.slug+'/':''}`;
 const file=path.join('.next/server/app',locale==='ko'?['ko',page.slug].filter(Boolean).join('/'):page.slug||'index')+'.html';
 const html=fs.readFileSync(file,'utf8');
 inventory.set(route,{html,ids:new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])),links:[...html.matchAll(/<a\b[^>]*href="([^"]*)"/g)].map(m=>m[1].replaceAll('&amp;','&'))});
}
const broken=[],fragments=[],edges=new Map(),images=[];
for(const [route,page] of inventory){
 const targets=[];
 for(const href of page.links){
  let url;try{url=new URL(href,origin+route);}catch{broken.push({route,href});continue;}
  if(url.origin!==origin)continue;
  const target=inventory.get(url.pathname);
  if(target){targets.push(url.pathname);if(url.hash&&!target.ids.has(decodeURIComponent(url.hash.slice(1))))fragments.push({route,href});}
  else if(!['/blog/','/ko/blog/'].includes(url.pathname)&&!/^\/(?:api|_next)\//.test(url.pathname)&&!fs.existsSync(path.join('public',url.pathname)))broken.push({route,href});
 }
 edges.set(route,targets);
 for(const image of page.html.matchAll(/<img\b[^>]*>/g))if(!/\balt="/.test(image[0]))images.push(route);
}
const visited=new Set(),queue=['/','/ko/'];
while(queue.length){const route=queue.shift();if(visited.has(route))continue;visited.add(route);queue.push(...(edges.get(route)||[]));}
const orphans=[...inventory.keys()].filter(route=>!visited.has(route));
const report={checkedAt:new Date().toISOString(),scope:'Offline built anchor graph; dynamic blog hubs treated as known route destinations, not crawled',pages:inventory.size,broken,fragments,imagesWithoutAlt:images,orphans};
fs.writeFileSync('verification/seo-2026-12-15/built-link-audit.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({pages:inventory.size,broken,fragments,imagesWithoutAlt:images,orphans}));
if(broken.length||images.length)process.exitCode=1;
