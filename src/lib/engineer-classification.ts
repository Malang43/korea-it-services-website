import type {Locale} from '@/types/site';
/** Internal service tiers, not SFIA levels or certifications. Individual roles/rates are separate. */
export function engineerClassification(level:string,locale:Locale){
 const labels:Record<string,Record<Locale,string>>={L1:{en:'IT Support Engineer',ko:'IT 지원 엔지니어'},L2:{en:'Technical Specialist',ko:'기술 전문가'},L3:{en:'Senior Technical Specialist',ko:'선임 기술 전문가'}};
 return `${level} — ${labels[level]?.[locale]||level}`;
}
