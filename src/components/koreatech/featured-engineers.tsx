import {ArrowUpRight,ChevronLeft,ChevronRight} from 'lucide-react';
import type {Locale} from '@/types/site';
import type {ServiceProfile} from '@/lib/platform-catalog';
import {pricing} from '@/lib/pricing';
import {localizedPath as epPath} from '@/lib/routes';
import {ProfileCard,MatchingRequest} from './engineer-profile-card';
import {EngineerSectionFrame} from './engineer-section-frame';
import './mini-cv.css';
export {ProfileCard} from './engineer-profile-card';
export function EngineerSection({locale,profiles,directoryPage=false}:{locale:Locale;profiles:readonly ServiceProfile[];directoryPage?:boolean}){
  const t=(en:string,ko:string)=>locale==='ko'?ko:en;
  const genuine=profiles.filter(p=>p.kind==='engineer'),featured=directoryPage?genuine:genuine.slice(0,4);

  return <EngineerSectionFrame locale={locale} empty={<MatchingRequest locale={locale}/>}><div className="ep-section-heading"><div><span className="ep-kicker">{t('TECHNICAL EXPERTISE. CLEAR HOURLY RATES.','기술 전문성과 명확한 시간당 요금')}</span><h2>{t('Featured IT Engineers','추천 IT 엔지니어')}</h2></div><button type="button" className="ep-text-link mc-view-all" data-engineer-action="directory">{t('View All Engineers','전체 엔지니어 보기')}<ArrowUpRight size={18}/></button></div>
    {featured.length>0?<>{!directoryPage&&<div className="mc-carousel-controls"><span>{t('Independent engineer network','독립 엔지니어 네트워크')}</span><div><button type="button" aria-label={t('Previous engineer cards','이전 엔지니어 카드')} data-engineer-action="previous"><ChevronLeft size={18}/></button><button type="button" aria-label={t('Next engineer cards','다음 엔지니어 카드')} data-engineer-action="next"><ChevronRight size={18}/></button></div></div>}<div className={directoryPage?"mc-directory-grid":"ep-engineer-carousel mc-featured-carousel"} tabIndex={0} role="region" aria-label={t('Featured engineer cards','추천 엔지니어 카드')}>{featured.map(p=><ProfileCard key={p.id} profile={p} locale={locale}/>)}</div></>:<MatchingRequest locale={locale}/>}
    <p className="mc-travel-note">{t(`Hourly rates are per engineer. Applicable travel is capped at USD $${pricing.travelMaximumPerSiteVisit} per eligible site visit. All requests require manual confirmation.`,`시간당 요금은 엔지니어 1명 기준입니다. 해당 출장비는 현장 방문 1회당 최대 USD $${pricing.travelMaximumPerSiteVisit}이며 모든 요청은 담당자 확인 후 확정됩니다.`)} <a href={epPath(locale,'pricing')}>{t('Pricing details','상세 요금 안내')}<ArrowUpRight size={14}/></a></p>
  </EngineerSectionFrame>;
}
