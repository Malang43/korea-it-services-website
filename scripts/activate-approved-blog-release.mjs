import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {parseEnv} from 'node:util';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {loadTypeScript} from './test-loader.mjs';

// Run only after authenticated Netlify readiness and the one successful deployment.
// This uses the accepted HTTPS administrator API, never bypassing local CMS guards.
const receiptPath=process.argv[2];
if(!receiptPath||process.argv[3]!=='--apply')throw new Error('Usage: node scripts/activate-approved-blog-release.mjs <verified-Netlify-receipt.json> --apply');
const receipt=JSON.parse(fs.readFileSync(receiptPath,'utf8'));
assert.equal(receipt.source,'Authenticated Netlify API');
assert.equal(receipt.state,'ready');
assert.equal(receipt.creditsVerified,true);
assert.equal(receipt.productionConfigurationVerified,true);
assert(receipt.id&&receipt.site_id&&receipt.published_at);
const head=spawnSync('git',['rev-parse','HEAD'],{encoding:'utf8',windowsHide:true}).stdout.trim();
assert(/^[a-f0-9]{40}$/.test(head)&&receipt.commit_ref===head,'Deploy must match the final committed revision');
const {publicationDatesAfter,publicationSchedule}=loadTypeScript('src/lib/publication-calendar.ts');
const {articleIssues,approvedArticle}=loadTypeScript('src/lib/article-model.ts');
const articles=JSON.parse(fs.readFileSync('30-bilingual-articles.json','utf8')).articles;
assert.equal(articles.length,30);assert.equal(new Set(articles.map(a=>a.slug)).size,30);
assert.equal(articles[0].en.primaryKeyword,'Onsite IT Desk South Korea');
for(const article of articles)assert.deepEqual(articleIssues(article),[]);
const dates=publicationDatesAfter(receipt.published_at,articles.length);
assert(Date.parse(dates[0])>Date.now(),'First deployment-anchored slot elapsed; do not backdate');
const origin='https://onsiteitdesk.com';
const homepage=await fetch(origin+'/',{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15000)});
assert.equal(homepage.status,200);
assert.equal((await homepage.text()).match(/<meta name="build-commit" content="([^"]*)/i)?.[1],head);
const adminFile=path.join(os.homedir(),'.codex','secrets','onsiteitdesk-production-admin.env');
const secret=parseEnv(fs.readFileSync(adminFile,'utf8')).BLOG_ADMIN_SECRET;
assert(/^[A-Za-z0-9_-]{64}$/.test(secret||''),'Use the prepared private production administrator credential');
const login=await fetch(origin+'/api/editorial/session/',{method:'POST',redirect:'error',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({secret}),signal:AbortSignal.timeout(15000)});
assert.equal(login.status,200,'Production administrator login failed; no content write attempted');
const setCookie=login.headers.get('set-cookie')||'';
assert(setCookie.includes('HttpOnly')&&setCookie.includes('Secure')&&setCookie.includes('SameSite=Strict'));
const cookie=setCookie.split(';')[0];
async function request(method='GET',body){
 const r=await fetch(origin+'/api/editorial/articles/',{method,redirect:'error',cache:'no-store',headers:{Cookie:cookie,Origin:origin,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(30000)});
 if(!r.ok)throw new Error('Production CMS HTTP '+r.status+'; stop and inspect configuration/revision without bypassing guards');
 return r.json();
}
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.entries(value).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,canonical(v)])):value;
const fingerprint=a=>JSON.stringify(canonical(Object.fromEntries(['slug','category','author','image','en','ko','services','engineers','sources'].map(k=>[k,a[k]]))));
let store=await request();const revisionBefore=store.revision;
assert.equal(store.payload.articles.length,30,'Do not append duplicates or remove unrelated records');
assert.deepEqual(store.payload.articles.map(a=>a.slug).sort(),articles.map(a=>a.slug).sort());
const sameContent=()=>articles.every(a=>fingerprint(a)===fingerprint(store.payload.articles.find(b=>b.slug===a.slug)));
const alreadyScheduled=()=>sameContent()&&articles.every((a,i)=>{const current=store.payload.articles.find(b=>b.slug===a.slug);return approvedArticle(current)&&current.publicationState==='scheduled'&&current.publishAt===dates[i];});
let mutations=0;
if(!alreadyScheduled()){
 assert(store.payload.articles.every(a=>a.status==='draft'),'Mixed or conflicting approvals require inspection; no overwrite attempted');
 if(!sameContent()){
  store=await request('POST',{action:'replaceDrafts',revision:store.revision,articles});mutations++;
  assert.equal(store.payload.articles.length,30);assert(sameContent());
 }
 assert(Date.parse(dates[0])>Date.now(),'First slot elapsed before approval; stop rather than backdate');
 store=await request('POST',{action:'approve',revision:store.revision,slugs:articles.map(a=>a.slug),firstDate:dates[0].slice(0,10),schedule:publicationSchedule});mutations++;
 assert(alreadyScheduled(),'Read back approval identity, content and every exact publication date');
}
store=await request();assert(alreadyScheduled());assert.deepEqual(store.payload.schedule.weekdays,[2,5]);
const out='verification/authorized-release';fs.mkdirSync(out,{recursive:true});
const q=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const format=(v,zone)=>new Intl.DateTimeFormat('en-GB',{dateStyle:'long',timeStyle:'short',timeZone:zone}).format(new Date(v));
const rows=[['Sequence','Two-slot week','Slug','English title','Korean title','Seoul publication','Karachi publication','UTC instant','Languages','CMS state'],...articles.map((a,i)=>[i+1,Math.floor(i/2)+1,a.slug,a.en.title,a.ko.title,format(dates[i],'Asia/Seoul'),format(dates[i],'Asia/Karachi'),dates[i],'English and Korean together','Approved and scheduled'])];
fs.writeFileSync(out+'/production-15-week-calendar.csv','\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\n')+'\n');
fs.writeFileSync(out+'/cms-activation.json',JSON.stringify({completedAt:new Date().toISOString(),deploymentId:receipt.id,commit:head,deploymentCompletedAt:receipt.published_at,revisionBefore,revisionAfter:store.revision,mutations,articles:30,versions:60,duplicates:0,schedule:publicationSchedule,first:dates[0],last:dates.at(-1),sourceSha256:createHash('sha256').update(fs.readFileSync('30-bilingual-articles.json')).digest('hex'),verifiedReadback:true},null,2));
console.log('Verified production import/approval/scheduling of 30 paired records. Calendar: '+out+'/production-15-week-calendar.csv. No deployment triggered by CMS activation.');
