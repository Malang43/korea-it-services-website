import type {Engineer} from '@/lib/engineers';
import type {Locale} from '@/types/site';
import {engineerProjectScope} from './engineer-project-scope';
import {engineerLanguages,engineerRegion} from '@/lib/engineer-profile-content';

export function engineerFaq(e:Engineer,locale:Locale){
 const t=(en:string,ko:string)=>locale==='ko'?ko:en;
 const scope=engineerProjectScope[e.id];
 if(!scope)return [];
 const name=e.displayName,area=engineerRegion(e,locale);
 return [
  {q:t(`Which assignments suit ${name}'s technical scope?`,`${name} 엔지니어에게 어떤 프로젝트가 적합한가요?`),a:scope.suitability[locale]},
  {q:t(`What onsite responsibilities can I discuss with ${name}?`,`${name} 엔지니어와 어떤 현장 업무를 협의할 수 있나요?`),a:scope.responsibilities.map(item=>item[locale]).join(' ')},
  {q:t(`Which equipment is relevant to ${name}'s technical scope?`,`${name} 엔지니어의 업무 범위와 관련된 장비는 무엇인가요?`),a:scope.equipment.map(item=>item[locale]).join('; ')+t('. Confirm the actual models and required actions before booking.','. 예약 전에 실제 모델과 필요한 작업을 확인하세요.')},
  {q:t(`What technical brief should I prepare for ${name}?`,`${name} 엔지니어와 업무를 진행하려면 어떤 작업 정보를 준비해야 하나요?`),a:scope.preparation[locale]},
  {q:t(`Which working languages does ${name} use?`,`${name} 엔지니어의 업무 언어는 무엇인가요?`),a:engineerLanguages(e,locale)},
  {q:t(`Can I request ${name} for a site in ${area}?`,`${area} 현장에 ${name} 엔지니어를 요청할 수 있나요?`),a:t(`${area} is the listed primary service area. Include the site address and preferred window; attendance, travel and any additional coverage require confirmation.`,`등록된 주요 서비스 지역은 ${area}입니다. 현장 주소와 희망 시간을 알려 주세요. 방문 가능 여부, 출장 조건과 추가 지역 지원은 별도 확인이 필요합니다.`)},
  {q:t(`How can an international MSP coordinate work with ${name}?`,`해외 MSP는 ${name} 엔지니어와 어떻게 업무를 조율할 수 있나요?`),a:t(`Provide a remote technical contact, the customer-approved task sequence and acceptance checks. Match the local work to the technical scope above; the remote system owner retains change authority.`,`원격 기술 담당자, 고객이 승인한 작업 순서와 완료 확인 기준을 제공하세요. 위에 안내된 기술 범위에 맞춰 현장 업무를 정하고 시스템 변경 권한은 원격 시스템 담당자가 관리합니다.`)},
  {q:t(`How do I book ${name} and confirm the price?`,`${name} 엔지니어 예약과 요금은 어떻게 확인하나요?`),a:t(`Select Book This Engineer to include ${name} as your preference. The displayed rate is per engineer; the team confirms scope, availability, travel and the final quotation before the visit.`,`이 엔지니어 예약 버튼을 눌러 ${name} 엔지니어를 희망 담당자로 선택해 주세요. 표시 요금은 엔지니어 1명 기준이며 방문 전에 담당자가 업무 범위, 가능 일정, 출장 조건과 최종 견적을 확인합니다.`)},
 ];
}
