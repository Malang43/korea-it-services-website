import fs from 'node:fs';import sharp from 'sharp';import {createHash}from'node:crypto';
import {loadTypeScript as load}from'./test-loader.mjs';
const {infrastructurePhotographs,photographSrc}=load('src/content/infrastructure-photographs.ts');
// Coordinates refer to privately inspected, orientation-corrected working images (long edge <=1600).
// Never use an existing derivative as input: reruns cannot accumulate watermarks.
const plans=[
 {source:7,id:'ram-components',crop:{left:400,top:920,width:580,height:480},masks:[]},
 {source:8,id:'device-inventory',masks:[]},
 {source:9,id:'network-switches',masks:[[1360,250,190,220],[670,500,140,55],[265,700,165,75],[200,765,340,50]]},
 {source:11,id:'device-transport',masks:[[160,480,170,45],[890,520,220,120],[560,410,200,45]]},
 {source:16,id:'laptop-hardware',masks:[[950,190,110,135],[285,1350,110,100],[770,1210,290,200],[0,1480,65,120]],corner:'left'},
 {source:20,id:'rack-switching',masks:[[100,0,1000,45],[990,380,180,165],[680,840,250,90],[1030,930,215,60],[1100,990,170,65],[1100,1100,170,65],[700,1170,550,30]]},
 {source:21,id:'laptop-workstation',masks:[[715,60,55,40],[275,350,130,105]]},
 {source:23,id:'server-interior',rotation:270,masks:[[845,405,100,75],[1020,230,130,150],[1030,955,140,75],[1315,950,115,85],[1430,160,50,100],[160,415,60,90]]},
];
const out='public/images/infrastructure',review='verification/image-integration';fs.mkdirSync(out,{recursive:true});
const originals=JSON.parse(fs.readFileSync(`${review}/source-inventory.json`,'utf8')),manifest=[];
for(const plan of plans){const record=originals.find(r=>r.id===`photo-${String(plan.source).padStart(2,'0')}`),photo=infrastructurePhotographs[plan.id];
 if(!record)throw Error(`Missing reviewed source ${plan.source}`);const original=fs.readFileSync(record.path);
 if(createHash('sha256').update(original).digest('hex')!==record.sha256)throw Error(`Source changed; repeat visual privacy review: ${record.id}`);
 let image=sharp(original).rotate(plan.rotation);if(plan.crop)image=image.extract(plan.crop);
 const working=await image.resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).png().toBuffer(),m=await sharp(working).metadata();
 const mask=Buffer.from(`<svg width="${m.width}" height="${m.height}">${plan.masks.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#263443"/>`).join('')}</svg>`);
 const redacted=await sharp(working).composite([{input:mask}]).png().toBuffer();
 const variants=[];
 for(const width of photo.variants){const scaled=await sharp(redacted).resize({width,withoutEnlargement:true}).png().toBuffer(),dim=await sharp(scaled).metadata();
  const font=Math.max(8,Math.round(width*22/1200)),pad=Math.max(8,Math.round(width*.018)),textWidth=font*7.1,x=plan.corner==='left'?pad:dim.width-pad-textWidth;
  const watermark=Buffer.from(`<svg width="${dim.width}" height="${dim.height}"><g opacity="0.68"><rect x="${x-7}" y="${dim.height-pad-font-6}" width="${textWidth+14}" height="${font+14}" rx="4" fill="#18232e" fill-opacity="0.5"/><text x="${x}" y="${dim.height-pad}" fill="#fff" font-family="Arial" font-weight="600" font-size="${font}">Onsite IT Desk</text></g></svg>`);
  const path=photographSrc(photo,width);await sharp(scaled).composite([{input:watermark}]).webp({quality:85,effort:5}).toFile('public'+path);
  const actual=await sharp('public'+path).metadata();if(actual.width!==width||actual.exif||actual.icc||actual.xmp)throw Error('Derivative dimensions/metadata failed');
  variants.push({path,width:actual.width,height:actual.height,bytes:fs.statSync('public'+path).size,sha256:createHash('sha256').update(fs.readFileSync('public'+path)).digest('hex')});
 }
 const largest=variants.at(-1);if(largest.width!==photo.width||largest.height!==photo.height)throw Error(`Catalog dimensions mismatch ${plan.id}`);
 manifest.push({id:photo.id,credit:'Owner-supplied equipment photograph',privacy:'Visually reviewed; identifying labels cropped or opaquely redacted where required; embedded metadata removed.',watermark:{text:'Onsite IT Desk',font:'Arial',opacity:0.68,corner:plan.corner||'right',appliedOnce:true},variants});
}
fs.mkdirSync('public/licenses',{recursive:true});fs.writeFileSync('public/licenses/infrastructure-photographs.json',JSON.stringify({reviewed:'2026-12-17',purpose:'Equipment illustrations; no customer, engineer assignment, capture location or completed project is asserted.',assets:manifest},null,2)+'\n');
fs.writeFileSync(`${review}/processing-results.json`,JSON.stringify({photos:8,variants:manifest.flatMap(p=>p.variants).length,assets:manifest},null,2)+'\n');
console.log(`Prepared ${manifest.length} distinct, reviewed photographs and ${manifest.flatMap(p=>p.variants).length} responsive WebP variants. Originals untouched.`);
