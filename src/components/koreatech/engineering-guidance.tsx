import {engineeringGuidance} from '@/content/engineering-guidance';
import {serviceBuyerGuidance} from '@/content/service-buyer-guidance';
import {engineerProjectScope} from '@/content/engineer-project-scope';
import {publishedEngineers} from '@/lib/engineers';
import {engineerRegion} from '@/lib/engineer-profile-content';
import {localizedPath,getPage} from '@/lib/routes';
import {pricing} from '@/lib/pricing';
import type {Locale} from '@/types/site';

/** Server component: contextual links and answers are present without client JavaScript. */
export function EngineeringGuidance({slug,locale}:{slug:string;locale:Locale}){
 const key=slug.replace(/^services\//,''),existing=engineeringGuidance[key],buyer=slug.startsWith('services/')?serviceBuyerGuidance[key]:undefined;
 const content=existing||buyer;
 if(!content)return null;
 const ko=locale==='ko';
 return <section className="kt-section engineering-guidance" style={buyer?{contentVisibility:'auto',containIntrinsicBlockSize:'auto 1600px'}:undefined}><div className="kt-container">
  {existing?.engineers&&<div className="cv-panel">
   <h2>{ko?'업무 범위에 맞는 엔지니어 검토':'Match the assignment to an engineer'}</h2>
   <p>{ko?'아래 프로필의 업무 범위와 언어를 확인하세요. 개별 작업, 장비와 가능 일정은 배정 전에 확인합니다.':'Review the scope and working languages in these profiles. Individual tasks, equipment and availability are confirmed before assignment.'}</p>
   <ul>{existing.engineers.map(id=>{const engineer=publishedEngineers.find(e=>e.id===id);return engineer&&<li key={id}><a href={localizedPath(locale,`engineers/${id}`)}>{engineer.displayName} — {engineerProjectScope[id].focus[locale]}, {engineerRegion(engineer,locale)}</a></li>;})}</ul>
   <p><a href={localizedPath(locale,'engineers')}>{ko?'전체 엔지니어 프로필 비교':'Compare all engineer profiles'}</a></p>
  </div>}
  <div className="cv-panel"><h2>{ko?'현장 작업 준비와 기술 범위':'Preparing the technical assignment'}</h2>
   {[...(existing?.questions||[]),...(buyer?.questions||[])].map(({q,a})=><div key={q.en}><h3>{q[locale]}</h3><p>{a[locale]}</p></div>)}
   {buyer&&<nav aria-label={ko?'관련 업무와 기술 근거':'Related work and technical evidence'}><ul>{buyer.links.map(link=>{const page=getPage(link);return page&&<li key={link}><a href={localizedPath(locale,link)}>{page.title[locale]}</a></li>;})}</ul>{buyer.links.some(link=>link.startsWith('projects/'))&&<p>{ko?'프로젝트의 출처와 실제 작업 범위는 각 사례에서 확인하세요. 과거 개인 실무 경험은 회사 고객 계약을 의미하지 않습니다.':'Read each case for its attribution and actual scope. Prior professional engineering experience does not imply an Onsite IT Desk customer contract.'}</p>}</nav>}
   <p><a href={localizedPath(locale,'insights/onsite-project-checklist')}>{ko?'현장 프로젝트 준비 체크리스트':'Prepare an onsite project brief'}</a>{' · '}<a href={localizedPath(locale,'about')}>{ko?'Onsite IT Desk 운영 방식':'How Onsite IT Desk coordinates support'}</a></p>
  </div>
  {['services/onsite-it-field-engineering','services/microsoft-endpoint-support','services/structured-cabling-migration'].includes(slug)&&<div className="cv-panel">
   <h2>{ko?'요금과 엔지니어 요청':'Pricing and engineer requests'}</h2>
   <p>{ko
    ? `표준 인건비는 엔지니어 1명당 시간당 L1 USD ${pricing.engineerHourly.L1}, L2 USD ${pricing.engineerHourly.L2}, L3 USD ${pricing.engineerHourly.L3}입니다. 적용 출장비는 현장 방문당 최대 USD ${pricing.travelMaximumPerSiteVisit}이며 작업 시간, 자재, 전문 작업 비용과 최종 금액은 견적에서 확인합니다.`
    : `Standard labour is L1 USD ${pricing.engineerHourly.L1}, L2 USD ${pricing.engineerHourly.L2} and L3 USD ${pricing.engineerHourly.L3} per hour per engineer. Applicable travel is capped at USD ${pricing.travelMaximumPerSiteVisit} per site visit. Hours, materials, specialist fees and the final total are confirmed in the quotation.`}</p>
   <p>{ko?'현장 주소, 장비, 업무 언어, 희망 시간과 원격 기술 담당자를 알려 주세요. 업무 범위, 출입 조건과 엔지니어 가능 일정을 확인한 후 예약이 확정됩니다.':'Share the site address, equipment, working language, preferred window and remote technical contact. Booking requires confirmation of scope, site access and engineer availability.'}</p>
   <p><a href={localizedPath(locale,'book-engineer')}>{ko?'엔지니어 요청':'Request an engineer'}</a>{' · '}<a href={localizedPath(locale,'get-quotation')}>{ko?'작업 견적 요청':'Request a project quotation'}</a>{' · '}<a href={localizedPath(locale,'pricing')}>{ko?'요금 계산기':'Pricing calculator'}</a></p>
   <p><a href={localizedPath(locale,slug==='services/microsoft-endpoint-support'?'services/desktop-euc-support':slug==='services/structured-cabling-migration'?'services/network-infrastructure':'services/remote-smart-hands')}>{ko?'관련 현장 지원 서비스':'Related onsite support service'}</a>{' · '}<a href={localizedPath(locale,'service-areas')}>{ko?'지원 지역과 방문 조건':'Service areas and visit conditions'}</a></p>
  </div>}
 </div></section>;
}
