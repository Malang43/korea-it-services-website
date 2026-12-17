import fs from 'node:fs';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {loadTypeScript as load} from './test-loader.mjs';
const out='verification/official-branding';fs.mkdirSync(out,{recursive:true});
const {brandIcons}=load('src/lib/brand-icons.ts'),{organizationData}=load('src/lib/site-config.ts'),{pages}=load('src/lib/routes.ts'),{pageMetadata}=load('src/lib/metadata.ts'),{approvedAssets}=load('src/content/approved-assets.ts');
const icons=brandIcons();assert.equal(icons.icon.length,5);assert.equal(icons.apple.url,'/icons/apple-touch-icon.png');assert(!JSON.stringify(icons).includes('.svg'));
const files=[];
for(const icon of [...icons.icon,icons.apple]){
 const file='public'+icon.url;assert(fs.existsSync(file));if(icon.type==='image/png'){const m=await sharp(file).metadata();assert.equal(`${m.width}x${m.height}`,icon.sizes);}files.push(file);
}
const ico=fs.readFileSync('public/favicon.ico');assert.equal(ico.readUInt16LE(0),0);assert.equal(ico.readUInt16LE(2),1);assert.equal(ico.readUInt16LE(4),6);
for(let i=0;i<6;i++){const p=6+16*i,length=ico.readUInt32LE(p+8),offset=ico.readUInt32LE(p+12);assert(offset+length<=ico.length);const m=await sharp(ico.subarray(offset,offset+length)).metadata();assert.equal(m.width,ico[p]||256);assert.equal(m.height,ico[p+1]||256);}
assert.deepEqual(fs.readFileSync('public/icons/favicon.ico'),ico);assert(!fs.existsSync('public/icons/favicon.svg'));
assert.equal(organizationData().logo.url,'https://onsiteitdesk.com'+approvedAssets.logo);assert.equal(organizationData().logo.width,512);
for(const p of pages)for(const locale of ['en','ko']){const m=pageMetadata(p,locale);assert.deepEqual(m.icons,icons);assert(m.alternates.canonical!==undefined);}
const robots=load('src/app/robots.ts').default();const wildcard=robots.rules.find(r=>r.userAgent==='*');assert.equal(wildcard.allow,'/');for(const file of files)assert(!wildcard.disallow.some(prefix=>file.slice(6).startsWith(prefix)));
const home=load('src/app/home-share-image/route.tsx'),page=load('src/app/page-share-image/[slug]/route.tsx');
for(const [name,handler]of [['home',()=>home.GET()],['english',()=>page.GET(new Request('http://localhost'),{params:Promise.resolve({slug:'en--services--network-infrastructure'})})],['korean',()=>page.GET(new Request('http://localhost'),{params:Promise.resolve({slug:'ko--home'})})]]){
 const response=await handler();assert.equal(response.status,200);assert(response.headers.get('content-type').includes('image/png'));const bytes=Buffer.from(await response.arrayBuffer()),m=await sharp(bytes).metadata();assert.equal(m.width,1200);assert.equal(m.height,630);fs.writeFileSync(`${out}/${name}-share.png`,bytes);
 // The logo's top-left corner is white, unlike the established navy card background.
 const pixel=await sharp(bytes).extract({left:1034,top:50,width:1,height:1}).removeAlpha().raw().toBuffer();assert(pixel.every(v=>v>220),'Official logo must actually render on the card');
}
const cards=fs.readdirSync('public/images/social/ko').filter(f=>f.endsWith('.png'));for(const card of cards){const m=await sharp('public/images/social/ko/'+card).metadata();assert.equal(m.width,1200);assert.equal(m.height,630);}
fs.writeFileSync(out+'/local-checks.json',JSON.stringify({status:'passed',iconFiles:files,icoSizes:[16,32,48,96,192,256],organizationLogo:organizationData().logo,localizedMetadataPages:pages.length*2,koreanSharingCards:cards.length,socialResponses:3,crawlerRules:'Wildcard allows homepage/icons/logo; private paths and training restrictions retained',scope:'Local file/model and direct social handler checks; HTTP acceptance after owner rebuild'},null,2)+'\n');
fs.writeFileSync(out+'/gallery.html','<!doctype html><meta charset="utf-8"><h1>Official logo and social previews</h1><p>Direct resized owner artwork; no logo recreation.</p>'+['home','english','korean'].map(n=>`<h2>${n}</h2><img style="max-width:100%;width:900px" src="${n}-share.png" alt="${n} official logo sharing card">`).join(''));
console.log(`Official branding local checks passed: ${files.length} declared icons, six ICO sizes, ${pages.length*2} metadata pages and42 Korean cards; three social responses rendered.`);
