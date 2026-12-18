import type { Locale } from '@/types/site';
export type Bilingual = Record<Locale, string>;
export type Proficiency = 'native' | 'expert' | 'full-professional' | 'professional-working' | 'advanced' | 'intermediate' | 'conversational' | 'basic';
export interface ApprovedFact<T> { verified: boolean; publicationApproved: boolean; value: T }
export interface ExperienceEntry { employer?: Bilingual; title: Bilingual; period: Bilingual; responsibilities: Bilingual[]; environment: Bilingual; technologies: string[]; achievements: Bilingual[] }
export interface ProjectEntry { title: Bilingual; customer?: Bilingual; industry: Bilingual; location: Bilingual; scope: Bilingual; responsibilities: Bilingual[]; technologies: string[]; keywords: Bilingual[]; deliverables: Bilingual[]; outcomes: Bilingual[]; photographs: {src: string; alt: Bilingual}[] }
export interface EngineerCv {
  proficiency?: Partial<Record<'English' | 'Korean', ApprovedFact<Proficiency>>>;
  languageQualifications?: ApprovedFact<Bilingual>[];
  experience?: ApprovedFact<ExperienceEntry>[];
  projects?: ApprovedFact<ProjectEntry>[];
  technologies?: ApprovedFact<string>[];
  qualifications?: ApprovedFact<Bilingual>[];
  skillGroups?: ApprovedFact<{heading: Bilingual; skills: Bilingual[]}>[];
}
export function approvedValue<T>(fact?: ApprovedFact<T>): T | undefined { return fact?.verified === true && fact.publicationApproved === true ? fact.value : undefined; }
export function approvedValues<T>(facts?: ApprovedFact<T>[]): T[] { return (facts || []).flatMap(f => { const value = approvedValue(f); return value === undefined ? [] : [value]; }); }
export const proficiencyLabels: Record<Proficiency, Bilingual> = {
 'full-professional':{en:'Full Professional Proficiency',ko:'완전한 전문 업무 능력'},
 'professional-working':{en:'Professional Working Proficiency',ko:'전문 업무 수행 능력'},
 advanced:{en:'Advanced Professional',ko:'고급 업무 수준'},
 native:{en:'Native',ko:'모국어'},expert:{en:'Expert',ko:'전문가 수준'},intermediate:{en:'Intermediate',ko:'중급'},conversational:{en:'Conversational',ko:'일상 회화 가능'},basic:{en:'Basic',ko:'기초'}
};
/** Public configuration only. Never put unapproved personal records in this module. */
export const engineerCv: Readonly<Record<string, EngineerCv>> = {
 // Owner-confirmed in the Phase 2 source-update brief, 17 December 2026.
 'oit-f8b2a288be87':{proficiency:{English:{verified:true,publicationApproved:true,value:'native'},Korean:{verified:true,publicationApproved:true,value:'expert'}}},
 'oit-188e7c63f710':{proficiency:{Korean:{verified:true,publicationApproved:true,value:'native'},English:{verified:true,publicationApproved:true,value:'expert'}}}
};
