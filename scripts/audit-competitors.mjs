import fs from 'node:fs/promises';
const supplied = 'kurotech.io blueit.kr it-concept.kr snskoreatech.com coraise.kr kdatacenter.com rebootmonkey.com orbidut.com dacoreit.com inwinteck.com fieldnation.com workmarket.com cloudworkpro.com fieldengineer.com hemmersbach.com excis.com neweratech.com aoitgroup.com goproconsultant.com sycomp.com kinettix.com getronics.com stefanini.com wwts.com nttdata.com simslifecycle.com aflglobal.com equinix.com kinx.net kddi.com'.split(' ');
// Supplied attachment ends at the incomplete token "indigot". These are explicitly
// supplemental comparison targets, not a reconstruction of the missing list.
const supplemental = 'computacenter.com parkplacetechnologies.com serviceexpress.com nscglobal.com unisys.com dxc.com hcltech.com tcs.com wipro.com infosys.com cognizant.com kyndryl.com insight.com connection.com cdw.com ironmountain.com eridirect.com vertiv.com digitalrealty.com global.ntt'.split(' ');
const domains = [...supplied,...supplemental];
const output = 'verification/seo-2026-12-15/competitors';
await fs.mkdir(output,{recursive:true});
const terms = ['field service','smart hands','remote hands','desktop','EUC','managed services','IT support','rack','procurement','ITAD','break.fix','IMAC','data cent[er]+','bilingual','Korea','Seoul'];
const result = [];
async function read(url) {
  try {
    const r = await fetch(url,{signal:AbortSignal.timeout(14000),headers:{'User-Agent':'OnsiteITDeskPublicResearch/1.0'}});
    const html = (await r.text()).slice(0,2_000_000);
    const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
    const links = [...html.matchAll(/href=["']([^"'#]+)["']/g)].flatMap(m=>{try{const u=new URL(m[1],r.url);return u.origin===new URL(r.url).origin?[u.href]:[];}catch{return[];}});
    return {url,status:r.status,finalUrl:r.url,title:html.match(/<title[^>]*>(.*?)<\/title>/is)?.[1],description:html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)/i)?.[1],h1:[...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gis)].map(m=>m[1].replace(/<[^>]*>/g,'').trim()),canonical:html.match(/rel=["']canonical["'][^>]*href=["']([^"']*)/i)?.[1],robots:html.match(/name=["']robots["'][^>]*content=["']([^"']*)/i)?.[1],terms:terms.filter(term=>new RegExp(term,'i').test(body)),hasKorean:/[가-힣]{3,}/.test(body),priceMention:/\$\s*\d|USD\s*\d|€\s*\d/.test(body),links:[...new Set(links)],textLength:body.length};
  } catch(e) {return {url,error:e.message};}
}
let index=0;
await Promise.all(Array.from({length:4},async()=>{
  while(index<domains.length){
    const domain=domains[index++];
    const home=await read(`https://${domain}/`);
    const detail=home.links?.find(u=>/services|solutions|what-we-do/i.test(new URL(u).pathname));
    const resource=home.links?.find(u=>/blog|insights|case-stud|resources/i.test(new URL(u).pathname));
    const pricing=home.links?.find(u=>/pricing|rates|book.*engineer/i.test(new URL(u).pathname));
    const samples=await Promise.all([...new Set([detail,resource,pricing].filter(Boolean))].slice(0,3).map(read));
    const row={domain,pool:supplied.includes(domain)?'supplied complete domain':'supplemental comparison',checkedAt:new Date().toISOString(),home,samples,domainCreated:'Not measured',backlinks:'Not measured; no backlink provider access',indexedPages:'Not measured; public URLs are not an index count',aiCitations:'Not tested in authenticated AI products'};
    result.push(row);
    await fs.writeFile(`${output}/${domain}.json`,JSON.stringify(row,null,2));
    console.log(`${result.length}/50 ${domain} ${home.status||home.error}`);
  }
}));
const csv=rows=>'\uFEFF'+rows.map(r=>r.map(v=>`"${String(v??'').replaceAll('"','""')}"`).join(',')).join('\r\n')+'\r\n';
result.sort((a,b)=>domains.indexOf(a.domain)-domains.indexOf(b.domain));
await fs.writeFile('competitor-audit-50-domains.csv',csv([['Domain','Pool','Checked at UTC','Homepage HTTP','Final homepage','Title','Description','H1 count','Observed topic terms (not rankings)','Korean script observed','Price-like text observed (not a verified rate)','Sample URLs','Sample HTTP statuses','Domain history','Backlinks','Indexed pages','AI citations'],...result.map(r=>[r.domain,r.pool,r.checkedAt,r.home.status||r.home.error,r.home.finalUrl,r.home.title,r.home.description,r.home.h1?.length,[...new Set([r.home,...r.samples].flatMap(p=>p.terms||[]))].join('; '),[r.home,...r.samples].some(p=>p.hasKorean),[r.home,...r.samples].some(p=>p.priceMention),r.samples.map(p=>p.url).join('; '),r.samples.map(p=>p.status||p.error).join('; '),r.domainCreated,r.backlinks,r.indexedPages,r.aiCitations])]));
console.log(JSON.stringify({domains:result.length,home200:result.filter(r=>r.home.status===200).length}));
