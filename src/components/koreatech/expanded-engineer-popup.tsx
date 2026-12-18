import {engineerClassification} from '@/lib/engineer-classification';
import Image from 'next/image';
import type {ReactNode} from 'react';
import {ArrowRight,ExternalLink,BriefcaseBusiness} from 'lucide-react';
import type {ServiceProfile} from '@/lib/platform-catalog';
import type {Locale} from '@/types/site';
import {EngineerCvSections,EngineerLanguage} from './engineer-cv-sections';
import {profileHref} from '@/lib/platform-catalog';
import {localizedPath} from '@/lib/routes';
import {engineerRegion} from '@/lib/engineer-profile-content';
import './mini-cv.css';
export function ExpandedEngineerPopup({profile:p,locale,reputation}:{profile:ServiceProfile;locale:Locale;reputation?:ReactNode}){
 const model=p.presentation;if(!model)return null;const e=model.engineer,ko=locale==='ko';
 return <div className="mc-expanded-cv" data-engineer-cv={e.id}>
  <div className="mc-detail-heading">{e.photo&&<div className="mc-detail-photo"><Image src={e.photo} alt={e.displayName} fill sizes="180px"/></div>}<div><h3 className="mc-person-name">{e.displayName}</h3><p>{p.title[locale]}</p><p><span className="ep-level-badge pro-classification">{engineerClassification(e.level,locale)}</span> · {engineerRegion(e,locale)}{p.premium?(ko?' · 프리미엄':' · Premium'):''}</p><EngineerLanguage engineer={e} locale={locale} presentation={model}/>{e.experienceVerified&&e.yearsExperience>0&&<p><BriefcaseBusiness size={16}/> {e.yearsExperience}{ko?'년의 확인된 경력':' years verified experience'}</p>}{p.experience&&<p>{p.experience[locale]}</p>}</div></div>
  {reputation}<EngineerCvSections engineer={e} locale={locale} presentation={model}/>
  <div className="cv-panel"><h3>{ko?'시간당 요금과 예약':'Hourly pricing and booking'}</h3><p className="ep-detail-price"><span>{p.level}</span><strong>${p.hourly}<small>{ko?'/시간 · 1명':'/hour per engineer'}</small></strong></p><p>{ko?'작업 범위, 일정, 출장비와 최종 금액은 담당자 확인이 필요합니다.':'Scope, schedule, travel and the final total require manual confirmation.'}</p><div className="cv-actions"><a className="ep-button" href={profileHref(p,locale)}>{ko?'이 엔지니어 예약':'Book This Engineer'}<ArrowRight size={16}/></a><a className="ep-button ep-button-light" href={localizedPath(locale,`engineers/${e.id}`)}>{ko?'전체 프로필 페이지':'Full profile page'}<ExternalLink size={16}/></a></div></div>
 </div>;
}
