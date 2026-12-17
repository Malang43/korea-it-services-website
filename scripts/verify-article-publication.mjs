import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadTypeScript } from './test-loader.mjs';
const { articleIssues, articleDigest, publicArticles } = loadTypeScript('src/lib/article-model.ts');
const articles=JSON.parse(fs.readFileSync('content/articles.json','utf8'));
const clone=a=>structuredClone(a);
assert.equal(articles.length,30);
assert.equal(publicArticles(articles).length,0,'All initial drafts stay private');
for(const article of articles) assert.deepEqual(articleIssues(article),[]);
for(const article of articles){assert(!JSON.stringify(article.ko).includes('??'),'No Windows code-page replacement runs in Korean copy');assert(/[가-힣]/.test(article.ko.primaryKeyword),'Korean keyword remains Korean');for(const section of article.ko.sections)assert(/[가-힣]/.test(section.heading),'Korean section heading');}
const article={...clone(articles[0]),status:'approved',approvedAt:'2026-12-15T00:00:00Z',approvedBy:'Test reviewer',publishAt:'2026-12-16T09:00:00+09:00'};
article.approvalDigest=articleDigest(article);
const reordered=clone(article);reordered.en=Object.fromEntries(Object.entries(reordered.en).reverse());assert.equal(articleDigest(reordered),article.approvalDigest,'CMS JSON object key ordering does not invalidate unchanged content');
const boundary=Date.parse(article.publishAt);
assert.equal(publicArticles([article],boundary-1).length,0);
assert.equal(publicArticles([article],boundary).length,1);
assert.equal(publicArticles([article],boundary+1).length,1);
for(const field of ['approvedBy','approvedAt','approvalDigest']) {const a=clone(article);delete a[field];assert.equal(publicArticles([a],boundary).length,0);}
for(const mutate of [a=>a.en.title+=' changed',a=>a.ko.sections[0].paragraphs[0]+=' changed',a=>a.publishAt='2026-12-16T08:00:00+09:00',a=>a.services.push('different-service'),a=>a.author='Different author']) {
 const a=clone(article);mutate(a);assert.equal(publicArticles([a],boundary).length,0,'Edits require renewed approval');
}
const missing=clone(article);delete missing.ko;assert.equal(publicArticles([missing],boundary).length,0);
const invalid=clone(article);invalid.sources=[{title:'Unsafe',url:'javascript:alert(1)'}];assert(articleIssues(invalid).length);
assert.throws(()=>publicArticles([article,article],boundary),/Duplicate/);
const routes=loadTypeScript('src/lib/routes.ts').pages;
const engineers=loadTypeScript('src/lib/engineers.ts').publishedEngineers;
const platformServices=loadTypeScript('src/lib/platform-catalog.ts').platformServices;
for(const a of articles) {
 assert(a.sources.length>0,'Every review article has genuine source references');
 for(const service of a.services) assert(routes.some(p=>p.slug===`services/${service}`),`${a.slug}: missing service ${service}`);
 for(const id of a.engineers) assert(engineers.some(e=>e.id===id&&e.services.some(s=>platformServices.some(p=>p.id===s&&a.services.includes(p.slug)))),`Missing approved service match for engineer ${id}`);
}
console.log('PASS bilingual draft privacy, approval identity/digest, edit invalidation, exact schedule boundary, unsafe URL rejection, duplicate protection and internal references.');
