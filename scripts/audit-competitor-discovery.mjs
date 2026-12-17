import fs from 'node:fs/promises';
const folder='verification/seo-2026-12-15/competitors';
const files=(await fs.readdir(folder)).filter(f=>f.endsWith('.json'));
let cursor=0;const rows=[];
await Promise.all(Array.from({length:4},async()=>{
 while(cursor<files.length){
  const record=JSON.parse(await fs.readFile(`${folder}/${files[cursor++]}`,'utf8'));
  const row={domain:record.domain,checkedAt:new Date().toISOString(),registrationDate:null,rdapSource:null,rdapStatus:null,sitemapUrl:new URL('/sitemap.xml',record.home.finalUrl||`https://${record.domain}`).href,sitemapStatus:null,sitemapType:null,discoveredEntries:null,limitations:'Registration date is not business age or domain ownership history. Sitemap entries are not indexed pages or backlinks.'};
  try{const r=await fetch(`https://rdap.org/domain/${record.domain}`,{signal:AbortSignal.timeout(10000)});row.rdapStatus=r.status;row.rdapSource=r.url;if(r.ok){const data=await r.json();row.registrationDate=data.events?.find(e=>e.eventAction==='registration')?.eventDate||null;}}catch(e){row.rdapStatus=e.message;}
  try{const r=await fetch(row.sitemapUrl,{signal:AbortSignal.timeout(10000)});row.sitemapStatus=r.status;const text=(await r.text()).slice(0,4_000_000);if(r.ok&&/<(?:\w+:)?urlset\b/.test(text)){row.sitemapType='urlset';row.discoveredEntries=[...text.matchAll(/<loc>/g)].length;}else if(r.ok&&/<(?:\w+:)?sitemapindex\b/.test(text)){row.sitemapType='sitemap index (child files not counted)';row.discoveredEntries=[...text.matchAll(/<loc>/g)].length;}}catch(e){row.sitemapStatus=e.message;}
  rows.push(row);await fs.writeFile(`verification/seo-2026-12-15/competitors/${record.domain}.discovery`,JSON.stringify(row,null,2));
 }
}));
const keys=Object.keys(rows[0]);
await fs.writeFile('competitor-domain-history-and-discovery.csv','\uFEFF'+[keys,...rows.map(r=>keys.map(k=>r[k]))].map(r=>r.map(v=>`"${String(v??'unavailable').replaceAll('"','""')}"`).join(',')).join('\r\n'));
console.log(JSON.stringify({domains:rows.length,registrationDates:rows.filter(r=>r.registrationDate).length,sitemaps:rows.filter(r=>r.sitemapType).length}));
