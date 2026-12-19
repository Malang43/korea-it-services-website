import {WhatsAppIcon} from './emergency-support';
import {ArrowUpRight,Mail,MapPin} from 'lucide-react';
import {BrandMark} from './brand-mark';
import type {Locale} from '@/types/site';
import {localizedPath} from '@/lib/routes';
import {platformServices} from '@/lib/platform-catalog';
import type {PlatformContacts} from './platform-ui';
import {SocialLinks} from './social-links';
import {BusinessVerification} from './business-verification';
export function PlatformFooter({locale,contacts={}}:{locale:Locale;contacts?:PlatformContacts}){
 const ko=locale==='ko',t=(en:string,kr:string)=>ko?kr:en;
 return <footer className="ep-footer" id="contact"><div className="ep-footer-details">
  <div><a className="ep-brand" href={localizedPath(locale)}><BrandMark/><span>ONSITE IT <b>DESK</b></span></a><p>{t('Onsite engineering and local IT support for enterprises, international MSPs and technology teams in South Korea.','한국 기업, 해외 MSP와 기술팀을 위한 현장 엔지니어링 및 IT 지원.')}</p><p>{t('Registered business: Onsite IT Support','등록 상호: 온사이트 아이티 서포트')}<br/>{t('Business registration','사업자등록번호')}: 477-76-00656</p><SocialLinks contacts={contacts}/></div>
  <nav aria-label={t('Footer services','하단 서비스')}><h3>{t('Services','서비스')}</h3>{platformServices.map(service=><a key={service.id} href={localizedPath(locale,`services/${service.slug}`)+(service.id==='rack'?'#rack-and-stack':'')}>{service.title[locale]}</a>)}</nav>
  <nav aria-label={t('Footer company links','하단 회사 안내')}><h3>{t('Company','회사 안내')}</h3>{[['engineers',t('Our engineers','엔지니어 소개')],['pricing',t('Pricing','요금')],['service-areas',t('Service locations','서비스 지역')],['about',t('About Onsite IT Desk','회사 소개')],['blog',t('Resources','자료')],['become-a-partner',t('Partnerships','파트너십')],['capability-statement',t('Capabilities','기술 역량')]].map(([slug,label])=><a key={slug} href={localizedPath(locale,slug)}>{label}</a>)}</nav>
  <div><h3>{t('Contact','연락처')}</h3><p className="footer-availability">{t('Requests accepted 24/7 · Support requests','24시간 연중무휴 · 지원 요청 접수')}</p><p><MapPin size={16} aria-hidden="true"/> {t('Seoul, South Korea','대한민국 서울')}</p><a className="ep-email" href="mailto:info@onsiteitdesk.com"><Mail size={17} aria-hidden="true"/> info@onsiteitdesk.com</a>{contacts.phone&&<a href={`tel:${contacts.phone}`}>{contacts.phone}</a>}{contacts.whatsappUrl&&<a href={contacts.whatsappUrl} className="whatsapp-button"><WhatsAppIcon/>WhatsApp <ArrowUpRight size={15} aria-hidden="true"/></a>}<p>{t('Dispatch and response times subject to confirmation.','출동 및 응답 시간은 별도 확인 후 안내합니다.')}</p><p><a href={localizedPath(locale,'contact')}>{t('Contact our team','팀에 문의하기')}</a></p><a href={localizedPath(locale,'get-quotation')}>{t('Request a quotation','견적 요청')}</a><p><a href={localizedPath(locale,'book-engineer')}>{t('Book an engineer','엔지니어 예약')}</a></p></div>
 </div><BusinessVerification locale={locale}/><div className="ep-footer-bottom"><span>© {new Date().getUTCFullYear()} Onsite IT Desk</span><nav aria-label={t('Legal links','법적 안내')}><a href={localizedPath(locale,'privacy')}>{t('Privacy policy','개인정보 안내')}</a></nav></div></footer>;
}
