import { Network, Server, Monitor, Laptop, Radio, ScanLine, Cable, PanelsTopLeft, Wrench, ShieldCheck, ClipboardCheck, Router, HardDrive, PackageCheck, type LucideIcon } from "lucide-react";
import type { Locale } from "@/types/site";

type Node = [number, number, LucideIcon, string, string];
const diagrams: Record<string, {title:[string,string];nodes:Node[];links:[number,number][]}> = {
  field: {title:["A work order, carried through","작업 지시부터 현장 인수인계까지"],nodes:[[55,100,ClipboardCheck,"Work order","작업 지시"],[200,60,Wrench,"Onsite work","현장 작업"],[340,100,ShieldCheck,"Verification","결과 확인"]],links:[[0,1],[1,2]]},
  network: {title:["Connected infrastructure","연결된 네트워크 인프라"],nodes:[[60,95,Router,"Router","라우터"],[200,95,ShieldCheck,"Firewall","방화벽"],[335,45,Network,"Switch","스위치"],[335,155,Monitor,"Endpoint","단말"]],links:[[0,1],[1,2],[1,3]]},
  server: {title:["Inside the rack","랙 내부의 기술 지원"],nodes:[[80,50,Server,"Rack","서버 랙"],[80,155,HardDrive,"Hardware","하드웨어"],[290,100,ClipboardCheck,"Health checks","상태 확인"]],links:[[0,1],[0,2],[1,2]]},
  remote: {title:["Remote direction. Local hands.","원격 지시와 현장 실행"],nodes:[[65,100,Radio,"Remote team","원격팀"],[200,100,Wrench,"Local engineer","현장 엔지니어"],[340,100,Server,"Your equipment","고객 장비"]],links:[[0,1],[1,2]]},
  desktop: {title:["A connected workplace","연결된 업무 환경"],nodes:[[80,50,Laptop,"Laptop","노트북"],[80,155,Monitor,"Workstation","워크스테이션"],[290,100,Wrench,"Troubleshoot","문제 점검"]],links:[[0,2],[1,2]]},
  endpoint: {title:["The endpoint lifecycle","엔드포인트 수명 주기"],nodes:[[65,100,Laptop,"Prepare","준비"],[200,45,ShieldCheck,"Enroll","등록"],[335,100,Monitor,"Validate","검증"],[200,160,ClipboardCheck,"Handover","인수인계"]],links:[[0,1],[1,2],[2,3],[3,0]]},
  asset: {title:["An accountable equipment journey","기록이 남는 장비 이관"],nodes:[[65,60,ScanLine,"Inventory","목록 확인"],[200,100,PackageCheck,"Handling","장비 취급"],[335,60,ClipboardCheck,"Handover","인수인계"]],links:[[0,1],[1,2]]},
  cable: {title:["From port to port","포트에서 포트까지"],nodes:[[65,100,Server,"Patch panel","패치 패널"],[200,100,Cable,"Patch & label","패치 및 라벨"],[335,100,Network,"Verify links","링크 확인"]],links:[[0,1],[1,2]]},
  av: {title:["Meeting-room infrastructure","회의실 기술 인프라"],nodes:[[60,100,Laptop,"Source","입력 장치"],[200,100,PanelsTopLeft,"Room system","회의실 시스템"],[335,45,Monitor,"Display","화면"],[335,155,Radio,"Connectivity","연결 상태"]],links:[[0,1],[1,2],[1,3]]},
};
export function ServiceIllustration({kind,locale}:{kind:string;locale:Locale}) {
  const d=diagrams[kind]||diagrams.field, ko=locale==="ko";
  return <figure className="kt-service-illustration" data-diagram={kind}>
    <figcaption>{d.title[ko?1:0]}</figcaption>
    <svg viewBox="0 0 400 230" role="img" aria-label={d.title[ko?1:0]}>
      {d.links.map(([a,b],i)=>{const start=d.nodes[a],end=d.nodes[b];return <path key={i} className="kt-flow-line" d={`M${start[0]},${start[1]} L${end[0]},${end[1]}`} />;})}
      {d.nodes.map(([x,y,Icon,en,kr],i)=><g key={i}><rect x={x-25} y={y-25} width="50" height="50" rx="12"/><Icon x={x-12} y={y-12} width="24" height="24" strokeWidth={1.4}/><text x={x} y={y+47} textAnchor="middle">{ko?kr:en}</text></g>)}
    </svg>
    <span>{ko?"프로젝트 범위에 따라 작업 절차를 협의합니다.":"Illustrative workflow · Scope agreed per project"}</span>
  </figure>;
}
