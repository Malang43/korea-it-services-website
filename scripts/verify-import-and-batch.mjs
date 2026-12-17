import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadTypeScript} from './test-loader.mjs';
const {importDrafts,approveQueue}=loadTypeScript('src/lib/editorial-workflow.ts');
const {publicArticles,articleDigest}=loadTypeScript('src/lib/article-model.ts');
const {supabaseConfig}=loadTypeScript('src/lib/editorial-store.ts');
const source=JSON.parse(fs.readFileSync('content/articles.json','utf8'))[0];
const original={revision:0,payload:{articles:[],schedule:{timeZone:'Asia/Seoul',publicationTime:'09:00'}}};
for(const count of [7,30]){
 const input=Array.from({length:count},(_,i)=>({...structuredClone(source),slug:`imported-draft-${i}`,status:'approved',approvedBy:'Untrusted imported claim',approvedAt:'2020-01-01T00:00:00Z',approvalDigest:'untrusted'}));
 const payload=importDrafts(original,input);
 assert.equal(payload.articles.length,count);assert.equal(original.payload.articles.length,0);
 assert(payload.articles.every(a=>a.status==='draft'&&!a.approvedBy&&!a.approvalDigest));assert.equal(publicArticles(payload.articles).length,0);
 const queue=approveQueue({revision:1,payload},input.map(a=>a.slug),'2099-01-01','Test reviewer',payload.schedule,Date.parse('2098-12-31'));
 assert.equal(new Set(queue.articles.map(a=>a.publishAt)).size,count);
 queue.articles.forEach((a,i)=>{assert.equal(Date.parse(a.publishAt),Date.parse('2099-01-01T00:00:00Z')+i*86400000);assert.equal(a.approvalDigest,articleDigest(a));});
 assert.equal(publicArticles(queue.articles,Date.parse('2099-01-01T00:00:00Z')).length,1);
}
assert.throws(()=>importDrafts(original,[]));assert.throws(()=>importDrafts(original,Array(31).fill(source)));
assert.throws(()=>importDrafts(original,[source,source]),/Duplicate/);assert.equal(original.payload.articles.length,0);
assert.throws(()=>importDrafts(original,[{...source,image:'https://example.test/image.jpg'}]));
process.env.SUPABASE_URL='https://reservedtest.supabase.co';process.env.SUPABASE_SECRET_KEY='sb_secret_reserved_test';process.env.SUPABASE_SERVICE_ROLE_KEY='legacy-reserved-test';
assert.equal(supabaseConfig().headers.apikey,'sb_secret_reserved_test');assert.equal(supabaseConfig().headers.Authorization,undefined);
delete process.env.SUPABASE_SECRET_KEY;assert.equal(supabaseConfig().headers.Authorization,'Bearer legacy-reserved-test');
console.log('PASS 7/30 draft-only imports, forged approval stripping, atomic duplicate rejection, exact daily queues, first-publication boundary and modern/legacy server-key headers. No live CMS.');
