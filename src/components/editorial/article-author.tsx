import type {Locale} from '@/types/site';
export function ArticleAuthor({name,updatedAt,locale}:{name:string;updatedAt?:string;locale:Locale}){
 const ko=locale==='ko',organization=['Onsite IT Desk','Onsite IT Desk Editorial','Onsite IT Support'].includes(name);
 return <aside className="cv-panel" aria-label={ko?'작성자 및 수정 정보':'Author and update information'}><h2>{ko?'작성자':'About the author'}</h2><p>{name}</p>{organization&&<p>{ko?'Onsite IT Desk는 한국 현장 IT 지원과 엔지니어 예약에 관한 실무 자료를 제공합니다. 서비스 범위, 장비 준비와 비용 계획을 돕는 기업 명의 자료입니다.':'Onsite IT Desk publishes practical resources about onsite IT support and engineer booking in South Korea, covering service scope, equipment preparation and cost planning.'}</p>}{updatedAt&&<p>{ko?'최종 수정':'Last updated'}: <time dateTime={updatedAt}>{new Intl.DateTimeFormat(ko?'ko-KR':'en-GB',{dateStyle:'long',timeZone:'Asia/Seoul'}).format(new Date(updatedAt))}</time></p>}</aside>;
}
