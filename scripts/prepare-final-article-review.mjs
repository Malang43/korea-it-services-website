import fs from 'node:fs';
import {loadTypeScript} from './test-loader.mjs';
const {publishedEngineers}=loadTypeScript('src/lib/engineers.ts');
const {platformServices}=loadTypeScript('src/lib/platform-catalog.ts');
const file='content/articles.json',articles=JSON.parse(fs.readFileSync(file,'utf8'));
if(articles.some(a=>a.status!=='draft'||a.approvalDigest))throw new Error('Do not alter approved content during preparation');
const pricing={title:'Onsite IT Desk: first-party pricing and proposed package terms',url:'https://onsiteitdesk.com/pricing/'};
const profiles={title:'Onsite IT Desk: published engineer information and availability requests',url:'https://onsiteitdesk.com/#engineers'};
const firstParty=[
 [pricing,profiles], [pricing],
 [{title:'Onsite IT Desk: smart hands service scope (first-party)',url:'https://onsiteitdesk.com/services/remote-smart-hands/'}],
 [{title:'Onsite IT Desk: partnership application and manual review (first-party)',url:'https://onsiteitdesk.com/become-a-partner/'}],
 [pricing,profiles], [profiles], [],
 [{title:'Cisco SFP and SFP+ transceiver module installation notes',url:'https://www.cisco.com/c/en/us/td/docs/interfaces_modules/transceiver_modules/installation/note/78_15160.pdf'}]
];
articles.forEach((a,i)=>{
 if(a.slug==='how-to-book-it-engineer-south-korea'&&!a.services.includes('network-infrastructure'))a.services.push('network-infrastructure');
 const sources=[...a.sources,...firstParty[i]];a.sources=[...new Map(sources.map(s=>[s.url,s])).values()];
 if(!a.engineers.length){const match=publishedEngineers.find(e=>e.services.some(id=>platformServices.some(s=>s.id===id&&a.services.includes(s.slug))));if(match)a.engineers=[match.id];}
 if(!a.sources.length||!a.engineers.length)throw new Error(`Missing genuine source or approved relevant engineer: ${a.slug}`);
});
fs.writeFileSync(file,JSON.stringify(articles,null,2)+'\n');
// Import is draft-only in the UI regardless of file status; this convenience copy contains no approvals.
fs.mkdirSync('verification/editorial-review',{recursive:true});
fs.writeFileSync('verification/editorial-review/eight-bilingual-drafts.json',JSON.stringify({articles},null,2)+'\n');
fs.writeFileSync('verification/editorial-review/import-template.json',JSON.stringify({articles:[{...articles[0],slug:'replace-with-unique-article-slug'}]},null,2)+'\n');
fs.writeFileSync('verification/editorial-review/allowed-references.json',JSON.stringify({images:[...new Set(articles.map(a=>a.image))],services:[...new Map(platformServices.map(s=>[s.slug,{slug:s.slug,title:s.title.en}])).values()],engineers:publishedEngineers.map(e=>({id:e.id,name:e.displayName,services:e.services})),categories:[...new Set(articles.map(a=>a.category))]},null,2)+'\n');
const rows=[['Slug','Language','Title','SEO title','Meta description','Primary keyword','Related keywords','Author','Category','Image','Genuine source URLs','Engineer IDs','Service slugs','Local preview','Status']];
for(const a of articles)for(const locale of ['en','ko']){const t=a[locale];rows.push([a.slug,locale,t.title,t.seoTitle,t.metaDescription,t.primaryKeyword,t.secondaryKeywords.join('; '),a.author,a.category,a.image,a.sources.map(s=>s.url).join('; '),a.engineers.join('; '),a.services.join('; '),`verification/offline-blog-previews/${a.slug}-${locale}.html`,'Private draft; technical and Korean review pending']);}
fs.writeFileSync('article-editorial-review.csv','\uFEFF'+rows.map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(',')).join('\n')+'\n');
console.log('Prepared eight unapproved bilingual drafts with genuine first-party/manufacturer references and matching approved engineer links; private import files written. No publication.');
