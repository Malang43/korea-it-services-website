import {Clock3, Mail, Phone} from 'lucide-react';
import type {Locale} from '@/types/site';
import {localizedPath} from '@/lib/routes';
export function WhatsAppIcon({size=21}:{size?:number}){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M8.2 7.5c-.7.4-.9 1.1-.5 2.2.8 2.5 3.1 4.8 5.6 5.5 1 .3 1.8 0 2.2-.7l.4-1-2.4-1.2-.9 1c-1.4-.6-2.5-1.7-3.1-3.1l.9-.8-1.1-2.3Z"/></svg>;
}
export function EmergencySupport({locale}:{locale:Locale}){
 const t=(en:string,ko:string)=>locale==='ko'?ko:en;
 return <section className="emergency-support" aria-label={t('Emergency IT support','긴급 IT 지원')}><div className="emergency-inner"><div><span className="emergency-eyebrow"><Clock3 size={18}/>{t('Requests accepted 24/7','24시간 연중무휴 접수')}</span><h2>{t('24/7 IT Support Request Intake','24시간 IT 지원 요청 접수')}</h2><p>{t('Urgent IT issue? Send your location and a brief description. We accept support requests around the clock. Engineer dispatch and response times are subject to confirmation.','긴급 IT 문제가 있나요? 현장 위치와 문제 내용을 알려 주세요. 지원 요청은 24시간 접수하며, 엔지니어 출동 및 응답 시간은 별도 확인 후 안내합니다.')}</p><a className="emergency-phone" href="tel:+821064920015"><Phone size={18}/>+82 10-6492-0015</a></div><div className="emergency-actions"><a className="ep-button whatsapp-button" href="https://wa.me/821064920015"><WhatsAppIcon/>{t('Contact on WhatsApp','WhatsApp으로 문의')}</a><a className="emergency-email" href="mailto:info@onsiteitdesk.com"><Mail size={18}/>info@onsiteitdesk.com</a><div><a href={localizedPath(locale,'book-engineer')}>{t('Book an Engineer','엔지니어 예약')}</a><a href={localizedPath(locale,'get-quotation')}>{t('Request a Quotation','견적 요청')}</a></div></div></div></section>;
}
