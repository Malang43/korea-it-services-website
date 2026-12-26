import fs from 'node:fs';
import sharp from 'sharp';
import {loadTypeScript as load} from './test-loader.mjs';
const {infrastructurePhotographs}=load('src/content/infrastructure-photographs.ts');
const results=[];
// Encode only existing privacy-reviewed publication derivatives. Originals and redactions are untouched.
for(const photo of Object.values(infrastructurePhotographs))for(const width of photo.variants){
 const source=`public/images/infrastructure/${photo.filename}-${width}.webp`,output=source.replace(/\.webp$/,'.avif');
 await sharp(source).avif({quality:55,effort:6}).toFile(output);
 const metadata=await sharp(output).metadata();
 if(metadata.exif||metadata.xmp||metadata.icc)throw Error('Unexpected embedded metadata');
 results.push({source,output,width,webpBytes:fs.statSync(source).size,avifBytes:fs.statSync(output).size});
}
await sharp('public/images/brand/onsiteitdesk-logo.png').resize(132,132,{fit:'inside'}).webp({quality:90}).toFile('public/images/brand/onsiteitdesk-logo-132.webp');
fs.mkdirSync('verification/performance-final',{recursive:true});
fs.writeFileSync('verification/performance-final/image-encoding.json',JSON.stringify(results,null,2));
console.log(`Encoded ${results.length} AVIF alternatives and a small approved-logo derivative.`);
