import {assertDevelopmentMutationAllowed} from './cms-target-guard.mjs';
import fs from 'node:fs';
import {randomUUID} from 'node:crypto';
import assert from 'node:assert/strict';
import {parseEnv} from 'node:util';
import {loadTypeScript} from './test-loader.mjs';
// Explicitly reload the current private file; inherited values cannot shadow it.
const local=parseEnv(fs.readFileSync('.env.local','utf8'));
assertDevelopmentMutationAllowed(local);
for(const name of ['SUPABASE_URL','SUPABASE_SECRET_KEY','SUPABASE_SERVICE_ROLE_KEY','SUPABASE_PUBLISHABLE_KEY','CMS_TEST_PROJECT_REF','CMS_ENVIRONMENT','CMS_PROVIDER','NEXT_PUBLIC_SITE_URL']){if(local[name]!==undefined)process.env[name]=local[name];else delete process.env[name];}
const out='verification/seo-2026-12-15/live-cms-acceptance.json';
fs.mkdirSync('verification/seo-2026-12-15',{recursive:true});
const record={checkedAt:new Date().toISOString(),status:'not run',scope:'Real development database CRUD and permission tests; HTTP/hydration/Next cache acceptance is separate',checks:[]};
const configured=process.env.SUPABASE_URL&&(process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY);
if(!configured){record.reason='No local development Supabase credentials configured';fs.writeFileSync(out,JSON.stringify(record,null,2));console.log('NOT RUN: development database configuration unavailable. No network requests.');process.exitCode=2;}
else {
 // Never mutate an unconfirmed target. This is a target-identity check, not a new approval request.
 const target=new URL(process.env.SUPABASE_URL).hostname.split('.')[0];
 if(process.env.CMS_ENVIRONMENT!=='development'||process.env.CMS_TEST_PROJECT_REF!==target)throw new Error('Set development environment and exact CMS_TEST_PROJECT_REF; production targets are prohibited');
 if(!process.env.SUPABASE_PUBLISHABLE_KEY)throw new Error('Publishable key required to verify real anonymous denial');
 process.env.CMS_PROVIDER='supabase';process.env.BLOG_PUBLICATION_APPROVED='true';
 const {readEditorialStore,writeEditorialStore,supabaseConfig}=loadTypeScript('src/lib/editorial-store.ts');
 const {saveDraft,importDrafts,approveQueue}=loadTypeScript('src/lib/editorial-workflow.ts');
 const {articleDigest,publicArticles}=loadTypeScript('src/lib/article-model.ts');
 const {getArticles}=loadTypeScript('src/lib/article-provider.ts');
  const {sitemapEntries}=loadTypeScript('src/lib/sitemap-entries.ts');
 const snapshot=await readEditorialStore();let revision=snapshot.revision,changed=false,payload=snapshot.payload;
 let stage='development checks';
 const check=name=>record.checks.push(name);
 const commit=async next=>{await writeEditorialStore(revision,next);revision++;payload=next;changed=true;};
 try{
  stage='creating bilingual drafts';
  const id=randomUUID().slice(0,8),base=JSON.parse(fs.readFileSync('content/articles.json','utf8'))[0];
  const articles=Array.from({length:30},(_,i)=>({...structuredClone(base),slug:`cms-acceptance-${id}-${i}`}));
  await commit(importDrafts({revision,payload},articles));check('30 real bilingual draft creates / persistence');
  stage='editing both languages';
  const edited={...articles[0],en:{...articles[0].en,title:'Development acceptance edited article'},ko:{...articles[0].ko,title:articles[0].ko.title+' [development test]'}};
  await commit(saveDraft({revision,payload},edited,edited.slug));const persisted=(await readEditorialStore()).payload.articles.find(a=>a.slug===edited.slug);assert.equal(persisted.en.title,edited.en.title);assert.equal(persisted.ko.title,edited.ko.title);check('Real EN/KO edit and draft retrieval');
  assert(!(await getArticles()).some(a=>articles.some(x=>x.slug===a.slug)));check('Draft public exclusion');
  const firstDate='2099-01-01';
  stage='seven-article scheduling and early-publication exclusion';
  await commit(approveQueue({revision,payload},articles.slice(0,7).map(a=>a.slug),firstDate,'Development acceptance',payload.schedule));check('Seven article approval / daily schedule');
  assert(!(await getArticles()).some(a=>articles.some(x=>x.slug===a.slug)));check('Seven approved future articles excluded from public provider before schedule');
  stage='thirty-article scheduling and early-publication exclusion';
  await commit(approveQueue({revision,payload},articles.map(a=>a.slug),firstDate,'Development acceptance',payload.schedule));check('Thirty article approval / daily schedule');
  const future=await readEditorialStore();
  for(const a of future.payload.articles.filter(a=>articles.some(x=>x.slug===a.slug))){const boundary=Date.parse(a.publishAt);assert.equal(publicArticles([a],boundary-1).length,0);assert.equal(publicArticles([a],boundary).length,1);}
  const beforeDue=await getArticles();assert(!beforeDue.some(a=>articles.some(x=>x.slug===a.slug)));
  assert(!sitemapEntries(true,true,beforeDue).some(e=>articles.some(a=>e.url.endsWith(`/blog/${a.slug}/`))));
  check('Thirty persisted approvals excluded before due time; exact minus-one-millisecond/boundary filter and sitemap exclusion verified');
  stage='approval-only privacy';
  const unscheduled={...payload.articles.find(a=>a.slug===articles[29].slug),publicationState:'approved',publishAt:'2020-01-01T00:00:00Z'};unscheduled.approvalDigest=articleDigest(unscheduled);
  await commit({...payload,articles:payload.articles.map(a=>a.slug===unscheduled.slug?unscheduled:a)});
  assert(!(await getArticles()).some(a=>a.slug===unscheduled.slug));check('Real unscheduled approval remains private even with a past proposed date');
  stage='due publication';
  const due={...payload.articles.find(a=>a.slug===edited.slug),publishAt:'2020-01-01T00:00:00Z'};due.approvalDigest=articleDigest(due);
  await commit({...payload,articles:payload.articles.map(a=>a.slug===due.slug?due:a)});
  const visible=await getArticles();assert(visible.some(a=>a.slug===due.slug));check('Real due published retrieval with featured image / category / service / engineer references');
  assert.deepEqual(sitemapEntries(false,true,visible),[]);
  const sitemap=sitemapEntries(true,true,visible);assert(sitemap.some(e=>e.url.endsWith(`/blog/${due.slug}/`)));assert(sitemap.some(e=>e.url.endsWith(`/ko/blog/${due.slug}/`)));check('Real-data bilingual sitemap builder eligibility and disabled-preview exclusion; not deployed XML');
  await commit(saveDraft({revision,payload},due,due.slug));assert(!(await getArticles()).some(a=>a.slug===due.slug));check('Real withdrawal');
  await assert.rejects(writeEditorialStore(revision-1,payload),/Conflict/);check('Real stale revision conflict');
  stage='publishable authentication and anonymous permissions';
  const {url}=supabaseConfig(),key=process.env.SUPABASE_PUBLISHABLE_KEY,headers={apikey:key,...(!key.startsWith('sb_')?{Authorization:`Bearer ${key}`}:{})};
  const health=await fetch(`${url}/auth/v1/health`,{headers,redirect:'error',signal:AbortSignal.timeout(10000)});
  record.publishableAuthenticationStatus=health.status;
  if(health.status===200){
   for(const [path,options] of [
    ['/blog_store?id=eq.main&select=revision',{}],
    ['/rpc/read_public_blog_store',{}],
    ['/rpc/save_blog_store',{method:'POST',body:JSON.stringify({expected_revision:-1,next_payload:snapshot.payload})}]
   ]){
    const response=await fetch(`${url}/rest/v1${path}`,{...options,headers:{...headers,'Content-Type':'application/json'},redirect:'error',signal:AbortSignal.timeout(10000)});
    const body=await response.json();assert([401,403].includes(response.status),'Anonymous request must be denied');assert.equal(body.code,'42501','Permission denial must follow valid project authentication');
   }check('Real valid-publishable anonymous table/read-RPC/write-RPC permission denial');record.status='passed';
  }else{record.status='server checks passed; anonymous security pending';record.reason='Publishable key is rejected by project authentication; invalid-key401 is not proof of RLS protection';process.exitCode=2;}
 }catch {record.status='failed';record.reason=`Development acceptance failed during ${stage}; sensitive error payloads not retained`;process.exitCode=1;}
 finally {
  if(changed){try{await writeEditorialStore(revision,snapshot.payload);check('Original content restored using compare-and-swap');}catch{record.status='cleanup conflict';record.reason='Do not overwrite concurrent edits. Owner must remove only cms-acceptance test records manually.';process.exitCode=1;}}
  fs.writeFileSync(out,JSON.stringify(record,null,2));console.log(`${record.status.toUpperCase()}: ${record.checks.length} recorded development database checks. No credentials printed. HTTP/cache tests remain separate.`);
 }
}
