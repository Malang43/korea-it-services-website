"use client";
import {useMemo,useState,type ReactNode} from "react";
import {Search,SlidersHorizontal} from "lucide-react";
import type {Locale} from "@/types/site";
import {platformServices,publicProfiles,type ServiceProfile} from "@/lib/platform-catalog";
import {filterAndSortEngineers,type EngineerFilters} from "@/lib/engineer-directory";
import {regions} from "@/lib/coverage";
import {PlatformDialog} from "./platform-ui";
import {ProfileCard} from "./engineer-profile-card";
const initialFilters:EngineerFilters={region:'',level:'',query:'',category:'',language:'',premium:false,ceiling:'',sort:'specialization'};
export default function EngineerDirectoryDialog({locale,profiles,empty,onClose}:{locale:Locale;profiles?:readonly ServiceProfile[];empty:ReactNode;onClose:()=>void}){
 const t=(en:string,ko:string)=>locale==='ko'?ko:en;
 const genuine=useMemo(()=>profiles||publicProfiles(),[profiles]);
 const [filters,setFilters]=useState<EngineerFilters>(initialFilters);
 const filtered=filterAndSortEngineers(genuine,filters);
 const change=<K extends keyof EngineerFilters>(key:K,value:EngineerFilters[K])=>setFilters(f=>({...f,[key]:value}));
 return (    <PlatformDialog title={t('Our IT Engineers','IT 엔지니어 소개')} locale={locale} wide onClose={onClose}><div className="mc-region-shortcuts" aria-label={t('Quick region filters','지역 빠른 검색')}>{[['',t('All regions','모든 지역')],['Seoul',t('Seoul','서울')],['Busan',t('Busan','부산')]].map(([value,label])=><button type="button" key={value} aria-pressed={filters.region===value} onClick={()=>change('region',value)}>{label}</button>)}</div>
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
    <div className="mc-directory-grid">{filtered.map(p=><ProfileCard key={p.id} profile={p} locale={locale}/>)}</div>{genuine.length===0?empty:filtered.length===0&&<div className="ep-empty"><Search/><p>{t('No matching engineers. Try broader filters.','일치하는 엔지니어가 없습니다. 검색 조건을 넓혀 주세요.')}</p><button type="button" className="ep-button ep-button-light" onClick={()=>setFilters(initialFilters)}>{t('Clear filters','검색 조건 초기화')}</button></div>}</PlatformDialog>
 );
}
