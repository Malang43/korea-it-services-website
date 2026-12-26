import {engineerClassification} from '@/lib/engineer-classification';
import Image from 'next/image';
import {MapPin,BriefcaseBusiness,ArrowUpRight} from 'lucide-react';
import {platformServices,publicProfiles,profileHref} from '@/lib/platform-catalog';
import {localizedPath,getPage} from '@/lib/routes';
import type {Locale} from '@/types/site';
import {EngineerCvSections,EngineerLanguage} from './engineer-cv-sections';
import {RelatedArticles} from './related-articles';
import {EngineerSection} from './featured-engineers';
import { engineerProjectScope } from '@/content/engineer-project-scope';
import { engineerRegion } from '@/lib/engineer-profile-content';
import './mini-cv.css';
export function EngineerLanding({id,locale}:{id?:string;locale:Locale}){
 if(!id)return <EngineerSection locale={locale} profiles={publicProfiles()} directoryPage/>;
 const profile=publicProfiles().find(e=>e.id===id),model=profile?.presentation,e=model?.engineer;if(!profile||!model||!e)return null;
 const ko=locale==='ko',t=(en:string,kr:string)=>ko?kr:en,scope=engineerProjectScope[e.id];
 const serviceLinks=scope?.services || platformServices.filter(s=>e.services.includes(s.id)).map(s=>s.slug);
 return <section className="kt-section pro-profile"><div className="kt-container"><article className="pro-cv-layout">
  <header className="cv-header pro-cv-identity">
   {e.photo&&<Image className="pro-cv-portrait" src={e.photo} alt={`${e.displayName} — ${ko?e.titleKo||e.title:e.title}`} width={320} height={400} sizes="(max-width:700px) 150px, 300px"/>}
   <div><h2>{e.displayName}</h2><p>{ko?e.titleKo||e.title:e.title}</p><p className="pro-cv-classification"><span className="ep-level-badge pro-classification">{engineerClassification(e.level,locale)}</span><span className="profile-city-badge"><MapPin size={16} aria-hidden="true"/>{engineerRegion(e,locale)}<small>{t('South Korea','대한민국')}</small></span></p>
   {e.experienceVerified&&e.yearsExperience>0&&<p><BriefcaseBusiness size={16} aria-hidden="true"/> {e.yearsExperience}{t(' years of professional experience','년의 전문 경력')}</p>}
   </div>
   <EngineerLanguage engineer={e} locale={locale} presentation={model}/>
   <div className="pro-booking-card"><strong>USD {profile.hourly}<span style={{fontSize:'1rem',fontWeight:500}}>{t('/hour','/시간')}</span></strong><small>{t('Per engineer. Scope, availability and applicable travel are confirmed with your quotation.','엔지니어 1명 기준입니다. 업무 범위, 일정과 적용 출장비는 견적에서 확인합니다.')}</small><a className="ep-button" href={profileHref(profile,locale)}>{t('Book This Engineer','이 엔지니어 예약')}<ArrowUpRight size={17}/></a><p><a href={localizedPath(locale,'get-quotation')}>{t('Request a project quotation','프로젝트 견적 요청')}</a></p><a href={localizedPath(locale,'pricing')}>{t('Pricing and travel policy','요금과 출장 안내')}</a></div>
  </header>
  <div className="pro-cv-content"><EngineerCvSections engineer={e} locale={locale} presentation={model}/>
   {e.experienceVerified&&(ko?e.technicalExperienceKo:e.technicalExperience)&&<section className="cv-panel"><h2>{t('Professional experience','전문 경력')}</h2><p>{ko?e.technicalExperienceKo:e.technicalExperience}</p></section>}
   <section className="cv-panel"><h2>{t('Services and location','서비스와 지역')}</h2><p>{t(`${e.displayName}'s primary service area is ${engineerRegion(e,locale)}. Other locations, travel and attendance require confirmation for the individual request.`,`${e.displayName} 엔지니어의 주요 서비스 지역은 ${engineerRegion(e,locale)}입니다. 다른 지역, 출장과 방문 가능 여부는 개별 요청에 따라 확인합니다.`)}</p><p>{t('This is an independent engineer network. Requests require scope and availability confirmation.','독립 엔지니어 네트워크를 통해 지원하며 업무 범위와 가능 일정을 확인한 후 요청이 확정됩니다.')}</p><ul className="pro-service-links">{serviceLinks.slice(0,2).map(slug=><li key={slug}><a href={localizedPath(locale,`services/${slug}`)}>{getPage(`services/${slug}`)?.title[locale] || slug} <ArrowUpRight size={15} aria-hidden="true"/></a></li>)}</ul></section>
   <RelatedArticles locale={locale} engineer={e.id}/><p><a href={localizedPath(locale,'engineers')}>{t('Browse the engineering team','엔지니어 목록 보기')}</a></p>
  </div>
 </article></div></section>;
}
