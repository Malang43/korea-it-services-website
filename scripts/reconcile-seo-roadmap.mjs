import fs from 'node:fs';
import routes from './audit-routes.cjs';
const rows=JSON.parse(fs.readFileSync('verification/seo-2026-12-15/roadmap.json','utf8'));
const articles=JSON.parse(fs.readFileSync('content/articles.json','utf8'));
const byCluster={
 'Homepage':'', 'Field support':'services/onsite-it-field-engineering', 'Rack and stack':'services/server-data-center', Networking:'services/network-infrastructure', 'Data center':'services/server-data-center', 'Desktop and EUC':'services/desktop-euc-support', 'AV and workplace':'services/av-workplace-technology', 'IT asset lifecycle':'services/it-asset-lifecycle', 'Procurement and fiber':'services/it-equipment-supply-fiber-optics', Locations:'service-areas', Solutions:'industries/enterprise-organizations',
};
const specific={3:'services/remote-smart-hands',4:'services/remote-smart-hands',7:'services/remote-smart-hands',29:'services/microsoft-endpoint-support',30:'services/microsoft-endpoint-support',31:'services/desktop-euc-support',62:'industries/managed-service-providers',63:'industries/international-it-vendors',65:'industries/enterprise-organizations',70:'industries/system-integrators',71:'industries/data-center-operators',72:'blog/onsite-it-support-cost-south-korea',73:'blog/l1-l2-l3-it-support-engineers',74:'insights/smart-hands-vs-remote-hands',75:'blog/how-to-book-it-engineer-south-korea',76:'pricing',77:'insights/rack-and-stack-readiness',78:'insights/network-change-readiness',79:'insights/onsite-project-checklist',80:'services/server-data-center',81:'insights/onsite-project-checklist',82:'insights/onsite-project-checklist',83:'blog/it-procurement-shipping-south-korea',88:'services/it-asset-lifecycle',89:'services/it-asset-lifecycle',90:'services/it-asset-lifecycle',91:'blog/global-msp-local-it-partner-korea',92:'services/desktop-euc-support',93:'blog/english-speaking-it-engineer-seoul',94:'blog/it-procurement-shipping-south-korea',95:'services',96:'service-areas',97:'engineers',98:'pricing',99:'contact',100:'industries/managed-service-providers'};
const gated=new Set([27,30,39,40,42,64,66,67,68,69,84,85,86,87,89]);
const csv=rows=>'\uFEFF'+rows.map(r=>r.map(v=>`"${String(v??'').replaceAll('"','""')}"`).join(',')).join('\r\n')+'\r\n';
const mappings=[];
for(const row of rows.slice(1)) {
 const id=Number(row[0]), proposed=new URL(row[2]).pathname.replace(/^\/|\/$/g,'');
 const exact=routes.some(p=>p.slug===proposed);
 let target=exact?proposed:specific[id]??byCluster[row[1]];
 const status=gated.has(id)?'Scope/evidence approval required; no new service claim':exact?'Preserve existing canonical':target?.startsWith('blog/')?'Bilingual draft prepared; publication gated':target!==undefined?'Consolidate/expand existing page; avoid competing duplicate':'Editorial research candidate; not created';
 if(target===undefined)target='';
 mappings.push([...row,`/${target}${target?'/':''}`,status,'2026-12-15']);
}
fs.writeFileSync('seo-url-roadmap-reconciliation.csv',csv([[...rows[0],'Recommended existing or draft destination','Decision','Review date'],...mappings]));
const library=[['Cluster','EN candidate','KO candidate','Related terms/entities','Intent','Priority','Destination','Evidence','Volume','Difficulty']];
for(const row of mappings)library.push([row[1],row[3],row[4],row[5],row[6],row[7],row[12],'Supplied roadmap + local intent review; candidate terms, not measured demand','Unmeasured','Unmeasured']);
const expansion=[
 ['Engineer booking','book an IT engineer South Korea','한국 IT 엔지니어 예약','dispatch engineer; hourly engineer; technical booking','engineers'],
 ['MSP partnerships','local IT subcontractor Korea','한국 현지 IT 협력 업체','white-label support; MSP dispatch partner; remote coordination','industries/managed-service-providers'],
 ['Networking','Cisco switch replacement Seoul','서울 Cisco 스위치 교체 지원','LAN; WAN; VLAN; change window; rollback','services/network-infrastructure'],
 ['Networking','Meraki access point installation Korea','한국 Meraki 무선 AP 설치','Wi-Fi; access point; site access; installation','services/network-infrastructure'],
 ['EUC','Intune endpoint deployment Korea','한국 Intune 엔드포인트 배포 지원','Windows Autopilot; device enrollment; endpoint support','services/microsoft-endpoint-support'],
 ['Data center','rack and stack engineer South Korea','한국 서버 랙 설치 엔지니어','rails; power cords; asset records; cable labels','services/server-data-center'],
 ['Procurement','SFP transceiver sourcing Korea','한국 SFP 광모듈 구매 대행','SFP+; QSFP; compatibility; part number','services/it-equipment-supply-fiber-optics'],
 ['Procurement','fiber patch cable supplier Korea','한국 광 패치 케이블 공급','LC; SC; connector; fiber type; procurement','services/it-equipment-supply-fiber-optics'],
 ['Asset lifecycle','IT equipment decommissioning coordination Korea','한국 IT 장비 철거 및 폐기 협의','asset inventory; chain of custody; authorized provider','services/it-asset-lifecycle'],
 ['Language','English-speaking onsite IT engineer Seoul','서울 영어 가능 현장 IT 엔지니어','working languages; site contact; international IT team','engineers'],
];
for(const [cluster,en,ko,entities,target] of expansion)library.push([cluster,en,ko,entities,'Commercial / transactional','P1',`/${target}/`,'Editorial expansion based on approved service scope; verify specific engineer skills','Unmeasured','Unmeasured']);
fs.writeFileSync('master-keyword-library.csv',csv(library));
fs.writeFileSync('keyword-to-page-mapping.csv',csv([['Current URL','Primary EN target','Primary KO target','Intent','Publication'],...routes.filter(p=>!['privacy','contact'].includes(p.slug)).map(p=>[`/${p.slug}${p.slug?'/':''}`,p.title.en,p.title.ko,'Commercial or informational by page scope','Existing route / engineer additions local']),...articles.map(a=>[`/blog/${a.slug}/`,a.en.title,a.ko.title,'Informational with booking action','Draft; not public'])]));
const topics=[...articles.map(a=>[a.en.title,a.ko.title,a.category,a.slug]),
 ['Writing a useful onsite work order','현장 작업 지시서 작성','Technical Guides',''],['Network change-window preparation','네트워크 변경 작업 시간대 준비','Networking',''],['A server replacement handover checklist','서버 교체 인수인계 점검','Data Centers',''],['Choosing information for a site survey','현장 조사에 필요한 정보','IT Support',''],['Planning desktop support for a new office','신규 사무실 데스크톱 지원 준비','Desktop and EUC',''],['Asset inventory before decommissioning','장비 철거 전 자산 목록','IT Asset Lifecycle',''],['Cable labelling for remote teams','원격 팀을 위한 케이블 라벨','Fiber Optics',''],['Preparing a procurement specification','IT 장비 구매 사양서 준비','Procurement',''],['What to include in a service completion report','작업 완료 보고서 작성 항목','Technical Guides',''],['Questions to ask a local MSP partner','현지 MSP 파트너에게 확인할 질문','MSP Partnerships',''],['Booking multiple engineers for a rollout','배포 작업의 복수 엔지니어 예약','Engineer Booking',''],['Coordinating Korean site access','한국 현장 출입 조율','IT Support',''],['Planning a meeting-room support visit','회의실 지원 방문 준비','Technical Guides',''],['Power and port schedules for rack work','랙 작업 전원 및 포트 계획','Data Centers',''],['Device enrollment responsibilities','장치 등록 작업의 책임 구분','Desktop and EUC',''],['Hardware delivery before installation','설치 전 하드웨어 배송 준비','Procurement',''],['Travel cost questions before dispatch','현장 배정 전 출장비 확인','Engineer Booking',''],['Documenting network troubleshooting evidence','네트워크 장애 조사 증빙','Networking',''],['Preparing an equipment handover','장비 인수인계 준비','IT Asset Lifecycle',''],['Escalation contacts for remote supervision','원격 지도 작업의 보고 담당자','MSP Partnerships',''],['Language requirements for technical visits','기술 방문의 언어 요구 사항','IT Support',''],['Reviewing a completed field assignment','현장 작업 완료 후 검토','Technical Guides','']];
fs.writeFileSync('30-day-editorial-calendar.csv',csv([['Day','Proposed date','Time','Time zone','EN topic','KO topic','Category','Draft slug','Status'],...topics.map((t,i)=>[i+1,new Date(Date.UTC(2026,11,16+i)).toISOString().slice(0,10),'09:00','Asia/Seoul',...t,i<8?'Draft prepared; human approval required':'Topic proposal; research and drafting pending'])]));
console.log('Reconciled 100 proposed URLs by intent; wrote 110 keyword candidates, page mapping and 30-day proposed calendar. No pages published.');
