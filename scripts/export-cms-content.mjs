import fs from 'node:fs';
import { loadTypeScript } from './test-loader.mjs';
const { approvedArticle, articleIssues } = loadTypeScript('src/lib/article-model.ts');
const articles=JSON.parse(fs.readFileSync('content/articles.json','utf8'));
for(const a of articles) if(articleIssues(a).length)throw new Error(`Invalid article: ${a.slug}`);
// An import file is a local artifact. It is never uploaded by this script.
const docs=articles.map(a=>({...a,_id:`${approvedArticle(a)?'':'drafts.'}article-${a.slug}`,_type:'article'}));
fs.mkdirSync('verification/cms',{recursive:true});
fs.writeFileSync('verification/cms/articles.ndjson',docs.map(d=>JSON.stringify(d)).join('\n')+'\n');
const locale=process.env.CONTENTFUL_DEFAULT_LOCALE||'en-US';
const contentType={sys:{id:'article',type:'ContentType'},name:'Bilingual article',displayField:'internalTitle',fields:[{id:'internalTitle',name:'Internal title',type:'Symbol',required:true,localized:false},{id:'slug',name:'URL slug',type:'Symbol',required:true,localized:false},{id:'status',name:'Website approval status',type:'Symbol',required:true,localized:false,validations:[{in:['draft','approved']}]},{id:'payload',name:'Bilingual editorial content',type:'Object',required:true,localized:false}]};
const entries=articles.map(a=>({sys:{id:`article-${a.slug}`,contentType:{sys:{type:'Link',linkType:'ContentType',id:'article'}}},fields:{internalTitle:{[locale]:a.en.title},slug:{[locale]:a.slug},status:{[locale]:approvedArticle(a)?'approved':'draft'},payload:{[locale]:a}}}));
fs.writeFileSync('verification/cms/contentful-import.json',JSON.stringify({contentTypes:[contentType],entries},null,2));
console.log(`Prepared ${docs.length} private-dataset documents locally; no API calls or publication.`);
