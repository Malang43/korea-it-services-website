import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),cache=new Map(),invalidations=[];
function load(file){file=path.resolve(file);if(!fs.existsSync(file))file+='.ts';if(cache.has(file))return cache.get(file);const mod={exports:{}};cache.set(file,mod.exports);const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,esModuleInterop:true}}).outputText;new Function('exports','require','module',js)(mod.exports,id=>id==='next/cache'?{revalidateTag:(...a)=>invalidations.push(a)}:id==='server-only'?{}:id.startsWith('@/')?load('src/'+id.slice(2)):id.startsWith('.')?load(path.resolve(path.dirname(file),id)):require(id),mod);return mod.exports;}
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
 assert.equal(invalidations.length,5);
 assert.equal((await session.DELETE(request({}))).status,200);
}finally{globalThis.fetch=original;}
console.log('PASS direct handler integration: login/cookie, unauthorized access, create, stale revision, approve-only, schedule, withdraw, invalid references, cross-origin rejection and blocking cache invalidation. Database/cache are mocked; no HTTP or real CMS.');
