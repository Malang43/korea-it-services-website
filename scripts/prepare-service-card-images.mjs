import fs from 'node:fs';
import sharp from 'sharp';
import {loadTypeScript} from './test-loader.mjs';
const {infrastructurePhotographs,servicePhotographIds}=loadTypeScript('src/content/infrastructure-photographs.ts');
const definitions={hands:{filename:'console-1200',title:{en:'Console ports and network cabling',ko:'콘솔 포트 및 네트워크 배선'},alt:{en:'Console ports and network cabling on IT equipment',ko:'IT 장비의 콘솔 포트와 네트워크 배선'}},workplace:{filename:'meeting-1200',title:{en:'Meeting room technology',ko:'회의실 기술'},alt:{en:'Display and conferencing equipment in a meeting room',ko:'회의실의 디스플레이 및 화상회의 장비'}}};
const photos={},results=[];
fs.mkdirSync('public/images/service-cards',{recursive:true});
for(const id of ['hands','rack','network','datacenter','desktop','workplace']){
 const photo=infrastructurePhotographs[servicePhotographIds[id]],fallback=definitions[id];
 const source=photo?`public/images/infrastructure/${photo.filename}-1200.webp`:`public/images/blog/${fallback.filename}.webp`;
 const metadata=await sharp(source).metadata(),filename=`${photo?.filename||fallback.filename.replace('-1200','')}-service-tone`;
 photos[id]={...(photo||{id,title:fallback.title,alt:fallback.alt,caption:fallback.title}),filename,width:metadata.width,height:metadata.height,variants:[480,800,1200]};
 for(const width of [480,800,1200])for(const format of ['webp','avif']){
  const output=`public/images/service-cards/${filename}-${width}.${format}`;
  // Match CSS contrast(1.15) brightness(.78) once at encode time. Approved source files stay untouched.
  const image=sharp(source).resize({width,withoutEnlargement:true}).linear(.897,-14.9175);
  await (format==='webp'?image.webp({quality:82,effort:5}):image.avif({quality:52,effort:5})).toFile(output);
  const m=await sharp(output).metadata();if(m.exif||m.xmp||m.icc)throw Error('Unexpected embedded metadata');
  results.push({source,output,width:m.width,height:m.height,bytes:fs.statSync(output).size});
 }
}
fs.writeFileSync('src/content/service-card-photographs.json',JSON.stringify(photos,null,2)+'\n');
fs.mkdirSync('verification/home-performance-release',{recursive:true});fs.writeFileSync('verification/home-performance-release/service-images.json',JSON.stringify(results,null,2));
console.log(`Prepared ${results.length} privacy-preserving service image derivatives; source photographs unchanged.`);
