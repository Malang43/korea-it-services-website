import {serviceCommercialDetail} from '@/content/service-commercial-detail';
import {platformServices} from '@/lib/platform-catalog';
import {publishedEngineers} from '@/lib/engineers';
import {localizedPath} from '@/lib/routes';
import type {Locale} from '@/types/site';
import {Network,ClipboardCheck,Layers3,FileCheck2} from 'lucide-react';
import './mini-cv.css';
export function ServiceCommercialSections({slug,locale,part='all',embedded=false}:{slug:string;locale:Locale;part?:'all'|'capabilities'|'planning';embedded?:boolean}) {
 const matching=platformServices.filter(s=>s.slug===slug),ko=locale==='ko',t=(en:string,kr:string)=>ko?kr:en;
 if(!matching.length)return null;
 return <section className={embedded?'ep-service-expanded':'kt-section'}><div className={embedded?'':'kt-container'}>{matching.map(s=>{
  const copy=serviceCommercialDetail[s.id];if(!copy)return null;
  const engineers=publishedEngineers.filter(e=>e.services.includes(s.id));
  return <article key={s.id} id={`${part==='planning'?'service-planning':'service-scope'}-${s.id}`} className={part==='planning'?'cv-service-planning':'cv-section-target'}>
   <h2>{s.title[locale]} — {part==='planning'?t('Planning and booking','준비와 예약'):t('Detailed service scope','상세 서비스 범위')}</h2>
   {part!=='planning'&&copy.sections.map((section,index)=>{const Icon=[Network,ClipboardCheck,Layers3,FileCheck2][index%4];return <section className="cv-panel" key={section.heading.en}><h3><Icon size={18} aria-hidden="true"/> {section.heading[locale]}</h3><p>{section.body[locale]}</p></section>;})}
   {part!=='capabilities'&&<>
   <section className="cv-panel"><h3>{t('Related IT services in South Korea','한국 관련 IT 서비스')}</h3><ul>{platformServices.filter(related=>related.slug!==slug&&['hands','datacenter','network','desktop'].includes(related.id)).map(related=><li key={related.id}><a href={localizedPath(locale,`services/${related.slug}`)}>{related.title[locale]}</a></li>)}</ul><p><a href={localizedPath(locale,'services/onsite-it-field-engineering')}>{t('Onsite IT support and engineer dispatch','현장 IT 지원 및 엔지니어 파견')}</a>{' · '}<a href={localizedPath(locale,'service-areas')}>{t('Service areas and visit planning','지원 지역과 방문 준비')}</a></p></section>
   <section className="cv-panel"><h3>{t('Booking and project support','예약과 프로젝트 지원')}</h3><div className="cv-actions"><a className="ep-button" href={`${localizedPath(locale,'book-engineer')}?service=${s.id}`}>{t('Book an Engineer','엔지니어 요청')}</a><a className="ep-button ep-button-light" href={`${localizedPath(locale,'get-quotation')}?service=${s.id}`}>{t('Get a Quotation','견적 요청')}</a></div><p><a href={localizedPath(locale,'pricing')}>{t('Pricing and calculator','요금과 계산기')}</a> · <a href={localizedPath(locale,'become-a-partner')}>{t('MSP and integrator partnerships','MSP 및 통합 업체 협업')}</a></p></section>
   {engineers.length>0&&<section className="cv-panel"><h3>{t('Relevant engineers','관련 엔지니어')}</h3><ul>{engineers.map(e=><li key={e.id}><a href={localizedPath(locale,`engineers/${e.id}`)}>{e.displayName} · {e.level} · {e.regions.join(', ')}</a></li>)}</ul></section>}
   <section className="cv-panel"><h3>{t('Service questions','서비스 질문')}</h3>{copy.faq.map(f=><details key={f.q.en}><summary>{f.q[locale]}</summary><p>{f.a[locale]}</p></details>)}</section></>}
  </article>;
 })}</div></section>;
}
