import fs from 'node:fs/promises';
const dir='verification/seo-2026-12-15/competitors';
const files=(await fs.readdir(dir)).filter(f=>f.endsWith('.discovery'));
const records=await Promise.all(files.map(async f=>JSON.parse(await fs.readFile(`${dir}/${f}`,'utf8'))));
records.push({domain:'onsiteitdesk.com',limitations:'Registration date is not business founding date, continuous operation or an SEO ranking explanation.'});
let cursor=0;
await Promise.all(Array.from({length:4},async()=>{
 while(cursor<records.length){
  const record=records[cursor++];
  if(!record.domain.endsWith('.com')&&!record.domain.endsWith('.net'))continue;
  const tld=record.domain.endsWith('.com')?'com':'net';
  const url=`https://rdap.verisign.com/${tld}/v1/domain/${record.domain.toUpperCase()}`;
  try{const r=await fetch(url,{signal:AbortSignal.timeout(10000)});record.rdapSource=url;record.rdapStatus=r.status;record.checkedAt=new Date().toISOString();if(r.ok){const data=await r.json();record.registrationDate=data.events?.find(e=>e.eventAction==='registration')?.eventDate||null;}}catch(e){record.rdapStatus=e.message;}
 }
}));
const keys=['domain','registrationDate','rdapStatus','rdapSource','checkedAt','limitations'];
await fs.writeFile('competitor-domain-history.csv','\uFEFF'+[keys,...records.map(r=>keys.map(k=>r[k]))].map(r=>r.map(v=>`"${String(v??'unavailable').replaceAll('"','""')}"`).join(',')).join('\r\n'));
await fs.writeFile('verification/seo-2026-12-15/domain-registration-evidence.json',JSON.stringify(records.map(r=>Object.fromEntries(keys.map(k=>[k,r[k]??null]))),null,2));
console.log(JSON.stringify({domainsIncludingOwn:records.length,registryDates:records.filter(r=>r.registrationDate).length}));
