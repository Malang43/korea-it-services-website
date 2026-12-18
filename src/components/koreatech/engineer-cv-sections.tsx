import Image from 'next/image';
import type { Engineer } from '@/lib/engineers';
import { approvedValue, approvedValues, proficiencyLabels } from '@/lib/engineer-cv';
import {engineerPresentation,type EngineerPresentation} from '@/lib/engineer-presentation';
import { localizedSkill } from '@/lib/platform-catalog';
import {engineerSkillDetails} from '@/content/engineer-skill-details';
import type { Locale } from '@/types/site';
import {engineerFaq} from '@/content/engineer-faq';
import { engineerProjectScope } from '@/content/engineer-project-scope';
import {UserRound,Network} from 'lucide-react';

export function EngineerCvSections({engineer:e,locale,presentation}:{engineer:Engineer;locale:Locale;presentation?:EngineerPresentation}) {
 const model=presentation||engineerPresentation(e),cv=model.cv,ko=locale==='ko';
 const summary=model.summary;
 const scope=engineerProjectScope[e.id];
 const technologies=approvedValues(cv?.technologies),experience=approvedValues(cv?.experience),projects=approvedValues(cv?.projects),qualifications=approvedValues(cv?.qualifications),groups=approvedValues(cv?.skillGroups);
 const categories=Object.entries(e.skills.reduce<Record<string,string[]>>((result,skill)=>{const category=engineerSkillDetails[skill]?.category[locale]||(ko?'기술 지원':'Technical support');(result[category]??=[]).push(skill);return result;},{}));
 return <>
  <section className="cv-panel"><h2><UserRound size={19} aria-hidden="true"/> {ko?'엔지니어 소개':'About the Engineer'}</h2>{summary?.[locale].map(p=><p key={p}>{p}</p>)}</section>
  <section className="cv-panel"><h2><Network size={19} aria-hidden="true"/> {ko?'기술 전문 분야':'Technical expertise'}</h2>
   <div className="cv-grid">{categories.map(([category,skills])=><section className="pro-skill-group" key={category}><h3>{category}</h3><div className="pro-skill-items">{skills.map(skill=><div className="pro-skill-item" key={skill}><h4 className="cv-skill-badge">{localizedSkill(skill,locale)}</h4>{engineerSkillDetails[skill]&&<p>{engineerSkillDetails[skill].detail[locale]}</p>}</div>)}</div></section>)}</div>
   {groups.map(group=><div key={group.heading.en}><h3>{group.heading[locale]}</h3><ul>{group.skills.map(s=><li key={s.en}>{s[locale]}</li>)}</ul></div>)}
  </section>
  {scope&&<>
   <section className="cv-panel profile-responsibilities"><h2>{ko?'현장 업무와 결과 기록':'Onsite responsibilities and handover'}</h2><p>{ko?'방문 전에 필요한 조치, 고객 측 승인 권한과 완료 확인 기준을 협의합니다.':'Agree the required actions, customer permissions and acceptance checks before the visit.'}</p><ul>{scope.responsibilities.map(item=><li key={item.en}>{item[locale]}</li>)}</ul></section>
   <section className="cv-panel profile-equipment"><h2>{ko?'관련 장비와 작업 자료':'Relevant equipment and working materials'}</h2><ul>{scope.equipment.map(item=><li key={item.en}>{item[locale]}</li>)}</ul><h3>{ko?'업무 요청 전 준비':'Prepare the technical brief'}</h3><p>{scope.preparation[locale]}</p></section>
  </>}
  {technologies.length>0&&<section className="cv-panel"><h2>{ko?'지원 기술 플랫폼':'Supported technologies'}</h2><ul className="cv-chips">{technologies.map(s=><li key={s}>{s}</li>)}</ul></section>}
  {experience.length>0&&<section className="cv-panel"><h2>{ko?'전문 경력':'Professional experience'}</h2><ol className="cv-timeline">{experience.map((x,i)=><li key={i}><h3>{x.title[locale]}</h3>{x.employer&&<p>{x.employer[locale]}</p>}<p>{x.period[locale]}</p><p>{x.environment[locale]}</p><ul>{x.responsibilities.map(p=><li key={p.en}>{p[locale]}</li>)}</ul><p>{x.technologies.join(' · ')}</p>{x.achievements.map(p=><p key={p.en}>{p[locale]}</p>)}</li>)}</ol></section>}
  {projects.length>0&&<section className="cv-panel"><h2>{ko?'프로젝트 경험':'Project experience'}</h2>{projects.map((x,i)=><article key={i}><h3>{x.title[locale]}</h3>{x.customer&&<p>{x.customer[locale]}</p>}<p>{x.industry[locale]} · {x.location[locale]}</p><p>{x.scope[locale]}</p><h4>{ko?'담당 업무':'Responsibilities'}</h4><ul>{x.responsibilities.map(p=><li key={p.en}>{p[locale]}</li>)}</ul><p>{x.technologies.join(' · ')}</p><ul className="cv-chips">{x.keywords.map(p=><li key={p.en}>{p[locale]}</li>)}</ul><h4>{ko?'결과물':'Deliverables'}</h4><ul>{x.deliverables.map(p=><li key={p.en}>{p[locale]}</li>)}</ul>{x.outcomes.length>0&&<><h4>{ko?'확인된 결과':'Verified outcomes'}</h4>{x.outcomes.map(p=><p key={p.en}>{p[locale]}</p>)}</>}{x.photographs.filter(p=>/^\/images\/[a-zA-Z0-9/_-]+\.(webp|png|jpg|jpeg)$/.test(p.src)).map(p=><Image key={p.src} src={p.src} alt={p.alt[locale]} width={640} height={400} sizes="(max-width:760px) 90vw, 640px" style={{maxWidth:'100%',height:'auto'}}/>)}</article>)}</section>}
  {(qualifications.length>0||e.credentialsVerified&&e.certifications.length>0)&&<section className="cv-panel"><h2>{ko?'전문 자격':'Professional qualifications'}</h2><ul>{qualifications.map(q=><li key={q.en}>{q[locale]}</li>)}{e.credentialsVerified&&e.certifications.map(q=><li key={q}>{q}</li>)}</ul></section>}
  <section className="cv-panel cv-engineer-faq"><h2>{ko?'엔지니어에게 자주 묻는 질문':'Engineer questions'}</h2>{engineerFaq(e,locale).map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
 </>;
}
export function EngineerLanguage({engineer:e,locale,presentation,compact=false}:{engineer:Engineer;locale:Locale;presentation?:EngineerPresentation;compact?:boolean}) {
 const cv=(presentation||engineerPresentation(e)).cv;
 const languages=[...e.languages].sort((a,b)=>Number(approvedValue(cv?.proficiency?.[b as 'English'|'Korean'])==='native')-Number(approvedValue(cv?.proficiency?.[a as 'English'|'Korean'])==='native'));
 return <div className={compact?'mc-language-top':'cv-language'}>{!compact&&<h3>{locale==='ko'?'업무 언어':'Working languages'}</h3>}<ul className="cv-chips">{languages.map(language=>{const level=approvedValue(cv?.proficiency?.[language as 'English'|'Korean']);return <li key={language} data-proficiency={level==='expert'?'advanced':level}>{locale==='ko'?({English:'영어',Korean:'한국어'}[language]||language):language}{level&&proficiencyLabels[level]?` — ${proficiencyLabels[level][locale]}`:''}</li>;})}</ul>{!compact&&approvedValues(cv?.languageQualifications).map(q=><p key={q.en}>{q[locale]}</p>)}</div>;
}
