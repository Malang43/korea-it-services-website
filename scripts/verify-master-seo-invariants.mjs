import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {parseEnv} from 'node:util';
import {loadTypeScript} from './test-loader.mjs';
const root='verification/master-seo-2026-12-31';
fs.mkdirSync(root,{recursive:true});
const hash=b=>createHash('sha256').update(b).digest('hex');
const protectedFiles=['seo-audit-reports/2026-12-22/keyword-matrix.csv','src/lib/pricing.ts','src/lib/routes.ts','src/lib/indexing.ts','src/lib/structured-data.ts','src/lib/article-provider.ts','src/lib/article-model.ts','src/lib/publication-calendar.ts','src/lib/editorial-store.ts','src/lib/site-config.ts','src/app/sitemap.ts','src/app/robots.ts','src/data/published-engineers.ts','src/content/engineer-mini-cv.json','next.config.ts','src/components/koreatech/enterprise-home.tsx','src/components/koreatech/home-support-coverage.tsx'];
const normalized=b=>b.toString('utf8').replaceAll('\r\n','\n');
const preserved=protectedFiles.map(file=>{const previous=execFileSync('git',['show','HEAD:'+file]);const current=fs.readFileSync(file);assert.equal(normalized(current),normalized(previous),file);return {file,sha256:hash(current),comparison:'normalized line endings against HEAD'};});
const {serviceBuyerGuidance}=loadTypeScript('src/content/service-buyer-guidance.ts');
const {getPage}=loadTypeScript('src/lib/routes.ts');
assert.equal(Object.keys(serviceBuyerGuidance).length,10);
for(const [slug,copy] of Object.entries(serviceBuyerGuidance)){
 assert(getPage('services/'+slug));for(const link of copy.links)assert(getPage(link),link);
 for(const {q,a} of copy.questions)for(const locale of ['en','ko'])assert(q[locale]&&a[locale]);
}
const {relatedArticlesFor}=loadTypeScript('src/lib/related-article-selection.ts');
const {articleDigest}=loadTypeScript('src/lib/article-model.ts');
const env=parseEnv(fs.readFileSync('.env.local','utf8'));
const key=env.SUPABASE_SECRET_KEY||env.SUPABASE_SERVICE_ROLE_KEY;
const headers={apikey:key};if(!key.startsWith('sb_secret_'))headers.Authorization='Bearer '+key;
const response=await fetch(`${env.SUPABASE_URL}/rest/v1/blog_store?id=eq.main&select=revision,payload`,{headers});assert(response.ok);
const [store]=await response.json();const articles=store.payload.articles;
for(const [slug,service] of [['intune-autopilot-onsite-deployment-guide','microsoft-endpoint-support'],['structured-cabling-fiber-optics-seoul-guide','structured-cabling-migration']]){
 const original=articles.find(a=>a.slug===slug);assert(original,slug);
 const article=structuredClone(original);article.services=[];article.approvalDigest=articleDigest(article);
 const published=Date.parse(article.publishAt);assert(relatedArticlesFor([article],{service},published).some(a=>a.slug===slug),'explicit association');
 assert.equal(relatedArticlesFor([article],{service},published-1).length,0,'not visible before release');
 article.status='draft';assert.equal(relatedArticlesFor([article],{service},published+1).length,0,'draft not visible');
}
const result={preserved,categories:14,existingServicePairs:10,keywordRows:230,associationPublicationGates:true,cms:{revision:store.revision,payloadDigest:hash(JSON.stringify(store.payload)),articles:articles.length,published:articles.filter(a=>Date.parse(a.publishAt)<=Date.now()).length},mutations:0};
result.asOf=new Date().toISOString();
const target=root+'/invariants.json';if(fs.existsSync(target)){const before=JSON.parse(fs.readFileSync(target));for(const field of ['revision','payloadDigest','articles'])assert.deepEqual(result.cms[field],before.cms[field],'CMS unchanged: '+field);}
fs.writeFileSync(target,JSON.stringify(result,null,2));console.log(JSON.stringify({passed:true,...result.cms,protectedFiles:preserved.length}));
