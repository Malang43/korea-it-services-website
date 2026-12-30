import {ArrowUpRight} from 'lucide-react';
import type {Locale} from '@/types/site';
import {regions} from '@/lib/coverage';
import {localizedPath} from '@/lib/routes';
import {EmergencySupport} from './emergency-support';
import '@/app/home-simplification.css';
export function HomeSupportCoverage({locale}:{locale:Locale}) {
 const ko=locale==='ko',t=(en:string,kr:string)=>ko?kr:en;
 return <section id="coverage" className="home-support-coverage" aria-label={t('Emergency support and nationwide coverage','긴급 지원 및 전국 지원 지역')}>
  <EmergencySupport locale={locale}/>
  <div className="home-coverage" aria-labelledby="home-coverage-title">
   <span className="ep-kicker">{t('LOCAL ENGINEERING. NATIONAL REACH.','현장 기술 지원 · 전국 서비스')}</span>
   <h2 id="home-coverage-title">{t('Nationwide Onsite IT Support in South Korea','대한민국 전국 현장 IT 지원')}</h2>
   <p>{t('Local IT engineers supporting businesses, data centers and international MSPs across South Korea.','한국 전역의 기업, 데이터센터 및 해외 MSP를 지원하는 현장 IT 엔지니어.')}</p>
   <ul className="home-city-grid" aria-label={t('Service request locations','서비스 요청 지역')}>{regions.map(region=><li key={region[0]}>{region[ko?1:0]}</li>)}</ul>
   <p className="home-coverage-note">{t('Site coverage and engineer availability are confirmed for each request.','현장 지원 가능 여부와 엔지니어 일정은 요청별로 확인합니다.')}</p>
   <div className="ep-actions"><a className="ep-button" href={localizedPath(locale,'engineers')}>{t('View Our Engineers','엔지니어 보기')}<ArrowUpRight size={17}/></a><a className="ep-text-link" href={localizedPath(locale,'service-areas')}>{t('Explore Service Coverage','지원 지역 살펴보기')}<ArrowUpRight size={17}/></a></div>
  </div>
 </section>;
}
