import fs from 'node:fs';
import assert from 'node:assert/strict';
import {topics,sources,imageAlt} from '../content/monthly-blog-topics.mjs';
import {loadTypeScript} from './test-loader.mjs';
const {publishedEngineers}=loadTypeScript('src/lib/engineers.ts');
const {platformServices}=loadTypeScript('src/lib/platform-catalog.ts');
const {articleIssues}=loadTypeScript('src/lib/article-model.ts');
const {pricing}=loadTypeScript('src/lib/pricing.ts');
assert.deepEqual(pricing.engineerHourly,{L1:39,L2:59,L3:79});assert.equal(pricing.travelMaximumPerSiteVisit,79);assert.equal(pricing.packageHoursApproved,false);
const originals='content/monthly-blog/original-eight.json';
if(!fs.existsSync(originals)){const values=JSON.parse(fs.readFileSync('content/articles.json','utf8'));assert.equal(values.length,8);fs.writeFileSync(originals,JSON.stringify(values,null,2)+'\n');}
const old=JSON.parse(fs.readFileSync(originals,'utf8'));
assert.equal(old.length,8);assert.equal(topics.length,30);
function sections(text){return text.split(/^## /m).slice(1).map(block=>{const [heading,...lines]=block.trim().split('\n');return {heading:heading.trim(),paragraphs:lines.join('\n').trim().split(/\n\s*\n/).map(s=>s.replace(/\n/g,' ').trim()).filter(Boolean)};});}
const now=new Date().toISOString();
const articles=topics.map((row,index)=>{
 const [slug,enTitle,koTitle,enKeyword,koKeyword,category,image,serviceIds,engineerService,enRelated,koRelated,enDescription,koDescription,sourceIds]=row;
 const text=fs.readFileSync(`content/monthly-blog/${String(index+1).padStart(2,'0')}.md`,'utf8');
 const parts=text.split(/^# KO\s*$/m);assert.equal(parts.length,2);
 const original=index<8?old.find(a=>a.slug===slug):undefined;if(index<8)assert(original,'Preserve every original slug');
 const translation=(locale,title,description,keyword,related)=>({title,description,seoTitle:title,metaDescription:description,primaryKeyword:keyword,secondaryKeywords:related.split(','),imageAlt:imageAlt[image][locale==='en'?0:1],sections:[...(original?.[locale].sections||[]),...sections(parts[locale==='en'?0:1])]});
 const selected=publishedEngineers.filter(e=>e.services.includes(engineerService)&&e.services.some(id=>platformServices.some(s=>s.id===id&&serviceIds.split(',').includes(s.slug)))).slice(0,2).map(e=>e.id);
 const a={slug,category,author:'Onsite IT Desk Editorial',image:`/images/compact/${image}.webp`,en:translation('en',enTitle,enDescription,enKeyword,enRelated),ko:translation('ko',koTitle,koDescription,koKeyword,koRelated),services:serviceIds.split(','),engineers:selected,sources:sourceIds.split(',').map(id=>sources[id]),status:'draft',publishAt:'',updatedAt:now};
 assert(selected.length,'Use actual approved skills');assert.deepEqual(articleIssues(a),[],`Article shape ${slug}`);return a;
});
assert.equal(new Set(articles.map(a=>a.slug)).size,30);
fs.writeFileSync('30-bilingual-articles.json',JSON.stringify({articles},null,2)+'\n');
fs.writeFileSync('content/articles.json',JSON.stringify(articles,null,2)+'\n');
const csv=(file,rows)=>fs.writeFileSync(file,'\uFEFF'+rows.map(row=>row.map(v=>`"${String(v??'').replaceAll('"','""')}"`).join(',')).join('\r\n')+'\r\n');
const wordCount=t=>(t.description+' '+t.sections.flatMap(s=>[s.heading,...s.paragraphs]).join(' ')).replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').split(/\s+/).filter(Boolean).length;
csv('30-day-blog-content-plan.csv',[
 ['Day','Existing or new','Slug','English title','Korean title','Category','Reader task','Service destination','English words','Korean characters','Draft status','Editorial caveat'],
 ...articles.map((a,i)=>[i+1,i<8?'Improved existing article; slug preserved':'New complete article',a.slug,a.en.title,a.ko.title,a.category,a.en.description,a.services.join('; '),wordCount(a.en),JSON.stringify(a.ko).length,'Draft; not approved or scheduled','Human technical/Korean/source review required; shorter focused pieces intentionally avoid filler'])
]);
csv('blog-keyword-mapping.csv',[
 ['Day','Slug','Primary EN','Primary KO','Secondary EN','Secondary KO','Long-tail EN','Long-tail KO','Related terminology','Intent boundary','Existing service URL','Canonical EN','Canonical KO','EN SEO title','KO SEO title','EN meta','KO meta','Image','Image alt EN','Image alt KO','Engineer IDs','External references'],
 ...articles.map((a,i)=>[i+1,a.slug,a.en.primaryKeyword,a.ko.primaryKeyword,a.en.secondaryKeywords.join('; '),a.ko.secondaryKeywords.join('; '),a.en.title,a.ko.title,topics[i][9],'Preparation/comparison/work-order guidance; service page retains primary transactional intent',a.services.map(s=>`/services/${s}/`).join('; '),`https://onsiteitdesk.com/blog/${a.slug}/`,`https://onsiteitdesk.com/ko/blog/${a.slug}/`,a.en.seoTitle,a.ko.seoTitle,a.en.metaDescription,a.ko.metaDescription,a.image,a.en.imageAlt,a.ko.imageAlt,a.engineers.join('; '),a.sources.map(s=>s.url).join('; ')])
]);
csv('article-publication-schedule.csv',[
 ['Day','Days after approved first-publication date','Daily time','Time zone','Slug','Pair','Actual publication instant','State','Activation'],
 ...articles.map((a,i)=>[i+1,i,'09:00','Asia/Seoul',a.slug,'EN + KO together','','Inactive; draft only','After editorial and production launch approval select a future first-publication date; if launch is after09:00 choose a later approved start'])
]);
fs.mkdirSync('verification/blog-monthly',{recursive:true});
fs.writeFileSync('verification/blog-monthly/content-preparation.json',JSON.stringify({checkedAt:now,englishArticles:30,koreanArticles:30,improved:8,new:22,englishWords:articles.map(a=>({slug:a.slug,words:wordCount(a.en)})),compactUtf8Bytes:Buffer.byteLength(JSON.stringify(articles)),sourcePublicationDate:'Unscheduled empty string; no date is applied until approval and actual start-date selection',approved:0,scheduled:0,public:0},null,2)+'\n');
// A complete import example, not a schema-shaped empty outline.
fs.writeFileSync('verification/editorial-review/import-template.json',JSON.stringify({articles:[{...articles[10],slug:'replace-with-a-new-unique-slug'}]},null,2)+'\n');
fs.writeFileSync('blog-import-example.json',JSON.stringify({articles:[{...articles[10],slug:'replace-with-a-new-unique-slug'}]},null,2)+'\n');
fs.writeFileSync('verification/editorial-review/allowed-references.json',JSON.stringify({images:Object.keys(imageAlt).map(n=>`/images/compact/${n}.webp`),services:[...new Map(platformServices.map(s=>[s.slug,{slug:s.slug,title:s.title.en}])).values(),{slug:'onsite-it-field-engineering',title:'Onsite IT Field Engineering'}],engineers:publishedEngineers.map(e=>({id:e.id,name:e.displayName,services:e.services})),categories:[...new Set(articles.map(a=>a.category))]},null,2)+'\n');
console.log(JSON.stringify({completeEnglish:30,completeKorean:30,improved:8,new:22,bytes:Buffer.byteLength(JSON.stringify(articles)),englishWordRange:[Math.min(...articles.map(a=>wordCount(a.en))),Math.max(...articles.map(a=>wordCount(a.en)))]}));
