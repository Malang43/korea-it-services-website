"use client";
import {engineerClassification} from '@/lib/engineer-classification';
import Image from "next/image";
import {useRef,useState} from "react";
import {ArrowRight,ArrowUpRight,BadgeCheck,BriefcaseBusiness,ChevronLeft,ChevronRight,Languages,MapPin,Search,ShieldCheck,SlidersHorizontal,Star,UserRound} from "lucide-react";
import type {Locale} from "@/types/site";
import {platformServices,profileHref,localizedSkill,type ServiceProfile} from "@/lib/platform-catalog";
import {filterAndSortEngineers,type EngineerFilters} from "@/lib/engineer-directory";
import {regions} from "@/lib/coverage";
import {pricing} from "@/lib/pricing";
import {PlatformDialog,epPath} from "./platform-ui";
import {ExpandedEngineerPopup} from './expanded-engineer-popup';
import {EngineerLanguage} from './engineer-cv-sections';
import './mini-cv.css';
const regionName=(name:string,locale:Locale)=>regions.find(r=>r[0]===name)?.[locale==='ko'?1:0]||name;
const initialFilters:EngineerFilters={region:'',level:'',query:'',category:'',language:'',premium:false,ceiling:'',sort:'specialization'};

export function ProfileReputation({profile:p,locale}:{profile:ServiceProfile;locale:Locale}){
  const ko=locale==='ko';
  if(!p.review&&p.completedAssignments===undefined)return null;
  return <div className="mc-reputation">{p.review?<div className="mc-rating"><span className="mc-stars" aria-hidden="true">{[1,2,3,4,5].map(n=><Star key={n} size={13} fill={n<=Math.round(p.review!.average)?'currentColor':'none'}/>)}</span><strong>{p.review.average.toFixed(1)}</strong><span>({p.review.count} {ko?'확인된 후기':'verified reviews'})</span></div>:null}{p.completedAssignments!==undefined&&<p><BriefcaseBusiness size={13}/>{p.completedAssignments} {ko?'확인된 완료 업무':'verified completed orders'}</p>}</div>;
}
function Portrait({profile:p,detail=false}:{profile:ServiceProfile;detail?:boolean}){
  return <div className={detail?'mc-detail-photo':'mc-engineer-photo'}>{p.photo?<Image src={p.photo} alt={p.displayName||p.title.en} fill sizes={detail?'180px':'(max-width:760px) 280px, 320px'} loading="lazy"/>:<UserRound size={54} aria-hidden="true"/>}</div>;
}
export function ProfileCard({profile:p,locale,onView}:{profile:ServiceProfile;locale:Locale;onView:()=>void}){
  const t=(en:string,ko:string)=>locale==='ko'?ko:en;
  return <article className={`mc-profile-card ep-engineer-card mc-person-card${p.premium?' mc-premium-profile':''}`} data-profile-id={p.id}>
    <div className="pro-card-identity"><div className="mc-photo-heading"><Portrait profile={p}/>{p.premium&&<span className="mc-premium-badge"><ShieldCheck size={13}/>{t('Premium','프리미엄')}</span>}</div>
    <h3 className="mc-person-name"><a href={epPath(locale,`engineers/${p.id}`)}>{p.displayName||p.title[locale]}</a></h3><p className="mc-job-title">{p.title[locale]}</p></div>
    <div className="mc-location"><span className="ep-level-badge pro-classification">{engineerClassification(p.level,locale)}</span><MapPin size={14}/><span>{regionName(p.region,locale)}</span></div>
    {p.presentation&&<EngineerLanguage engineer={p.presentation.engineer} presentation={p.presentation} locale={locale} compact/>}
    {p.presentation?.engineer.experienceVerified&&p.presentation.engineer.yearsExperience>0&&<p className="mc-experience-top"><BriefcaseBusiness size={14}/>{p.presentation.engineer.yearsExperience}{t(' years verified experience','년의 확인된 경력')}</p>}
    <p className="mc-summary">{p.summary[locale]}</p><div className="ep-skill-tags">{p.skills.slice(0,3).map(s=><span key={s}>{localizedSkill(s,locale)}</span>)}</div>
    {!p.presentation&&!!p.languages?.length&&<p className="mc-languages"><Languages size={14}/><span>{p.languages.join(' | ')}</span></p>}
    <ProfileReputation profile={p} locale={locale}/><div className="mc-price"><strong>${p.hourly}<small>{t('/hour','/시간')}</small></strong><span>USD</span></div>
    <div className="mc-card-actions"><button type="button" className="ep-button ep-button-light" onClick={onView}>{t('View Profile','프로필 보기')}<ArrowUpRight size={15}/></button><a className="ep-button" href={profileHref(p,locale)}>{t('Book This Engineer','이 엔지니어 예약')}<ArrowRight size={15}/></a></div>
  </article>;
}
export function ProfileInformation({profile:p,locale}:{profile:ServiceProfile;locale:Locale}){
  const t=(en:string,ko:string)=>locale==='ko'?ko:en;
  if(p.presentation)return <ExpandedEngineerPopup profile={p} locale={locale} reputation={<ProfileReputation profile={p} locale={locale}/>}/>;
  return <><div className="mc-detail-heading"><Portrait profile={p} detail/><div><h3 className="mc-person-name"><a href={epPath(locale,`engineers/${p.id}`)}>{p.displayName||p.title[locale]}</a></h3><p>{p.title[locale]}</p><p><span className="ep-level-badge pro-classification">{engineerClassification(p.level,locale)}</span> · {regionName(p.region,locale)}</p>{p.premium&&<span className="mc-premium-badge mc-premium-inline"><ShieldCheck size={14}/>{t('Premium engineer','프리미엄 엔지니어')}</span>}{!!p.languages?.length&&<p className="mc-languages"><Languages size={16}/>{p.languages.join(' | ')}</p>}</div></div>
    <p>{p.summary[locale]}</p>{p.experience&&<p>{p.experience[locale]}</p>}<ProfileReputation profile={p} locale={locale}/><h3>{t('Technical expertise','기술 전문 분야')}</h3><ul className="ep-detail-skills">{p.skills.map(s=><li key={s}><BadgeCheck size={16}/>{localizedSkill(s,locale)}</li>)}</ul>
    {p.qualifications.length>0&&<><h3>{t('Verified qualifications','확인된 자격')}</h3><ul>{p.qualifications.map(q=><li key={q}>{q}</li>)}</ul></>}
    <div className="ep-detail-price"><span>{p.level}</span><strong>${p.hourly}<small>{t('/hour per engineer','/시간 · 1명')}</small></strong></div><p>{t('Scope, schedule and the final total require manual confirmation.','작업 범위, 일정 및 최종 금액은 담당자 확인이 필요합니다.')}</p><a className="ep-button" href={profileHref(p,locale)}>{t('Book This Engineer','이 엔지니어 예약')}<ArrowRight size={17}/></a>
  </>;
}
function MatchingRequest({locale}:{locale:Locale}){
  const t=(en:string,ko:string)=>locale==='ko'?ko:en;
  return <div className="mc-matching-request"><UserRound size={30} aria-hidden="true"/><div><h3>{t('Find the right engineer for your project','프로젝트에 맞는 엔지니어를 요청하세요')}</h3><p>{t('Tell us your service, location and preferred schedule. Our team will review your requirements and recommend a suitable engineer.','필요한 서비스, 현장 위치 및 희망 일정을 알려 주세요. 담당자가 요구 사항을 검토하고 적합한 엔지니어를 추천합니다.')}</p><p className="mc-empty-rate-policy">{t('Standard hourly rates','기본 시간당 요금')}: L1 $39 · L2 $59 · L3 $79</p><div className="ep-actions"><a className="ep-button" href={epPath(locale,'book-engineer')}>{t('Book an Engineer','엔지니어 예약')}<ArrowUpRight size={16}/></a><a className="ep-button ep-button-light" href={epPath(locale,'get-quotation')}>{t('Get a Quotation','견적 요청')}<ArrowUpRight size={16}/></a></div></div></div>;
}
export function EngineerSection({locale,profiles,directoryPage=false}:{locale:Locale;profiles:readonly ServiceProfile[];directoryPage?:boolean}){
  const t=(en:string,ko:string)=>locale==='ko'?ko:en,[directory,setDirectory]=useState(false),[selected,setSelected]=useState<ServiceProfile|null>(null),[filters,setFilters]=useState<EngineerFilters>(initialFilters),carousel=useRef<HTMLDivElement>(null);
  const genuine=profiles.filter(p=>p.kind==='engineer'),featured=directoryPage?genuine:genuine.slice(0,4),filtered=filterAndSortEngineers(genuine,filters);
  const change=<K extends keyof EngineerFilters>(key:K,value:EngineerFilters[K])=>setFilters(f=>({...f,[key]:value}));
  const move=(direction:number)=>carousel.current?.scrollBy({left:direction*carousel.current.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  return <section className="ep-engineers ep-section mc-featured" id="engineers"><div className="ep-section-heading"><div><span className="ep-kicker">{t('TECHNICAL EXPERTISE. CLEAR HOURLY RATES.','기술 전문성과 명확한 시간당 요금')}</span><h2>{t('Featured IT Engineers','추천 IT 엔지니어')}</h2></div><button type="button" className="ep-text-link mc-view-all" onClick={()=>setDirectory(true)}>{t('View All Engineers','전체 엔지니어 보기')}<ArrowUpRight size={18}/></button></div>
    {featured.length>0?<>{!directoryPage&&<div className="mc-carousel-controls"><span>{t('Independent engineer network','독립 엔지니어 네트워크')}</span><div><button type="button" aria-label={t('Previous engineer cards','이전 엔지니어 카드')} onClick={()=>move(-1)}><ChevronLeft size={18}/></button><button type="button" aria-label={t('Next engineer cards','다음 엔지니어 카드')} onClick={()=>move(1)}><ChevronRight size={18}/></button></div></div>}<div className={directoryPage?"mc-directory-grid":"ep-engineer-carousel mc-featured-carousel"} ref={carousel} tabIndex={0} role="region" aria-label={t('Featured engineer cards','추천 엔지니어 카드')} onKeyDown={e=>{if(e.target===e.currentTarget&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}>{featured.map(p=><ProfileCard key={p.id} profile={p} locale={locale} onView={()=>setSelected(p)}/>)}</div></>:<MatchingRequest locale={locale}/>}
    <p className="mc-travel-note">{t(`Hourly rates are per engineer. Applicable travel is capped at USD $${pricing.travelMaximumPerSiteVisit} per eligible site visit. All requests require manual confirmation.`,`시간당 요금은 엔지니어 1명 기준입니다. 해당 출장비는 현장 방문 1회당 최대 USD $${pricing.travelMaximumPerSiteVisit}이며 모든 요청은 담당자 확인 후 확정됩니다.`)} <a href={epPath(locale,'pricing')}>{t('Pricing details','상세 요금 안내')}<ArrowUpRight size={14}/></a></p>
    {directory&&<PlatformDialog title={t('Our IT Engineers','IT 엔지니어 소개')} locale={locale} wide onClose={()=>setDirectory(false)}><div className="mc-region-shortcuts" aria-label={t('Quick region filters','지역 빠른 검색')}>{[['',t('All regions','모든 지역')],['Seoul',t('Seoul','서울')],['Busan',t('Busan','부산')]].map(([value,label])=><button type="button" key={value} aria-pressed={filters.region===value} onClick={()=>change('region',value)}>{label}</button>)}</div>
    <div className="ep-filters mc-directory-filters"><span><SlidersHorizontal size={17}/>{t('Find your engineer','엔지니어 검색')}</span>
      <label><span>{t('Region','지역')}</span><select value={filters.region} onChange={e=>change('region',e.target.value)}><option value="">{t('All regions','모든 지역')}</option>{regions.map(r=><option value={r[0]} key={r[0]}>{r[locale==='ko'?1:0]}</option>)}</select></label>
      <label><span>{t('Specialization or name','전문 분야 또는 이름')}</span><input value={filters.query} onChange={e=>change('query',e.target.value)} placeholder={t('Search skills or name','기술 또는 이름 검색')}/></label>
      <label><span>{t('Level','등급')}</span><select value={filters.level} onChange={e=>change('level',e.target.value)}><option value="">{t('All levels','모든 등급')}</option>{['L1','L2','L3'].map(l=><option key={l}>{l}</option>)}</select></label>
      <label><span>{t('Service category','서비스 분류')}</span><select value={filters.category} onChange={e=>change('category',e.target.value)}><option value="">{t('All services','모든 서비스')}</option>{platformServices.map(s=><option key={s.id} value={s.id}>{s.title[locale]}</option>)}</select></label>
      <label><span>{t('Hourly budget (USD)','시간당 예산 (USD)')}</span><input type="number" min="0" value={filters.ceiling} onChange={e=>change('ceiling',e.target.value)} placeholder={t('Any rate','모든 요금')}/></label>
      <label><span>{t('Working language','업무 언어')}</span><select value={filters.language} onChange={e=>change('language',e.target.value)}><option value="">{t('All languages','모든 언어')}</option>{[...new Set(['English','Korean',...genuine.flatMap(p=>p.languages||[])])].map(l=><option key={l} value={l}>{locale==='ko'?({English:'영어',Korean:'한국어'}[l]||l):l}</option>)}</select></label>
      <label><span>{t('Profile type','프로필 유형')}</span><select value={filters.premium?'premium':''} onChange={e=>change('premium',e.target.value==='premium')}><option value="">{t('All engineers','전체 엔지니어')}</option><option value="premium">{t('Premium engineers','프리미엄 엔지니어')}</option></select></label>
      <label><span>{t('Sort by','정렬 기준')}</span><select value={filters.sort} onChange={e=>change('sort',e.target.value as EngineerFilters['sort'])}><option value="specialization">{t('Relevant specialization','관련 전문 분야')}</option><option value="price-asc">{t('Hourly price: low to high','시간당 요금: 낮은 순')}</option><option value="price-desc">{t('Hourly price: high to low','시간당 요금: 높은 순')}</option><option value="rating">{t('Verified customer rating','확인된 고객 평점')}</option><option value="orders">{t('Verified completed orders','확인된 완료 업무')}</option></select></label>
    </div><p className="mc-directory-count" aria-live="polite">{filtered.length} {t('matching engineers','명의 엔지니어')}</p>
    <div className="mc-directory-grid">{filtered.map(p=><ProfileCard key={p.id} profile={p} locale={locale} onView={()=>setSelected(p)}/>)}</div>{genuine.length===0?<MatchingRequest locale={locale}/>:filtered.length===0&&<div className="ep-empty"><Search/><p>{t('No matching engineers. Try broader filters.','일치하는 엔지니어가 없습니다. 검색 조건을 넓혀 주세요.')}</p><button type="button" className="ep-button ep-button-light" onClick={()=>setFilters(initialFilters)}>{t('Clear filters','검색 조건 초기화')}</button></div>}</PlatformDialog>}
    {selected&&<PlatformDialog title={selected.displayName||selected.title[locale]} locale={locale} onClose={()=>setSelected(null)}><ProfileInformation profile={selected} locale={locale}/></PlatformDialog>}
  </section>;
}
