import {engineerClassification} from '@/lib/engineer-classification';
import {ArrowRight,ArrowUpRight,BriefcaseBusiness,Languages,MapPin,ShieldCheck,UserRound} from 'lucide-react';
import type {Locale} from '@/types/site';
import type {ServiceProfile} from '@/lib/platform-catalog';
import {profileHref,localizedSkill} from '@/lib/profile-links';
import {regions} from '@/lib/coverage';
import {localizedPath as epPath} from '@/lib/routes';
import {ProfileReputation,Portrait} from './engineer-card-parts';
import {EngineerLanguage} from './engineer-language';
const regionName=(name:string,locale:Locale)=>regions.find(r=>r[0]===name)?.[locale==='ko'?1:0]||name;
export function ProfileCard({profile:p,locale}:{profile:ServiceProfile;locale:Locale;onView?:()=>void}){
  const t=(en:string,ko:string)=>locale==='ko'?ko:en;
  return <article className={`mc-profile-card ep-engineer-card mc-person-card${p.premium?' mc-premium-profile':''}`} data-profile-id={p.id}>
    <div className="pro-card-identity"><div className="mc-photo-heading"><Portrait profile={p}/>{p.premium&&<span className="mc-premium-badge"><ShieldCheck size={13}/>{t('Premium','프리미엄')}</span>}</div>
    <h3 className="mc-person-name"><a href={epPath(locale,`engineers/${p.id}`)}>{p.displayName||p.title[locale]}</a></h3><p className="mc-job-title">{p.title[locale]}</p></div>
    <div className="mc-location"><span className="ep-level-badge pro-classification">{engineerClassification(p.level,locale)}</span><MapPin size={14}/><span className="geo-city-badge">{regionName(p.region,locale)}</span><span>{t("South Korea","대한민국")}</span></div>
    {p.presentation&&<EngineerLanguage engineer={p.presentation.engineer} presentation={p.presentation} locale={locale} compact/>}
    {p.presentation?.engineer.experienceVerified&&p.presentation.engineer.yearsExperience>0&&<p className="mc-experience-top"><BriefcaseBusiness size={14}/>{p.presentation.engineer.yearsExperience}{t(' years verified experience','년의 확인된 경력')}</p>}
    <p className="mc-summary">{p.summary[locale]}</p><div className="ep-skill-tags">{p.skills.slice(0,8).map(s=><span key={s}>{localizedSkill(s,locale)}</span>)}</div>
    {p.skills.length>8&&<details className="card-all-skills"><summary>{t('View all skills','모든 기술 보기')}</summary><div className="ep-skill-tags">{p.skills.slice(8).map(s=><span key={s}>{localizedSkill(s,locale)}</span>)}</div></details>}
    {!p.presentation&&!!p.languages?.length&&<p className="mc-languages"><Languages size={14}/><span>{p.languages.join(' | ')}</span></p>}
    <ProfileReputation profile={p} locale={locale}/><div className="mc-price"><strong>${p.hourly}<small>{t('/hour','/시간')}</small></strong><span>USD</span></div>
    <div className="mc-card-actions"><a className="ep-button ep-button-light" href={epPath(locale,`engineers/${p.id}`)}>{t('View Full Profile','전체 프로필 보기')}<ArrowUpRight size={15}/></a><a className="ep-button" href={profileHref(p,locale)}>{t('Book This Engineer','이 엔지니어 예약')}<ArrowRight size={15}/></a></div>
  </article>;
}
export function MatchingRequest({locale}:{locale:Locale}){
  const t=(en:string,ko:string)=>locale==='ko'?ko:en;
  return <div className="mc-matching-request"><UserRound size={30} aria-hidden="true"/><div><h3>{t('Find the right engineer for your project','프로젝트에 맞는 엔지니어를 요청하세요')}</h3><p>{t('Tell us your service, location and preferred schedule. Our team will review your requirements and recommend a suitable engineer.','필요한 서비스, 현장 위치 및 희망 일정을 알려 주세요. 담당자가 요구 사항을 검토하고 적합한 엔지니어를 추천합니다.')}</p><p className="mc-empty-rate-policy">{t('Standard hourly rates','기본 시간당 요금')}: L1 $39 · L2 $59 · L3 $79</p><div className="ep-actions"><a className="ep-button" href={epPath(locale,'book-engineer')}>{t('Book an Engineer','엔지니어 예약')}<ArrowUpRight size={16}/></a><a className="ep-button ep-button-light" href={epPath(locale,'get-quotation')}>{t('Get a Quotation','견적 요청')}<ArrowUpRight size={16}/></a></div></div></div>;
}
