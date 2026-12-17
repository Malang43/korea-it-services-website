import type {Engineer} from '@/lib/engineers';
import type {Locale} from '@/types/site';
import {engineerCv,approvedValue,proficiencyLabels} from '@/lib/engineer-cv';
export function engineerFaq(e:Engineer,locale:Locale){
 const t=(en:string,ko:string)=>locale==='ko'?ko:en;
 const languages=e.languages.map(l=>{const p=approvedValue(engineerCv[e.id]?.proficiency?.[l as 'English'|'Korean']);return (locale==='ko'?({English:'영어',Korean:'한국어'}[l]||l):l)+(p?` — ${proficiencyLabels[p][locale]}`:'');}).join(', ');
 return [
 {q:t(`Can I book ${e.displayName} for English-speaking IT support in ${e.regions[0]}?`,`${e.regions[0]}에서 ${e.displayName}의 영어 IT 지원을 요청할 수 있나요?`),a:t(`Yes. ${e.displayName} lists English as a working language. Select this engineer in your request so the team can confirm the task and schedule.`,`네. ${e.displayName}의 업무 언어에 영어가 포함됩니다. 요청에서 엔지니어를 선택하면 담당자가 업무와 일정을 확인합니다.`)},
 {q:t(`What technical work is relevant to ${e.displayName}'s ${e.level} role?`,`${e.displayName}의 ${e.level} 역할에는 어떤 기술 업무가 적합한가요?`),a:t(`${e.skills.join(', ')} are the core skill areas. Discuss the equipment and project objective to match this specialization to your assignment.`,`주요 기술 분야는 프로필의 분류별 기술에서 확인할 수 있습니다. 장비와 프로젝트 목표에 맞는 역할을 협의하세요.`)},
 {q:t(`How can I request ${e.displayName} for a project?`,`${e.displayName} 엔지니어는 어떻게 요청하나요?`),a:t(`Choose Book This Engineer to include ${e.displayName} as your preference. Our team confirms the task, schedule and quotation.`,`이 엔지니어 예약을 선택하면 ${e.displayName} 선호 정보가 전달됩니다. 담당자가 업무, 일정과 견적을 확인합니다.`)},
 {q:t(`What does ${e.displayName} specialize in?`,`${e.displayName}의 전문 분야는 무엇인가요?`),a:t(`${e.displayName}'s role is ${e.title}. The technical skill categories above describe the profile's focus.`,`${e.displayName}의 역할은 ${e.titleKo||e.title}입니다. 위 기술 분류에서 주요 분야를 확인할 수 있습니다.`)},
 {q:t(`Which languages does ${e.displayName} use?`,`${e.displayName}은 어떤 언어를 사용하나요?`),a:languages},
 {q:t(`Where is ${e.displayName}'s primary service location?`,`${e.displayName}의 주요 서비스 지역은 어디인가요?`),a:t(`${e.regions.join(', ')}. Other site requests are reviewed for travel and availability.`,`${e.regions.join(', ')}입니다. 다른 현장은 이동 조건과 일정에 따라 검토합니다.`)},
 {q:t(`Can an international MSP request ${e.displayName}?`,`해외 MSP도 ${e.displayName}을 요청할 수 있나요?`),a:t('Yes. Include your remote technical contact and the local task so we can coordinate the assignment.','네. 원격 기술 담당자와 현장 업무를 알려 주시면 배정을 조율합니다.')},
 {q:t(`What should I include in a request for ${e.displayName}?`,`${e.displayName} 요청 시 어떤 정보가 필요한가요?`),a:t('Share equipment models, the site address, project objectives and preferred window. The booking section shows the rate basis.','장비 모델, 주소, 프로젝트 목표와 희망 시간을 알려 주세요. 요금 기준은 예약 안내에서 확인할 수 있습니다.')}
 ];
}
