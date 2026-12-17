import fs from 'node:fs';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const source='Minimal laptop and location pin monogram.png',out='verification/official-branding';
fs.mkdirSync(out,{recursive:true});fs.mkdirSync('public/icons',{recursive:true});
const input=fs.readFileSync(source),metadata=await sharp(input).metadata();
if(metadata.width!==metadata.height)throw new Error('Approved logo must be square; do not crop official artwork');
const files=[];
async function png(size,file){await sharp(input).rotate().resize(size,size,{fit:'contain',background:'#ffffff'}).flatten({background:'#ffffff'}).png({compressionLevel:9,palette:true,quality:100}).toFile(file);files.push({file,width:size,height:size,bytes:fs.statSync(file).size});}
for(const size of [48,96,192,512])await png(size,`public/icons/favicon-${size}.png`);
await png(180,'public/icons/apple-touch-icon.png');await png(512,'public/images/brand/onsiteitdesk-logo.png');
// Multi-resolution ICO directory with PNG payloads; no traced or invented artwork.
const sizes=[16,32,48,96,192,256],payloads=await Promise.all(sizes.map(size=>sharp(input).resize(size,size).flatten({background:'#ffffff'}).png({compressionLevel:9,palette:true}).toBuffer()));
const header=Buffer.alloc(6+16*sizes.length);header.writeUInt16LE(1,2);header.writeUInt16LE(sizes.length,4);let offset=header.length;
for(let i=0;i<sizes.length;i++){const entry=6+i*16;header[entry]=sizes[i]===256?0:sizes[i];header[entry+1]=header[entry];header.writeUInt16LE(1,entry+4);header.writeUInt16LE(32,entry+6);header.writeUInt32LE(payloads[i].length,entry+8);header.writeUInt32LE(offset,entry+12);offset+=payloads[i].length;}
const ico=Buffer.concat([header,...payloads]);for(const file of ['public/favicon.ico','public/icons/favicon.ico']){fs.writeFileSync(file,ico);files.push({file,sizes,bytes:ico.length});}
// Retain established Korean typography and URLs; stamp only an unused top corner.
const stamp=await sharp(input).resize(112,112).flatten({background:'#ffffff'}).png().toBuffer();let koreanCards=0;
for(const file of fs.readdirSync('public/images/social/ko').filter(f=>f.endsWith('.png'))){const path='public/images/social/ko/'+file,base=fs.readFileSync(path),m=await sharp(base).metadata();if(m.width!==1200||m.height!==630)throw new Error('Unexpected social card dimensions');const updated=await sharp(base).composite([{input:stamp,left:1032,top:48}]).png({compressionLevel:9}).toBuffer();fs.writeFileSync(path,updated);koreanCards++;}
fs.writeFileSync(out+'/asset-generation.json',JSON.stringify({source,sourceSha256:createHash('sha256').update(input).digest('hex'),sourceDimensions:[metadata.width,metadata.height],operation:'Direct resize/encoding and logo composition only; no AI recreation',files,koreanCards},null,2)+'\n');
console.log(`Official branding generated: ${files.length} icon/logo files; ${koreanCards} Korean cards branded.`);
