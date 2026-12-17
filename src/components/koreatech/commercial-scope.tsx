import { commercialCopy } from '@/content/commercial-copy';
import type { Locale } from '@/types/site';
import {localizedPath} from '@/lib/routes';
export function CommercialScope({slug,locale}:{slug:string;locale:Locale}){
  const key=slug.replace(/^services\//,''),copy=commercialCopy[key];if(!copy)return null;
  return <section className="kt-section commercial-scope"><div className="kt-container"><span className="ep-kicker">{locale==='ko'?'현장 방문 전 준비':'READY FOR YOUR SITE VISIT'}</span><h2>{locale==='ko'?'지원 범위와 요청 준비':'Scope and booking preparation'}</h2><p>{copy[locale]}</p><div className="ep-actions"><a className="ep-button" href={localizedPath(locale,'book-engineer')}>{locale==='ko'?'엔지니어 예약':'Book an Engineer'}</a><a className="ep-text-link" href={localizedPath(locale,'get-quotation')}>{locale==='ko'?'견적 요청':'Request a Quotation'} →</a></div></div></section>;
}
