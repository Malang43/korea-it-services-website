import {engineeringGuidance} from '@/content/engineering-guidance';
import {engineerProjectScope} from '@/content/engineer-project-scope';
import {publishedEngineers} from '@/lib/engineers';
import {engineerRegion} from '@/lib/engineer-profile-content';
import {localizedPath} from '@/lib/routes';
import type {Locale} from '@/types/site';

/** Server component: contextual links and answers are present without client JavaScript. */
export function EngineeringGuidance({slug,locale}:{slug:string;locale:Locale}){
 const content=engineeringGuidance[slug.replace(/^services\//,'')];
 if(!content)return null;
 const ko=locale==='ko';
 return <section className="kt-section engineering-guidance"><div className="kt-container">
  {content.engineers&&<div className="cv-panel">
   <h2>{ko?'업무 범위에 맞는 엔지니어 검토':'Match the assignment to an engineer'}</h2>
   <p>{ko?'아래 프로필의 업무 범위와 언어를 확인하세요. 개별 작업, 장비와 가능 일정은 배정 전에 확인합니다.':'Review the scope and working languages in these profiles. Individual tasks, equipment and availability are confirmed before assignment.'}</p>
   <ul>{content.engineers.map(id=>{const engineer=publishedEngineers.find(e=>e.id===id);return engineer&&<li key={id}><a href={localizedPath(locale,`engineers/${id}`)}>{engineer.displayName} — {engineerProjectScope[id].focus[locale]}, {engineerRegion(engineer,locale)}</a></li>;})}</ul>
   <p><a href={localizedPath(locale,'engineers')}>{ko?'전체 엔지니어 프로필 비교':'Compare all engineer profiles'}</a></p>
  </div>}
  <div className="cv-panel"><h2>{ko?'현장 작업 준비와 기술 범위':'Preparing the technical assignment'}</h2>
   {content.questions.map(({q,a})=><div key={q.en}><h3>{q[locale]}</h3><p>{a[locale]}</p></div>)}
   <p><a href={localizedPath(locale,'insights/onsite-project-checklist')}>{ko?'현장 프로젝트 준비 체크리스트':'Prepare an onsite project brief'}</a>{' · '}<a href={localizedPath(locale,'about')}>{ko?'Onsite IT Desk 운영 방식':'How Onsite IT Desk coordinates support'}</a></p>
  </div>
 </div></section>;
}
