import type {Locale}from'@/types/site';
import {infrastructurePhotographs,serviceGalleryIds}from'@/content/infrastructure-photographs';
import {InfrastructurePicture}from'./infrastructure-picture';
export function ServicePhotographs({slug,locale}:{slug:string;locale:Locale}){
 const ids=serviceGalleryIds[slug.replace(/^services\//,'')];if(!ids)return null;
 return <section className="kt-section service-photographs"><div className="kt-container"><h2>{locale==='ko'?'관련 장비 살펴보기':'Equipment in context'}</h2><p>{locale==='ko'?'서비스 범위를 구체적으로 검토할 수 있도록 네트워크, 서버와 업무용 장비를 살펴보세요.':'Explore network, server and workplace equipment to plan the right service scope.'}</p><div className="service-photograph-grid">{ids.map(id=>{const photo=infrastructurePhotographs[id];return <figure key={id}><InfrastructurePicture photo={photo} locale={locale} sizes="(max-width:760px) 90vw, 520px"/><figcaption><strong>{photo.title[locale]}</strong><p>{photo.caption[locale]}</p></figcaption></figure>;})}</div></div></section>;
}
