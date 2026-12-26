import type {ServiceProfile} from './platform-catalog';
const skillLabels: Record<string,string>={"Network support":"\uB124\uD2B8\uC6CC\uD06C \uC9C0\uC6D0","Reimaging":"재이미징","Desktop troubleshooting":"데스크톱 문제 점검","Routers & switches":"라우터 및 스위치","Firewall support":"방화벽 지원","Server support":"서버 지원","Hardware diagnostics":"하드웨어 진단","Rack installation":"랙 설치","Service desk support":"서비스 데스크 지원","Device checks":"장치 점검","Asset records":"자산 기록","Rack & stack":"랙 장착 및 배치","Cable labeling":"케이블 라벨링","Equipment handover":"장비 인수인계","Fiber connectivity":"광 연결","Structured cabling":"구조화 배선","Circuit migration":"회선 마이그레이션","Infrastructure diagnostics":"인프라 진단","Change coordination":"변경 작업 조율","Meeting-room assessment":"회의실 현황 평가","AV equipment checks":"AV 장비 점검","Technical documentation":"기술 문서 작성","Asset identification":"자산 식별","Equipment inventory":"장비 목록","Handover records":"인수인계 기록"};
export function localizedSkill(skill:string,locale:"en"|"ko"){return locale==="ko"?skillLabels[skill]||skill:skill;}
export function profileHref(profile: ServiceProfile, locale: "en" | "ko") {
  const q = new URLSearchParams({
    [profile.kind === "role" ? "requestedRole" : "preferredEngineer"]:
      profile.id,
    level: profile.level,
    city: profile.region,
    technical: profile.skills.join(", "),
    service: bookingServiceFor(profile.category),
  });
  return `${locale === "ko" ? "/ko" : ""}/book-engineer/?${q}`;
}
export function bookingServiceFor(category:string){return ({hands:"Network Smart Hands",rack:"Rack & Stack",network:"Network Installation",datacenter:"Data Center Support",desktop:"Desktop Support",workplace:"AV & Workplace Technology",retirement:"IT Asset Decommissioning & Secure Disposal",supply:"IT Equipment Supply & Fiber Optics"} as Record<string,string>)[category]||"Other Enterprise IT Services";}
