'use client';
import {preload} from 'react-dom';
import type {Locale} from '@/types/site';
import {photographSrc,photographSrcSet,type InfrastructurePhotograph} from '@/content/infrastructure-photographs';

/** Native responsive picture: files are already encoded, sized and privacy-reviewed. */
export function InfrastructurePicture({photo,locale,sizes='(max-width:760px) 100vw, 45vw',priority=false,className,onLoad,onError}:{photo:InfrastructurePhotograph;locale:Locale;sizes?:string;priority?:boolean;className?:string;onLoad?:()=>void;onError?:()=>void}){
 const src=photographSrc(photo),srcSet=photographSrcSet(photo);
 if(priority)preload(src,{as:'image',imageSrcSet:srcSet,imageSizes:sizes,fetchPriority:'high'});
 return <picture className="infrastructure-picture"><source type="image/webp" srcSet={srcSet} sizes={sizes}/><img src={src} width={photo.width} height={photo.height} alt={photo.alt[locale]} title={photo.title[locale]} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined} decoding="async" className={className} ref={node=>{if(node?.complete&&node.naturalWidth>0)onLoad?.();}} onLoad={onLoad} onError={onError}/></picture>;
}
