import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import ts from 'typescript';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import assert from 'node:assert/strict';
// SSR-only harness: Next's server-only marker/CSS imports are test stubs, never
// application code. It starts no HTTP server and performs no CMS requests.
const require=createRequire(import.meta.url),cache=new Map();
function load(filename){
 let file=path.resolve(filename);
 if(!fs.existsSync(file))file=[file+'.ts',file+'.tsx'].find(f=>fs.existsSync(f))||file;
 if(file.endsWith('.css'))return {};
 if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));
 if(cache.has(file))return cache.get(file);
 const mod={exports:{}};cache.set(file,mod.exports);
 const output=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;
 const localRequire=id=>{
  if(id==='server-only')return {};
  if(id==='next/image')return {__esModule:true,default:({src,alt,width,height,style,className,loading})=>React.createElement('img',{src:pathToFileURL(path.resolve('public',src.slice(1))).href,alt,width,height,style,className,loading})};
  return id.startsWith('@/')?load('src/'+id.slice(2)):id.startsWith('.')?load(path.resolve(path.dirname(file),id)):require(id);
 };
 new Function('exports','require','module',output)(mod.exports,localRequire,mod);
 return mod.exports;
}
const {BlogArticle,BlogIndex,blogMetadata}=load('src/components/koreatech/blog-pages.tsx');
const articles=JSON.parse(fs.readFileSync('content/articles.json','utf8'));
const cssFiles=fs.readdirSync('.next/static/chunks').filter(f=>f.endsWith('.css'));
const css=cssFiles.map(file=>fs.readFileSync('.next/static/chunks/'+file,'utf8')).join('\n').replace(/url\((['"]?)(\/fonts\/[^)'"\s]+)\1\)/g,(_,q,p)=>'url("'+pathToFileURL(path.resolve('public',p.slice(1))).href+'")');
const out=process.argv.includes('--monthly')?'verification/30-day-blog-preview':'verification/offline-blog-previews';fs.mkdirSync(out,{recursive:true});
const links=[];
for(const locale of ['en','ko']){
 const render=(name,element)=>{
  const html=renderToStaticMarkup(element);
  const offlineHtml=html.replace(/href="\/(ko\/)?blog\/([a-z0-9-]+)\/"/g,(_,ko,slug)=>'href="'+slug+'-'+(ko?'ko':'en')+'.html"');
  const file=`${name}-${locale}.html`;
  const title=name==='index'?(locale==='ko'?'IT 기술 자료':'IT Resources'):articles.find(a=>a.slug===name)[locale].title;
  const escapedTitle=title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const article=articles.find(a=>a.slug===name),t=article?.[locale];
  const review=t?`<aside style="padding:1rem;background:#eef5fc;color:#14283f"><h2>Editorial review fields · ${locale}</h2><dl>${Object.entries({'SEO title':t.seoTitle||t.title,'Meta description':t.metaDescription||t.description,'Primary keyword':t.primaryKeyword||'','Related keywords':(t.secondaryKeywords||[]).join(', '),'Author':article.author,'Category':article.category,'Featured image':article.image,'Proposed time (not approved)':article.publishAt}).map(([k,v])=>`<dt><strong>${escape(k)}</strong></dt><dd style="overflow-wrap:anywhere">${escape(v)}</dd>`).join('')}</dl></aside>`:'';
  fs.writeFileSync(`${out}/${file}`,`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${escapedTitle}</title>${t?`<meta name="description" content="${escape(t.metaDescription||t.description)}">`:''}<style>${css}</style></head><body><aside style="padding:1rem;background:#fff2cc;color:#14283f">PRIVATE OFFLINE REVIEW — unapproved article drafts. Dates show proposed scheduling; links are illustrative until release.</aside>${offlineHtml}${review}</body></html>`);
  links.push({file,name,locale});return html;
 };
 render('index',React.createElement(BlogIndex,{locale,articles}));
 for(const article of articles){
  const meta=blogMetadata(locale,article);assert.equal(meta.alternates.canonical,(locale==='ko'?'/ko':'')+'/blog/'+article.slug+'/');assert.equal(meta.alternates.languages.en,'/blog/'+article.slug+'/');assert.equal(meta.alternates.languages.ko,'/ko/blog/'+article.slug+'/');assert(meta.openGraph.images[0].url.includes('/'+locale+'/'+article.slug+'/'));assert.equal(meta.robots.index,false);
  const html=render(article.slug,React.createElement(BlogArticle,{locale,article}));
  assert.equal([...html.matchAll(/<h1\b/g)].length,1);
  assert(html.includes('"@type":"BlogPosting"'));
  assert(html.includes('"@type":"BreadcrumbList"'));
  assert(html.includes(article[locale].imageAlt),'Descriptive localized image alternative text');
  assert(!html.includes('"datePublished":""'),'Unscheduled drafts must not fabricate a publication date');
  for(const match of article[locale].sections.flatMap(s=>s.paragraphs).join(' ').matchAll(/\[([^\]]+)\]\((\/(?!\/)[a-z0-9/-]*\/)\)/g))assert(html.includes(`href="${match[2]}"`),'Contextual links render as actual anchors');
  assert(html.includes(`/ko/blog/${article.slug}/`)||locale==='ko');
 }
}
const injection=structuredClone(articles[0]);injection.en.sections[0].paragraphs[0]='<script>alert("draft")</script>';
injection.en.title='A title with <angle> characters';
const escaped=renderToStaticMarkup(React.createElement(BlogArticle,{locale:'en',article:injection}));
assert(!escaped.includes('<script>alert('));assert(escaped.includes('&lt;script&gt;'));
const schema=JSON.parse(escaped.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
assert.equal(schema['@graph'].find(n=>n['@type']==='BlogPosting').headline,injection.en.title);
const {articleDigest}=load('src/lib/article-model.ts');
const {ArticleParagraph}=load('src/components/editorial/article-paragraph.tsx');
for(const locale of ['en','ko']){const url=(locale==='ko'?'/ko':'')+'/blog/'+articles[1].slug+'/',text='See [booking guide]('+url+').';const hidden=renderToStaticMarkup(React.createElement(ArticleParagraph,{text,availableArticleSlugs:[]}));assert(!hidden.includes('href='));assert(hidden.includes('booking guide'));const active=renderToStaticMarkup(React.createElement(ArticleParagraph,{text,availableArticleSlugs:[articles[1].slug]}));assert(active.includes('href="'+url+'"'));}
const relatedDue={...structuredClone(articles[1]),status:'approved',publicationState:'scheduled',publishAt:'2000-01-01T00:00:00Z',approvedAt:'1999-12-31T00:00:00Z',approvedBy:'Synthetic rendering test'};relatedDue.approvalDigest=articleDigest(relatedDue);
const relatedFuture={...structuredClone(articles[2]),status:'approved',publicationState:'scheduled',publishAt:'2099-01-01T00:00:00Z',approvedAt:'2026-12-15T00:00:00Z',approvedBy:'Synthetic rendering test'};relatedFuture.approvalDigest=articleDigest(relatedFuture);
const relatedHtml=renderToStaticMarkup(React.createElement(BlogArticle,{locale:'en',article:articles[0],related:[articles[3],relatedFuture,relatedDue]}));
assert(relatedHtml.includes(`href="/blog/${relatedDue.slug}/"`));assert(!relatedHtml.includes(`href="/blog/${relatedFuture.slug}/"`));assert(!relatedHtml.includes(`href="/blog/${articles[3].slug}/"`));
const procurement=renderToStaticMarkup(React.createElement(BlogIndex,{locale:'en',articles,query:articles[0].en.title}));
assert.equal([...procurement.matchAll(/<article\b/g)].length,1);
fs.writeFileSync(`${out}/gallery.html`,`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Private bilingual editorial review</title><style>body{font:17px/1.7 system-ui,sans-serif;color:#142438;background:#f4f6f8;margin:0}main{max-width:1000px;margin:auto;padding:32px 20px}a{color:#0056b8}li{padding:16px;background:white;border-bottom:1px solid #dce2e8}li a{display:inline-block;margin-right:22px}h1{line-height:1.2}small{color:#475569}</style><main><h1>Private bilingual editorial review</h1><p>30 revised articles · 60 language versions. Unapproved and unscheduled. Launch date pending. These static files are local review copies; use the authenticated local website to test interactive controls.</p><p><a href="index-en.html">English resource center</a> · <a href="index-ko.html" lang="ko">한국어 자료실</a> · <a href="http://127.0.0.1:3103/admin/blog/review/">Authenticated live local review</a></p><ol>${articles.map(a=>`<li><strong>${a.en.title}</strong><br><a href="${a.slug}-en.html">English preview</a><a href="${a.slug}-ko.html" lang="ko">한국어 미리보기</a><br><small>${a.category} · private draft</small></li>`).join('')}</ol></main></html>`);
console.log(`PASS offline SSR of ${articles.length*2} bilingual article pages and 2 hubs, Article/Breadcrumb JSON, text escaping and search filtering. No HTTP server or external publication. Gallery: ${out}/gallery.html`);
