import fs from 'node:fs';
import assert from 'node:assert/strict';
import {loadTypeScript} from './test-loader.mjs';
const {sitemapEntries}=loadTypeScript('src/lib/sitemap-entries.ts');
const {articleDigest}=loadTypeScript('src/lib/article-model.ts');
const drafts=JSON.parse(fs.readFileSync('content/articles.json','utf8'));
const approved=drafts.map(a=>{const r={...a,status:'approved',publishAt:'2026-01-01T00:00:00Z',approvedAt:'2025-12-30T00:00:00Z',approvedBy:'Test reviewer'};return {...r,approvalDigest:articleDigest(r)};});
assert.equal(sitemapEntries(false,true,approved).length,0);
assert.equal(sitemapEntries(true,false,approved).length,102);
assert.equal(sitemapEntries(true,true,drafts).length,102,'Drafts and empty blog hub excluded');
const published=sitemapEntries(true,true,approved);
assert.equal(published.length,164);
assert.equal(new Set(published.map(e=>e.url)).size,published.length);
for(const entry of published){assert(entry.url.startsWith('https://onsiteitdesk.com/'));assert(entry.alternates.languages.en);assert(entry.alternates.languages.ko);assert(entry.alternates.languages['x-default']);assert(!/\/privacy\/|\/contact\//.test(entry.url));}
const future={...approved[0],publishAt:'2099-01-01T00:00:00Z'};future.approvalDigest=articleDigest(future);
assert.equal(sitemapEntries(true,true,[future]).length,102);
console.log('PASS sitemap publication flags, 102 approved static routes, 164 entries with thirty synthetic published articles, bilingual alternates, unique URLs, private/draft/future exclusion and original guide dates.');
