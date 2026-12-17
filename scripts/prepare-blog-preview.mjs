import fs from 'node:fs';
import {loadTypeScript} from './test-loader.mjs';
const {articleDigest}=loadTypeScript('src/lib/article-model.ts');
const articles=JSON.parse(fs.readFileSync('content/articles.json','utf8'));
const fixture=articles.map(a=>{const copy={...a,status:'approved',publishAt:'2026-12-15T00:00:00Z',approvedAt:'2026-12-15T00:00:00Z',approvedBy:'SYNTHETIC LOCAL PREVIEW ONLY'};return {...copy,approvalDigest:articleDigest(copy)};});
fs.mkdirSync('verification',{recursive:true});
fs.writeFileSync('verification/blog-preview-fixture.json',JSON.stringify(fixture,null,2));
console.log('Prepared synthetic local preview copies. content/articles.json remains draft; no CMS or production changes.');
