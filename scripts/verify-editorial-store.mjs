import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadTypeScript} from './test-loader.mjs';
const {readEditorialStore,writeEditorialStore}=loadTypeScript('src/lib/editorial-store.ts');
const {getArticles}=loadTypeScript('src/lib/article-provider.ts');
const {approveQueue}=loadTypeScript('src/lib/editorial-workflow.ts');
const file='verification/cms-local-store.json';
if(fs.existsSync(file))throw new Error('Refusing to overwrite administrator content. Export/move the existing mock store before this isolated test.');
process.env.CMS_PROVIDER='mock';delete process.env.NETLIFY;delete process.env.VERCEL;
try{
 const initial=await readEditorialStore();assert.equal(initial.revision,0);assert.equal(initial.payload.articles.length,8);
 await writeEditorialStore(0,initial.payload);assert.equal((await readEditorialStore()).revision,1);
 await assert.rejects(writeEditorialStore(0,initial.payload),/Conflict/);
 const outcomes=await Promise.allSettled([writeEditorialStore(1,initial.payload),writeEditorialStore(1,initial.payload)]);
 assert.equal(outcomes.filter(x=>x.status==='fulfilled').length,1);assert.equal((await readEditorialStore()).revision,2);
 process.env.BLOG_PUBLICATION_APPROVED='true';assert.deepEqual(await getArticles(),[]);
 process.env.NETLIFY='true';await assert.rejects(readEditorialStore(),/local-only/);await assert.rejects(writeEditorialStore(2,initial.payload),/local-only/);delete process.env.NETLIFY;
}finally{if(fs.existsSync(file))fs.unlinkSync(file);}
process.env.CMS_PROVIDER='supabase';process.env.SUPABASE_URL='https://reservedtest.supabase.co';process.env.SUPABASE_SERVICE_ROLE_KEY='test-key-not-real';
const original=globalThis.fetch;let count=0;
const drafts=JSON.parse(fs.readFileSync('content/articles.json','utf8'));
const queue=approveQueue({revision:0,payload:{articles:drafts,schedule:{timeZone:'Asia/Seoul',publicationTime:'09:00'}}},drafts.map(a=>a.slug),'2020-01-02','Test',{timeZone:'Asia/Seoul',publicationTime:'09:00'},Date.parse('2020-01-01'));
try{
 globalThis.fetch=async(url,options)=>{
  count++;assert(String(url).startsWith('https://reservedtest.supabase.co/rest/v1/'));assert.equal(options.headers.apikey,'test-key-not-real');
  if(String(url).endsWith('read_public_blog_store')){assert.equal(options.next.revalidate,900);assert.deepEqual(options.next.tags,['articles']);return Response.json([...queue.articles,{...drafts[0],slug:"unapproved-extra-draft"}]);}
  if(String(url).endsWith('save_blog_store')){assert.equal(options.cache,'no-store');assert.equal(JSON.parse(options.body).expected_revision,5);return new Response(null,{status:204});}
  assert.equal(options.cache,'no-store');return Response.json([{revision:5,payload:queue}]);
 };
 assert.equal((await readEditorialStore()).revision,5);await writeEditorialStore(5,queue);assert.equal((await getArticles()).length,8);
 globalThis.fetch=async()=>new Response(null,{status:409});await assert.rejects(writeEditorialStore(5,queue),/Conflict/);
 globalThis.fetch=async()=>new Response(null,{status:503});await assert.rejects(getArticles(),/CMS read failed/);
}finally{globalThis.fetch=original;}
console.log(`PASS atomic local persistence, concurrent-save conflict, draft/public separation, hosted mock rejection, mocked Supabase credentials/read/write/CAS/cache/filter/outage (${count} mocked requests). No live CMS requests.`);
