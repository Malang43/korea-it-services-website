// Default is a read-only preparation. --send additionally requires an explicit
// post-release environment approval and a matching live ownership file.
import fs from 'node:fs/promises';
const origin='https://onsiteitdesk.com';
const send=process.argv.includes('--send');
const requested=process.argv.slice(2).filter(a=>a!=='--send');
const sitemapResponse=await fetch(`${origin}/sitemap.xml`);
if(!sitemapResponse.ok)throw new Error('Cannot read public sitemap');
const sitemap=await sitemapResponse.text();
const eligible=new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]));
const urls=[...new Set(requested.length?requested:[...eligible])];
if(!urls.length||urls.length>10000)throw new Error('Expected 1–10000 public URLs');
for(const url of urls)if(!eligible.has(url)||new URL(url).origin!==origin)throw new Error('Only exact URLs in the live canonical sitemap may be submitted');
if(!send){console.log(`Prepared ${urls.length} live sitemap URLs. Dry run: no IndexNow POST sent.`);process.exit(0);}
if(process.env.INDEXNOW_SUBMISSION_APPROVED!=='true')throw new Error('Post-release submission approval is disabled');
const key=process.env.INDEXNOW_KEY;
if(!/^[a-zA-Z0-9-]{8,128}$/.test(key||''))throw new Error('Configure a valid ownership key');
const keyLocation=`${origin}/indexnow-key.txt`;
const verification=await fetch(keyLocation);
if(!verification.ok||(await verification.text()).trim()!==key)throw new Error('Live ownership file does not match');
const response=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({host:new URL(origin).host,key,keyLocation,urlList:urls})});
await fs.mkdir('verification/indexnow',{recursive:true});
await fs.writeFile('verification/indexnow/submission.json',JSON.stringify({submittedAt:new Date().toISOString(),status:response.status,urls},null,2));
console.log(`IndexNow HTTP ${response.status}; receipt is not indexing confirmation.`);
if(![200,202].includes(response.status))process.exitCode=1;
