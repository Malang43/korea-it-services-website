import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),cache=new Map(),invalidations=[];
function load(file){file=path.resolve(file);if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));if(!fs.existsSync(file))file+='.ts';if(cache.has(file))return cache.get(file);const mod={exports:{}};cache.set(file,mod.exports);const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,esModuleInterop:true}}).outputText;new Function('exports','require','module',js)(mod.exports,id=>id==='next/cache'?{revalidateTag:(...a)=>invalidations.push(a)}:id==='server-only'?{}:id.startsWith('@/')?load('src/'+id.slice(2)):id.startsWith('.')?load(path.resolve(path.dirname(file),id)):require(id),mod);return mod.exports;}
const session=load('src/app/api/editorial/session/route.ts'),handlers=load('src/app/api/editorial/articles/route.ts');
const secret='reserved-test-key-012345678901234567890',origin='https://onsiteitdesk.com';
process.env.BLOG_ADMIN_ENABLED='true';process.env.BLOG_ADMIN_SECRET=secret;process.env.BLOG_ADMIN_ORIGIN=origin;process.env.CMS_PROVIDER='supabase';process.env.SUPABASE_URL='https://reservedtest.supabase.co';process.env.SUPABASE_SERVICE_ROLE_KEY='reserved-test-key';
const drafts=JSON.parse(fs.readFileSync('content/articles.json','utf8'));
let db={revision:0,payload:{articles:drafts,schedule:{timeZone:'Asia/Seoul',publicationTime:'09:00'}}},cookie='';
const request=(body,extra={})=>new Request(`${origin}/api/editorial/articles/`,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',Cookie:cookie,...extra},body:JSON.stringify(body)});
assert.equal((await handlers.GET(new Request(origin))).status,401);
assert.equal((await session.POST(request({secret:'bad'}))).status,401);
const login=await session.POST(request({secret}));assert.equal(login.status,200);cookie=login.headers.get('set-cookie').split(';')[0];assert(login.headers.get('set-cookie').includes('HttpOnly'));assert(login.headers.get('set-cookie').includes('Secure'));
const original=globalThis.fetch;
try{
 globalThis.fetch=async(url,options)=>{
  assert(String(url).startsWith('https://reservedtest.supabase.co/'));
  if(String(url).endsWith('save_blog_store')){const data=JSON.parse(options.body);if(data.expected_revision!==db.revision)return new Response(null,{status:409});db={revision:db.revision+1,payload:data.next_payload};return new Response(null,{status:204});}
  return Response.json([db]);
 };
 assert.equal((await handlers.GET(new Request(origin,{headers:{Cookie:cookie}}))).status,200);
 const newArticle={...structuredClone(drafts[0]),slug:'new-review-checklist'};
 let r=await handlers.POST(request({action:'save',revision:0,article:newArticle}));assert.equal(r.status,200);assert.equal(db.payload.articles.length,drafts.length+1);
 assert.equal((await handlers.POST(request({action:'save',revision:0,article:newArticle}))).status,409);
 assert.equal((await handlers.POST(request({action:'approveOnly',revision:1,slugs:[newArticle.slug]}))).status,200);
 assert.equal(db.payload.articles.find(a=>a.slug===newArticle.slug).publicationState,'approved');
 assert.equal((await handlers.POST(request({action:'approve',revision:2,slugs:[newArticle.slug],firstDate:'2099-01-01'}))).status,400,'Launch must be activated before continuing queue');
 // A recorded, completed launch fixture isolates this existing continuing-queue handler test.
 db.payload.schedule.launch={firstPublishAt:'2026-12-18T00:00:00Z',releaseAt:'2026-12-17T00:00:00Z',activationNotBefore:'2026-12-18T00:00:00Z',activatedAt:'2026-12-17T00:00:00Z',approvedBy:'SYNTHETIC TEST',slugs:drafts.map(a=>a.slug),review:{englishReviewer:'TEST EN',koreanReviewer:'TEST KO',technicalReviewer:'TEST TECH',reviewedAt:'2026-12-17T00:00:00Z'}};
 assert.equal((await handlers.POST(request({action:'approve',revision:2,slugs:[newArticle.slug],firstDate:'2099-01-01'}))).status,200);
 assert.equal(db.payload.articles.find(a=>a.slug===newArticle.slug).publicationState,'scheduled');
 assert.equal((await handlers.POST(request({action:'save',revision:3,article:newArticle,originalSlug:newArticle.slug}))).status,200);
 assert.equal(db.payload.articles.find(a=>a.slug===newArticle.slug).status,'draft');
 assert.equal((await handlers.POST(request({action:'save',revision:4,article:newArticle},{Origin:'https://attacker.example'}))).status,403);
 assert.equal((await handlers.POST(request({action:'save',revision:4,article:{...newArticle,services:['invented-service']},originalSlug:newArticle.slug}))).status,400);
 assert.equal(invalidations.length,4);for(const call of invalidations)assert.deepEqual(call,['articles',{expire:0}]);
 const imported=Array.from({length:30},(_,i)=>({...structuredClone(drafts[0]),slug:`handler-import-${i}`,status:'approved',approvedBy:'Forged approval',approvalDigest:'forged'}));
 assert.equal((await handlers.POST(request({action:'import',revision:4,articles:imported}))).status,200);
 assert(db.payload.articles.filter(a=>a.slug.startsWith('handler-import-')).every(a=>a.status==='draft'&&!a.approvalDigest));
 const before=JSON.stringify(db);
 assert.equal((await handlers.POST(request({action:'import',revision:5,articles:imported}))).status,400);assert.equal(JSON.stringify(db),before);
 assert.equal((await handlers.POST(request({action:'import',revision:5,articles:[{...drafts[0],slug:'invalid-ref-import',engineers:['oit-000000000000']}]}))).status,400);assert.equal(JSON.stringify(db),before);
 assert.equal(invalidations.length,5);assert.equal(db.payload.history.length,5);assert(db.payload.schedule.launch,'Launch history survives imports and approvals');
 // Exercise the new launch endpoint against the isolated in-memory CMS, with the actual handler.
 db={revision:20,payload:{articles:structuredClone(drafts),schedule:{timeZone:'Asia/Seoul',publicationTime:'09:00'}}};
 const {publicationDatesAfter}=load('src/lib/publication-calendar.ts'),releaseAt=new Date(Date.now()-60000).toISOString(),activationNotBefore=new Date(Math.ceil(Date.now()/86400000)*86400000).toISOString(),firstPublishAt=publicationDatesAfter(releaseAt,30,activationNotBefore)[0];
 const activation={action:'activateLaunch',revision:20,slugs:drafts.map(a=>a.slug),releaseAt,activationNotBefore,firstPublishAt,review:{englishReviewer:'SYNTHETIC EN',koreanReviewer:'SYNTHETIC KO',technicalReviewer:'SYNTHETIC TECH',reviewedAt:new Date(Date.now()-60000).toISOString()}};
 assert.equal((await handlers.POST(request({...activation,firstPublishAt:'2099-01-01T00:00:00Z'}))).status,400,'Stale calendar rejected');
 assert.equal((await handlers.POST(request({...activation,slugs:[...activation.slugs].reverse()}))).status,400,'Order cannot change');
 assert.equal((await handlers.POST(request({...activation,review:{...activation.review,koreanReviewer:''}}))).status,400,'Both language reviews required');
 assert.equal((await handlers.POST(request(activation))).status,200);assert.equal(db.revision,21);assert.equal(db.payload.history.length,1);assert(db.payload.articles.every(a=>a.publicationState==='scheduled'));assert.equal(db.payload.articles[29].publishAt,new Date(Date.parse(firstPublishAt)+29*86400000).toISOString());
 const activated=JSON.stringify(db);assert.equal((await handlers.POST(request({...activation,revision:21}))).status,200);assert.equal(JSON.stringify(db),activated,'Idempotent retry has no write or new history event');
 assert.equal((await handlers.POST(request({action:'schedule',revision:21,schedule:{timeZone:'Asia/Seoul',publicationTime:'09:00',weekdays:[2,5],launch:{firstPublishAt:'2099-01-01T00:00:00Z'}}}))).status,200);assert.equal(db.payload.schedule.launch.firstPublishAt,firstPublishAt,'Defaults cannot reset the launch');assert.equal(db.payload.history.length,2);assert.equal(invalidations.length,7);
 fs.mkdirSync('verification/daily-publishing',{recursive:true});fs.writeFileSync('verification/daily-publishing/handler-results.json',JSON.stringify({status:'passed',mockedCms:true,activationAndReadback:true,calendarReviewGuard:true,bilingualReviewGuard:true,agreedSequence:true,immutableLaunch:true,idempotentRetry:true,historyEvents:2,realCmsWrites:0},null,2));
 assert.equal((await session.DELETE(request({}))).status,200);
}finally{globalThis.fetch=original;}
console.log('PASS direct handler integration: login/cookie, unauthorized access, create, stale revision, approve-only, schedule, withdraw, invalid references, cross-origin rejection and blocking cache invalidation. Database/cache are mocked; no HTTP or real CMS.');
