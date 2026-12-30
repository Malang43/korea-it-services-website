import {Clock3, Phone, ArrowUpRight} from 'lucide-react';
import type {Locale} from '@/types/site';
import {localizedPath} from '@/lib/routes';
import {WhatsAppIcon} from './contact-icons';
import '@/app/home-simplification.css';
export {WhatsAppIcon} from './contact-icons';
export function EmergencySupport({locale}:{locale:Locale}){
 const t=(en:string,ko:string)=>locale==='ko'?ko:en;
 return <section className="emergency-support" aria-label={t('Emergency IT support','긴급 IT 지원')}><div className="emergency-inner">
 <div><span className="emergency-eyebrow"><Clock3 size={18}/>{t('Requests accepted 24/7','24시간 연중무휴 접수')}</span><h2>{t('24/7 Emergency IT Support','24시간 긴급 IT 지원')}</h2><p>{t('Network outages. Server failures. Critical hardware incidents. Send your site location and a brief description.','네트워크 장애, 서버 고장 및 중요 하드웨어 장애. 현장 위치와 간단한 문제 설명을 보내 주세요.')}</p><a className="emergency-phone" href="tel:+821064920015"><Phone size={20}/><span>+82 10-6492-0015</span></a></div>
 <div className="emergency-actions"><a className="ep-button whatsapp-button" href="https://wa.me/821064920015"><WhatsAppIcon/>{t('Contact on WhatsApp','WhatsApp으로 문의')}</a><a className="ep-button emergency-request" href={localizedPath(locale,'book-engineer')}>{t('Request assistance','긴급 지원 요청')}<ArrowUpRight size={17}/></a></div>
 <p className="emergency-availability">{t('Requests accepted 24/7. Engineer availability, dispatch and response times require confirmation.','요청은 24시간 접수합니다. 엔지니어 가용 여부, 출동 및 응답 시간은 별도 확인이 필요합니다.')}</p>
 </div></section>;
}
