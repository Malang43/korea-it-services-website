import {Clock3, Mail, Phone} from 'lucide-react';
import type {Locale} from '@/types/site';
import {localizedPath} from '@/lib/routes';
import {WhatsAppIcon} from './contact-icons';
export {WhatsAppIcon} from './contact-icons';
export function EmergencySupport({locale}:{locale:Locale}){
 const t=(en:string,ko:string)=>locale==='ko'?ko:en;
 return <section className="emergency-support" aria-label={t('Emergency IT support','긴급 IT 지원')}><div className="emergency-inner"><div><span className="emergency-eyebrow"><Clock3 size={18}/>{t('Requests accepted 24/7','24시간 연중무휴 접수')}</span><h2>{t('24/7 Emergency IT Support in South Korea','대한민국 24시간 긴급 IT 지원')}</h2><p>{t('Request assistance for urgent server failures, network outages, hardware incidents and onsite technical problems. Send your location and a brief description.','긴급 IT 문제가 있나요? 현장 위치와 문제 내용을 알려 주세요. 지원 요청은 24시간 접수하며, 엔지니어 출동 및 응답 시간은 별도 확인 후 안내합니다.')}</p><p className="emergency-availability">{t("Support requests are accepted 24/7. Engineer availability, dispatch and response times are subject to confirmation.","지원 요청은 연중무휴 24시간 접수합니다. 엔지니어 가용 여부, 출동 및 응답 시간은 별도 확인이 필요합니다.")}</p><a className="emergency-phone" href="tel:+821064920015"><Phone size={18}/><span>{t("Call Now","지금 전화하기")} | +82 10-6492-0015</span></a></div><div className="emergency-actions"><a className="ep-button whatsapp-button" href="https://wa.me/821064920015"><WhatsAppIcon/>{t('Contact on WhatsApp','WhatsApp으로 문의')}</a><a className="emergency-email" href="mailto:info@onsiteitdesk.com"><Mail size={18}/>info@onsiteitdesk.com</a><div><a href={localizedPath(locale,'book-engineer')}>{t('Book an Engineer','엔지니어 예약')}</a><a href={localizedPath(locale,'get-quotation')}>{t('Request a Quotation','견적 요청')}</a></div></div></div></section>;
}
