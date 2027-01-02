import fs from 'node:fs';
import assert from 'node:assert/strict';
const root='verification/master-seo-2026-12-31',results=[];
const summary=JSON.parse(fs.readFileSync('seo-audit-reports/2026-12-31/commercial-variation-summary.json'));
assert.equal(summary.original_rows,230);assert.equal(summary.categories,14);assert.equal(summary.modifier_reviews,112);
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&quot;','"');
for(const locale of ['en','ko']){
 const route=(locale==='ko'?'/ko':'')+'/services/desktop-euc-support/';
 const docs=[];
 for(const [target,port] of [['priorCandidate',3106],['expandedCandidate',3104]]){
  const response=await fetch(`http://127.0.0.1:${port}`+route);assert.equal(response.status,200);
  const html=await response.text(),main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  docs.push({target,title:decode(html.match(/<title>(.*?)<\/title>/s)[1]),h1:decode(main.match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1].replace(/<[^>]*>/g,'')),description:decode(html.match(/<meta name="description" content="([^"]*)"/)[1]),images:[...main.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m=>m[1]),main});
 }
 const [old,next]=docs;
 assert.equal(next.title,old.title,'Approved Desktop title preserved');assert.equal(next.h1,old.h1,'Approved H1 preserved');
 assert.notEqual(next.description,old.description,'Description improves commercial service intent');
 assert.deepEqual(next.images,old.images,'No new or changed images');
 for(const phrase of locale==='en'?['IT desktop services in South Korea','deskside services','Workplace IT services','Enterprise desktop services','Desktop IT outsourcing','L1/L2','English/Korean','Nationwide engineer dispatch']:['데스크톱 IT 지원 서비스','데스크사이드 지원','한영','L1/L2','데스크톱 IT 아웃소싱','전국 엔지니어 방문'])assert(next.main.includes(phrase),phrase);
 assert(next.main.includes((locale==='ko'?'/ko':'')+'/services/microsoft-endpoint-support/'),'Existing specialist owner linked');
 const {main:unusedOld,...before}=old,{main:unusedNext,...after}=next;void unusedOld;void unusedNext;
 results.push({locale,route,before,after,preservedTitle:true,preservedH1:true,preservedImages:true});
}
const output={passed:true,keywordRows:summary.expanded_rows,newRows:summary.new_rows,results};
fs.writeFileSync(root+'/commercial-expansion-verification.json',JSON.stringify(output,null,2));
const cache=new Map(),gaps=[];
const terms={en:{services:/\bservices?\b/gi,support:/\bsupport\b/gi,solutions:/\bsolutions?\b/gi,provider:/\bproviders?\b/gi,company:/\bcompan(?:y|ies)\b/gi,engineer:/\bengineers?\b/gi,Korea:/\bKorea\b/gi,SouthKorea:/\bSouth Korea\b/gi},ko:{services:/서비스/g,support:/지원/g,solutions:/솔루션/g,provider:/업체/g,company:/회사|기업/g,engineer:/엔지니어/g,Korea:/한국/g,SouthKorea:/대한민국/g}};
for(const category of summary.category_owners)for(const locale of ['en','ko']){
 const route=(locale==='ko'?'/ko':'')+category.owner,counts=[];
 for(const port of [3106,3104]){
  const key=port+route;if(!cache.has(key)){const html=await(await fetch(`http://127.0.0.1:${port}`+route)).text();cache.set(key,decode(html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1].replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/g,'').replace(/<[^>]*>/g,' ')));}
  const text=cache.get(key);counts.push(Object.fromEntries(Object.entries(terms[locale]).map(([name,pattern])=>[name,(text.match(pattern)||[]).length])));
 }
 gaps.push({...category,locale,route,before:counts[0],after:counts[1]});
}
assert.equal(gaps.length,28);
fs.writeFileSync('seo-audit-reports/2026-12-31/commercial-onpage-gap-analysis.json',JSON.stringify({note:'Server-rendered main-content wording counts across all 14 category owners in both languages. Counts diagnose vocabulary only, not rankings or a requirement to render all aliases. Some categories intentionally share an existing owner.',rows:gaps},null,2));
console.log(JSON.stringify({passed:true,keywordRows:summary.expanded_rows,newRows:summary.new_rows,approvedTitleAndH1Preserved:true,localizedPages:2}));
