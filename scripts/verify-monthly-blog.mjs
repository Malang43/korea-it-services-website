import fs from 'node:fs';
import assert from 'node:assert/strict';
import {loadTypeScript} from './test-loader.mjs';
const {articles}=JSON.parse(fs.readFileSync('30-bilingual-articles.json','utf8'));
const {articleIssues,articleDigest,publicArticles}=loadTypeScript('src/lib/article-model.ts');
const {saveDraft,approveQueue}=loadTypeScript('src/lib/editorial-workflow.ts');
const {sitemapEntries}=loadTypeScript('src/lib/sitemap-entries.ts');
const {pages}=loadTypeScript('src/lib/routes.ts');
const {publishedEngineers}=loadTypeScript('src/lib/engineers.ts');
const {pricing}=loadTypeScript('src/lib/pricing.ts');
const routes=new Set(pages.map(p=>p.slug));
const findings=[];const titles={en:new Set(),ko:new Set()},keywords={en:new Set(),ko:new Set()};
assert.equal(articles.length,30);assert.equal(new Set(articles.map(a=>a.slug)).size,30);
const bad=/in today's fast-paced digital landscape|ever-evolving world of technology|seamless integration|unlock the potential|revolutionize your business|game-changing solutions|cutting-edge solutions|in conclusion|it is important to note/i;
let internalLinks=0;
for(const a of articles){
 assert.deepEqual(articleIssues(a),[],a.slug);assert.equal(a.status,'draft');assert.equal(a.publishAt,'');assert(!a.approvalDigest&&!a.approvedAt&&!a.approvedBy&&!a.publicationState);
 assert.equal(a.author,'Onsite IT Desk Editorial');assert(fs.existsSync('public'+a.image));assert(a.sources.length);
 assert(a.engineers.length&&a.engineers.every(id=>publishedEngineers.some(e=>e.id===id)));assert(a.services.every(s=>routes.has('services/'+s)));
 for(const locale of ['en','ko']){
  const t=a[locale],body=t.sections.flatMap(s=>s.paragraphs).join(' ');
  assert(!titles[locale].has(t.title),'Unique bilingual H1');titles[locale].add(t.title);
  assert(!keywords[locale].has(t.primaryKeyword),'Unique primary intent');keywords[locale].add(t.primaryKeyword);
  assert(t.seoTitle&&t.metaDescription&&t.primaryKeyword&&t.imageAlt);assert(t.secondaryKeywords.length>0);
  assert(t.seoTitle.length<=100&&t.metaDescription.length<=200,'Concise metadata');assert(!bad.test(body),'Banned marketing phrase');assert(!/\?{3,}|\ufffd/.test(body),'Encoding integrity');
  assert.equal(new Set(t.sections.map(s=>s.heading)).size,t.sections.length,'No repeated heading within article');
  if(locale==='ko')assert(/[\uac00-\ud7a3]/.test(t.title)&&t.sections.every(s=>/[\uac00-\ud7a3]/.test(s.heading)&&s.paragraphs.every(p=>/[\uac00-\ud7a3]/.test(p))),'Korean technical substance in every paragraph');
  for(const match of body.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)){
   const href=match[2];assert(/^\/(?!\/)[a-z0-9/-]*\/$/.test(href));const slug=href.replace(/^\/ko(?=\/)/,'').replace(/^\//,'').replace(/\/$/,'');assert(routes.has(slug),'Existing contextual destination '+href);assert(locale==='ko'?href.startsWith('/ko/'):!href.startsWith('/ko/'),'Localized internal link');internalLinks++;
  }
 }
 const wordCount=(a.en.description+' '+a.en.sections.flatMap(s=>[s.heading,...s.paragraphs]).join(' ')).replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').split(/\s+/).length;
 assert(wordCount>=550,'Complete focused English article, not an outline');findings.push({slug:a.slug,englishWords:wordCount,koreanParagraphs:a.ko.sections.reduce((n,s)=>n+s.paragraphs.length,0),sectionsEN:a.en.sections.length,sectionsKO:a.ko.sections.length,bytes:Buffer.byteLength(JSON.stringify(a))});
}
assert.equal(publicArticles(articles).length,0);assert.equal(sitemapEntries(false,true,articles).length,0);assert.equal(sitemapEntries(true,true,articles).length,102);
const now=Date.parse('2098-12-31T00:00:00Z'),store={revision:0,payload:{articles,schedule:{timeZone:'Asia/Seoul',publicationTime:'09:00'}}};
for(const count of [1,7,30]){
 const queue=approveQueue(store,articles.slice(0,count).map(a=>a.slug),'2099-01-01','Synthetic unit test reviewer',store.payload.schedule,now);
 const approved=queue.articles.filter(a=>a.status==='approved');assert.equal(approved.length,count);assert.equal(new Set(approved.map(a=>a.publishAt)).size,count);assert.equal(publicArticles(queue.articles,now).length,0);
 for(let i=0;i<count;i++){const due=Date.parse('2099-01-01T00:00:00Z')+i*86400000;assert.equal(Date.parse(approved[i].publishAt),due);assert.equal(publicArticles([approved[i]],due-1).length,0);assert.equal(publicArticles([approved[i]],due).length,1);}
 if(count===30){assert.equal(sitemapEntries(true,true,queue.articles.map(a=>({...a,publishAt:'2000-01-01T00:00:00Z',approvalDigest:undefined}))).length,102,'Mutated dates invalidate approvals');const past=queue.articles.map(a=>{const b={...a,publishAt:'2000-01-01T00:00:00Z'};b.approvalDigest=articleDigest(b);return b;});assert.equal(sitemapEntries(true,true,past).length,164);const withdrawn=saveDraft({revision:1,payload:{...queue,articles:past}},past[0],past[0].slug);assert.equal(publicArticles(withdrawn.articles).length,29);}
}
const approvalOnly={...articles[0],status:'approved',publicationState:'approved',approvedBy:'Synthetic test',approvedAt:new Date().toISOString()};approvalOnly.approvalDigest=articleDigest(approvalOnly);assert.deepEqual(articleIssues(approvalOnly),[]);assert.equal(publicArticles([approvalOnly],Date.parse('2199-01-01')).length,0);
assert.deepEqual(pricing.engineerHourly,{L1:39,L2:59,L3:79});assert.equal(pricing.travelMaximumPerSiteVisit,79);assert.equal(pricing.packageHoursApproved,false);
assert.equal(Buffer.byteLength(JSON.stringify({articles}))<1_900_000,true);
const result={checkedAt:new Date().toISOString(),status:'passed',english:30,korean:30,privateDrafts:30,approved:0,scheduled:0,public:0,contextualLinks:internalLinks,sourceCount:new Set(articles.flatMap(a=>a.sources.map(s=>s.url))).size,sitemap:{local:0,eligibleWithDrafts:102,eligibleWhenAllApprovedAndDue:164},schedule:'Synthetic in-memory 1/7/30 queues; all distinct09:00 Seoul instants; exact before/due boundary and withdrawal passed; no database approval',findings};
fs.writeFileSync('verification/blog-monthly/content-validation.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({status:result.status,english:30,korean:30,drafts:30,contextualLinks:internalLinks,eligibleSitemapAfterApproval:164,importBytes:Buffer.byteLength(JSON.stringify({articles}))}));
