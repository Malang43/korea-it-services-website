"use client";
import {ArrowRight,BadgeCheck,ShieldCheck,Languages} from "lucide-react";
import type {Locale} from "@/types/site";
import {profileHref,localizedSkill,type ServiceProfile} from "@/lib/platform-catalog";
import {engineerClassification} from "@/lib/engineer-classification";
import {regions} from "@/lib/coverage";
import {epPath} from "./platform-ui";
import {ProfileReputation,Portrait} from "./engineer-card-parts";
import {ExpandedEngineerPopup} from "./expanded-engineer-popup";
const regionName=(name:string,locale:Locale)=>regions.find(r=>r[0]===name)?.[locale==='ko'?1:0]||name;
export function ProfileInformation({profile:p,locale}:{profile:ServiceProfile;locale:Locale}){
  const t=(en:string,ko:string)=>locale==='ko'?ko:en;
  if(p.presentation)return <ExpandedEngineerPopup profile={p} locale={locale} reputation={<ProfileReputation profile={p} locale={locale}/>}/>;
  return <><div className="mc-detail-heading"><Portrait profile={p} detail/><div><h3 className="mc-person-name"><a href={epPath(locale,`engineers/${p.id}`)}>{p.displayName||p.title[locale]}</a></h3><p>{p.title[locale]}</p><p><span className="ep-level-badge pro-classification">{engineerClassification(p.level,locale)}</span> · {regionName(p.region,locale)}</p>{p.premium&&<span className="mc-premium-badge mc-premium-inline"><ShieldCheck size={14}/>{t('Premium engineer','프리미엄 엔지니어')}</span>}{!!p.languages?.length&&<p className="mc-languages"><Languages size={16}/>{p.languages.join(' | ')}</p>}</div></div>
    <p>{p.summary[locale]}</p>{p.experience&&<p>{p.experience[locale]}</p>}<ProfileReputation profile={p} locale={locale}/><h3>{t('Technical expertise','기술 전문 분야')}</h3><ul className="ep-detail-skills">{p.skills.map(s=><li key={s}><BadgeCheck size={16}/>{localizedSkill(s,locale)}</li>)}</ul>
    {p.qualifications.length>0&&<><h3>{t('Verified qualifications','확인된 자격')}</h3><ul>{p.qualifications.map(q=><li key={q}>{q}</li>)}</ul></>}
    <div className="ep-detail-price"><span>{p.level}</span><strong>${p.hourly}<small>{t('/hour per engineer','/시간 · 1명')}</small></strong></div><p>{t('Scope, schedule and the final total require manual confirmation.','작업 범위, 일정 및 최종 금액은 담당자 확인이 필요합니다.')}</p><a className="ep-button" href={profileHref(p,locale)}>{t('Book This Engineer','이 엔지니어 예약')}<ArrowRight size={17}/></a>
  </>;
}
