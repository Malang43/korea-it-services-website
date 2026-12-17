import fs from 'node:fs';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {loadTypeScript as load} from './test-loader.mjs';
const {BrandMark}=load('src/components/koreatech/brand-mark.tsx'),{approvedAssets}=load('src/content/approved-assets.ts');
const markup=renderToStaticMarkup(React.createElement(BrandMark));assert(markup.includes(`href="${approvedAssets.logo}"`));assert(markup.includes('width="42"'));assert(markup.includes('height="42"'));assert(!markup.includes('<path'));
let emails=0;
for(const file of fs.readdirSync('verification/email-previews').filter(f=>f.endsWith('.html'))){const html=fs.readFileSync('verification/email-previews/'+file,'utf8');assert(html.includes('https://onsiteitdesk.com'+approvedAssets.logo));assert(!html.includes('onsite-email-logo.png'));assert(html.includes('width="64" height="64"'));emails++;}
assert(emails>0);
const retired=/onsite-desk\.svg|onsite-dark\.svg|onsite-light\.svg|koreatech-(light|dark|compact)\.svg|onsite-email-logo\.png|favicon\.svg/;
let sourceFiles=0;
function scan(dir){for(const file of fs.readdirSync(dir,{withFileTypes:true})){const p=dir+'/'+file.name;if(file.isDirectory())scan(p);else if(/\.(ts|tsx)$/.test(file.name)){sourceFiles++;assert(!retired.test(fs.readFileSync(p,'utf8')),`Active retired logo reference: ${p}`);}}}scan('src');
fs.writeFileSync('verification/official-branding/brand-reference-audit.json',JSON.stringify({status:'passed',sharedMark:'Original42px SVG box retained, paths replaced with official image',emailPreviews:emails,scannedSourceFiles:sourceFiles,activeRetiredLogoPaths:0,oldPublicArtwork:'Retained only as unreferenced legacy files; historical licenses/reports remain intact',runtimeHeaderFooter:'Separate browser evidence in runtime.json and layout-email.json'},null,2)+'\n');
console.log(`Official mark/reference checks passed: ${sourceFiles} source files; ${emails} mocked email previews; no active retired-logo paths.`);
