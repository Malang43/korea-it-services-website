import type {Locale}from'@/types/site';
import {infrastructurePhotographs,serviceGalleryIds}from'@/content/infrastructure-photographs';
import {InfrastructurePicture}from'./infrastructure-picture';
export function ServicePhotographs({slug,locale}:{slug:string;locale:Locale}){
 const ids=serviceGalleryIds[slug.replace(/^services\//,'')];if(!ids)return null;
 return <section className="kt-section service-photographs"><div className="kt-container"><h2>{locale==='ko'?'관련 장비 살펴보기':'Equipment in context'}</h2><p>{locale==='ko'?'서비스 범위를 설명하기 위한 소유자 제공 장비 사진입니다. 특정 고객, 엔지니어의 작업 이력이나 완료된 프로젝트를 나타내지 않습니다.':'Owner-supplied equipment photographs illustrate service scope. They do not identify a customer, an engineer’s work history or a completed project.'}</p><div className="service-photograph-grid">{ids.map(id=>{const photo=infrastructurePhotographs[id];return <figure key={id}><InfrastructurePicture photo={photo} locale={locale} sizes="(max-width:760px) 90vw, 520px"/><figcaption><strong>{photo.title[locale]}</strong><p>{photo.caption[locale]}</p></figcaption></figure>;})}</div></div></section>;
}
