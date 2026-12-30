import {preload} from 'react-dom';
import type {Locale} from '@/types/site';
import {photographSrc,photographSrcSet,type InfrastructurePhotograph} from '@/content/infrastructure-photographs';

/** Native responsive picture: files are already encoded, sized and privacy-reviewed. */
export function InfrastructurePicture({photo,locale,sizes='(max-width:760px) 100vw, 45vw',priority=false,className,onLoad,onError,imageDirectory='infrastructure'}:{photo:InfrastructurePhotograph;locale:Locale;sizes?:string;priority?:boolean;className?:string;onLoad?:()=>void;onError?:()=>void;imageDirectory?:'infrastructure'|'service-cards'}){
 const src=photographSrc(photo).replace('/infrastructure/',`/${imageDirectory}/`),srcSet=photographSrcSet(photo).replaceAll('/infrastructure/',`/${imageDirectory}/`),avifSet=srcSet.replaceAll('.webp','.avif');
 if(priority)preload(src.replace('.webp','.avif'),{as:'image',type:'image/avif',imageSrcSet:avifSet,imageSizes:sizes,fetchPriority:'high'});
 return <picture className="infrastructure-picture"><source type="image/avif" srcSet={avifSet} sizes={sizes}/><source type="image/webp" srcSet={srcSet} sizes={sizes}/><img src={src} width={photo.width} height={photo.height} alt={photo.alt[locale]} title={photo.title[locale]} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined} decoding="async" className={className} ref={onLoad?node=>{if(node?.complete&&node.naturalWidth>0)onLoad();}:undefined} onLoad={onLoad} onError={onError}/></picture>;
}
