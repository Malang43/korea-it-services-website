import type { Locale } from "@/types/site";

export const bi = (en: string, ko: string) => ({ en, ko });
export const services = [
  {
    slug: "onsite-it-field-engineering",
    title: bi("Onsite IT Field Engineering", "현장 IT 엔지니어링"),
    short: bi("Engineering, on the ground.", "현장에서 완성하는 기술 지원"),
    description: bi(
      "Practical onsite assistance for deployments, incidents and scheduled maintenance. Connect your remote engineering team with the equipment and people at your South Korean site.",
      "장비 구축, 장애 대응, 정기 유지보수에 필요한 현장 기술을 지원합니다. 해외 엔지니어링 팀과 한국 현장의 장비 및 담당자를 연결합니다.",
    ),
    capabilities: bi(
      "Onsite technical assistance|Hardware installation|Incident troubleshooting|Scheduled maintenance|Equipment replacement|Site inspections|Remote team coordination|Technical reporting",
      "현장 기술 지원|하드웨어 설치|장애 원인 점검|정기 유지보수|장비 교체|현장 점검|원격 기술팀 협업|기술 보고서 작성",
    ),
    uses: bi(
      "A remote team needs physical access to equipment.|A planned rollout needs local installation assistance.|An incident requires visual checks and structured evidence.",
      "원격팀에 현장 장비 접근 지원이 필요한 경우|계획된 구축 작업에 현지 설치 지원이 필요한 경우|장애 분석을 위해 육안 점검과 현장 기록이 필요한 경우",
    ),
    photo: "enterprise-router-firewall-rack",
    icon: "field",
  },
  {
    slug: "network-infrastructure",
    title: bi("Network Infrastructure Services", "네트워크 인프라 서비스"),
    short: bi("Connected with confidence.", "안정적인 연결을 위한 현장 지원"),
    description: bi(
      "Installation and physical troubleshooting for enterprise networks. Work is coordinated with your network engineers, with agreed port mappings, connectivity checks and change controls.",
      "기업 네트워크의 장비 설치와 물리적 문제 점검을 지원합니다. 네트워크 담당자와 포트 구성, 연결 확인, 변경 절차를 사전에 협의합니다.",
    ),
    capabilities: bi(
      "Router installation|Switch deployment|Firewall installation|LAN/WAN troubleshooting|Connectivity validation|Network migration|Equipment replacement|Console connectivity|Network diagnostics",
      "라우터 설치|스위치 구축|방화벽 설치|LAN/WAN 문제 점검|연결 상태 확인|네트워크 마이그레이션|장비 교체|콘솔 연결|네트워크 진단",
    ),
    uses: bi(
      "Deploy routers and firewalls under remote direction.|Replace network equipment within an agreed change window.|Investigate a local link or console access issue.",
      "원격팀 지시에 따른 라우터 및 방화벽 설치|협의된 변경 시간 내 네트워크 장비 교체|현장 링크 또는 콘솔 접근 문제 확인",
    ),
    photo: "cisco-network-deployment",
    icon: "network",
  },
  {
    slug: "server-data-center",
    title: bi("Server & Data Center Services", "서버 및 데이터센터 서비스"),
    short: bi(
      "Hands-on infrastructure care.",
      "인프라를 위한 세심한 현장 작업",
    ),
    description: bi(
      "Physical server and rack support for planned installation and maintenance tasks. Confirm equipment, access requirements and the operating procedure before the visit.",
      "서버와 랙의 설치 및 유지보수에 필요한 물리적 현장 작업을 지원합니다. 방문 전 장비, 출입 요건, 작업 절차를 확인합니다.",
    ),
    capabilities: bi(
      "Rack and stack|Server installation|Hardware replacement|Drive replacement|Server health checks|Hardware diagnostics|Infrastructure maintenance|Equipment verification",
      "랙 장착 및 배치|서버 설치|하드웨어 교체|드라이브 교체|서버 상태 확인|하드웨어 진단|인프라 유지보수|장비 확인",
    ),
    uses: bi(
      "Prepare rack positions and mount supplied hardware.|Assist a remote specialist with hardware diagnostics.|Verify equipment before planned replacement.",
      "랙 위치 준비 및 제공된 장비 장착|원격 전문가의 하드웨어 진단 지원|교체 작업 전 장비 확인",
    ),
    photo: undefined,
    icon: "server",
  },
  {
    slug: "remote-smart-hands",
    title: bi("Remote Hands & Smart Hands", "리모트 핸즈 및 스마트 핸즈"),
    short: bi(
      "Your remote team. Our local hands.",
      "원격팀과 현장을 잇는 기술 지원",
    ),
    description: bi(
      "Eyes, hands and technical coordination at your South Korean site. Follow an agreed runbook, share observations and support remote engineers without extending access beyond the authorized scope.",
      "한국 현장에서 장비를 확인하고 원격 엔지니어의 작업을 지원합니다. 합의된 작업 지침에 따라 관찰 내용을 전달하며 승인된 범위 내에서 접근합니다.",
    ),
    capabilities: bi(
      "Physical equipment inspection|Remote engineering assistance|Equipment connectivity|Console access assistance|Visual verification|Hardware replacement|Technical documentation|Onsite coordination",
      "장비 물리 점검|원격 엔지니어링 지원|장비 연결|콘솔 접근 지원|육안 확인|하드웨어 교체|기술 문서 작성|현장 업무 조율",
    ),
    uses: bi(
      "Establish a console connection for remote troubleshooting.|Confirm indicator lights and physical connections.|Perform authorized steps while a remote engineer directs.",
      "원격 문제 해결을 위한 콘솔 연결|표시등 및 물리적 연결 상태 확인|원격 엔지니어 지시에 따른 승인 작업 수행",
    ),
    photo: "router-console-connection",
    icon: "remote",
  },
  {
    slug: "desktop-euc-support",
    title: bi("Enterprise Desktop & EUC Support", "기업 데스크톱 및 EUC 지원"),
    short: bi("Keep the workplace moving.", "업무 현장을 뒷받침하는 IT 지원"),
    description: bi(
      "Practical support for workplace computers, peripherals and operating systems. Prepare devices and investigate user issues within your organization's deployment and access policies.",
      "업무용 PC, 주변기기, 운영체제의 기술 문제를 지원합니다. 고객사의 배포 및 접근 정책에 따라 장비를 준비하고 사용자 문제를 점검합니다.",
    ),
    capabilities: bi(
      "Desktop and laptop support|Windows installation|OS deployment|Reimaging|Peripheral support|Printer troubleshooting|Software installation|Workplace IT support|Device preparation",
      "데스크톱 및 노트북 지원|Windows 설치|운영체제 배포|재이미징|주변기기 지원|프린터 문제 해결|소프트웨어 설치|업무 환경 IT 지원|장비 준비",
    ),
    uses: bi(
      "Prepare a batch of laptops for workplace deployment.|Investigate printer drivers and peripheral configuration.|Support users during an operating-system refresh.",
      "업무 배포를 위한 노트북 준비|프린터 드라이버 및 주변기기 설정 점검|운영체제 전환 시 사용자 지원",
    ),
    photo: undefined,
    icon: "desktop",
  },
  {
    slug: "microsoft-endpoint-support",
    title: bi(
      "Microsoft Enterprise & Endpoint Support",
      "Microsoft 기업 환경 및 엔드포인트 지원",
    ),
    short: bi("Endpoints, ready for work.", "업무에 준비된 엔드포인트"),
    description: bi(
      "Support for Microsoft workplace environments and device deployment. Investigate enrollment, configuration and compliance issues alongside the administrators responsible for your tenant.",
      "Microsoft 업무 환경과 장치 배포를 지원합니다. 테넌트 관리자와 협력하여 등록, 구성, 규정 준수 문제를 점검합니다.",
    ),
    capabilities: bi(
      "Microsoft Intune|Windows Autopilot|Active Directory|Microsoft 365|Device enrollment|Endpoint deployment|Compliance troubleshooting|Device configuration|Account and access support|Employee onboarding and offboarding",
      "Microsoft Intune|Windows Autopilot|Active Directory|Microsoft 365|장치 등록|엔드포인트 배포|규정 준수 문제 점검|장치 구성|계정 및 접근 지원|입사 및 퇴사 IT 지원",
    ),
    uses: bi(
      "Investigate an Intune compliance status with your administrator.|Prepare Windows devices for enrollment.|Assist onboarding and offboarding under approved access policies.",
      "관리자와 함께 Intune 규정 준수 상태 조사|등록을 위한 Windows 장치 준비|승인된 접근 정책에 따른 입퇴사 IT 지원",
    ),
    photo: undefined,
    icon: "endpoint",
  },
  {
    slug: "it-asset-lifecycle",
    title: bi("IT Asset Lifecycle Management", "IT 자산 수명주기 관리"),
    short: bi(
      "Clarity across the device lifecycle.",
      "장비 수명주기 전반의 체계적인 관리",
    ),
    description: bi(
      "Accountable handling of workplace and infrastructure equipment, from inventory checks and provisioning to recovery and decommissioning support.",
      "재고 확인과 장비 준비부터 회수 및 사용 종료 지원까지, 업무용 장비와 인프라 자산의 처리 내역을 체계적으로 관리합니다.",
    ),
    capabilities: bi(
      "Stock auditing|Equipment inventory|Asset verification|Hardware tagging|Device provisioning|Equipment recovery|Hardware replacement|Decommissioning support|Asset documentation",
      "재고 실사|장비 목록 관리|자산 확인|하드웨어 태깅|장치 준비|장비 회수|하드웨어 교체|사용 종료 지원|자산 문서 작성",
    ),
    uses: bi(
      "Reconcile physical stock against an asset register.|Prepare and tag equipment for deployment.|Recover devices with an agreed chain of custody.",
      "자산 대장과 실제 재고 대조|배포 장비 준비 및 태그 부착|합의된 인수인계 절차에 따른 장비 회수",
    ),
    photo: undefined,
    icon: "asset",
  },
  {
    slug: "structured-cabling-migration",
    title: bi(
      "Structured Cabling & Network Migration",
      "구내 배선 및 네트워크 마이그레이션",
    ),
    short: bi("Every connection, considered.", "연결 하나까지 확인하는 작업"),
    description: bi(
      "Physical connectivity support for network changes. Confirm patching plans, cable labels, test steps and rollback criteria with your engineering team before work begins.",
      "네트워크 변경에 필요한 물리적 연결 작업을 지원합니다. 작업 전 엔지니어링 팀과 패치 계획, 케이블 라벨, 시험 절차, 롤백 기준을 확인합니다.",
    ),
    capabilities: bi(
      "Copper connectivity|Fiber infrastructure support|Patch panels|Cable labeling|Network patching|Circuit migration|Loopback testing|Connectivity verification|Network rollback support",
      "구리 케이블 연결|광 인프라 지원|패치 패널|케이블 라벨링|네트워크 패치 작업|회선 마이그레이션|루프백 시험|연결 확인|네트워크 롤백 지원",
    ),
    uses: bi(
      "Repatch agreed connections during a migration window.|Check physical links with remote engineers.|Restore the previous patching arrangement when rollback is authorized.",
      "마이그레이션 시간 내 합의된 연결 변경|원격 엔지니어와 물리적 링크 점검|롤백 승인 시 기존 패치 구성 복원",
    ),
    photo: "meraki-router-connectivity",
    icon: "cable",
  },
  {
    slug: "av-workplace-technology",
    title: bi("AV & Workplace Technology", "AV 및 업무 공간 기술 지원"),
    short: bi(
      "Prepare the space for better work.",
      "업무 공간을 위한 기술 현황 점검",
    ),
    description: bi(
      "Meeting-room surveys, equipment checks and documentation to help specialist AV teams plan work with accurate local information.",
      "전문 AV 팀이 정확한 현장 정보를 바탕으로 계획할 수 있도록 회의실 조사, 장비 점검, 기술 문서 작성을 지원합니다.",
    ),
    capabilities: bi(
      "Meeting-room assessment|Infrastructure inspection|Equipment inventory|Site surveys|Technical documentation|Coordination with specialist AV teams",
      "회의실 현황 평가|인프라 점검|장비 목록 작성|현장 조사|기술 문서 작성|전문 AV 팀과 협업",
    ),
    uses: bi(
      "Document an existing meeting-room installation.|Collect equipment and connectivity information.|Coordinate site access for a specialist integrator.",
      "기존 회의실 설치 현황 기록|장비 및 연결 정보 수집|전문 통합업체의 현장 접근 조율",
    ),
    photo: undefined,
    icon: "av",
  },
];

export const equipmentSupplyService = {
  slug:"it-equipment-supply-fiber-optics",
  title:bi("IT Equipment Supply & Fiber Optic Enquiries","IT 장비 공급 및 광 연결 문의"),
  short:bi("The right specification starts the conversation.","정확한 사양에서 시작하는 공급 협의"),
  description:bi("Submit enterprise hardware and fiber connectivity requirements for a South Korea sourcing review. Product suitability, sourcing feasibility, stock, delivery and commercial terms are confirmed individually; this is not an online store.","한국 기업용 IT 장비 및 광 연결 요구사항을 보내 공급 가능 여부를 문의하세요. 제품 적합성, 공급 가능성, 재고, 배송 및 거래 조건은 개별 확인합니다. 온라인 쇼핑몰이 아닙니다."),
  capabilities:bi("Enterprise router enquiries|Network switch enquiries|Server and rack accessories|Network cables|Fiber optic patch cords|Optical transceivers and SFP/SFP+ enquiries|Patch panels|IT peripheral enquiries|Fiber connectivity scope review","기업용 라우터 문의|네트워크 스위치 문의|서버 및 랙 부속품|네트워크 케이블|광 패치 코드|광 트랜시버 및 SFP/SFP+ 문의|패치 패널|IT 주변기기 문의|광 연결 범위 검토"),
  uses:bi("Provide a part number, quantity and delivery destination.|Discuss fiber connector and transceiver compatibility.|Ask about sourcing feasibility before planning a deployment.","부품 번호, 수량 및 배송지 제공|광 커넥터와 트랜시버 호환성 협의|구축 계획 전 공급 가능 여부 문의"),photo:undefined,icon:"cable"
};
services.push(equipmentSupplyService);

export const projects = [
  {
    slug: "enterprise-network-deployment",
    title: bi(
      "Enterprise network equipment deployment",
      "기업 네트워크 장비 구축",
    ),
    category: "network",
    photo: "cisco-network-deployment",
    context: bi(
      "Onsite installation assistance for an enterprise network equipment deployment, coordinated with a remote technical team.",
      "원격 기술팀과 협력하여 수행한 기업 네트워크 장비 구축 현장 지원 경험입니다.",
    ),
    challenge: bi(
      "Translate remote instructions into physical mounting, console access and equipment connections without assuming authority over the final network configuration.",
      "최종 네트워크 구성에 대한 권한을 전제하지 않고 원격 지시를 장비 장착, 콘솔 접근, 연결 작업으로 수행해야 했습니다.",
    ),
    technology: "2 × Cisco C8200L-1N-4T · 2 × FortiGate 71G · TP-Link TL-SG108",
    work: bi(
      "Equipment mounting|Console connectivity|Firewall connections|Remote team coordination|Integration assistance",
      "장비 장착|콘솔 연결|방화벽 연결|원격 기술팀 협업|통합 작업 지원",
    ),
    outcome: bi(
      "Mounting, connectivity and integration assistance were performed. The record does not establish a measured availability improvement or final production acceptance.",
      "장비 장착, 연결 및 통합 지원을 수행했습니다. 가용성 개선 수치나 최종 운영 승인 여부는 확인된 기록에 포함되지 않습니다.",
    ),
  },
  {
    slug: "network-migration-rollback",
    title: bi("Network migration & rollback", "네트워크 마이그레이션 및 롤백"),
    category: "network",
    photo: "enterprise-network-connectivity",
    context: bi(
      "Physical network migration assistance with remote technical coordination and rollback activity.",
      "원격 기술팀과 협력하여 네트워크 변경 및 롤백을 지원한 경험입니다.",
    ),
    challenge: bi(
      "Identify the correct rack and equipment, follow the migration sequence and retain the ability to return to the previous arrangement.",
      "대상 랙과 장비를 식별하고 변경 순서를 따르며 이전 연결 상태로 복원할 수 있어야 했습니다.",
    ),
    technology: "Enterprise routers · Network racks · Physical connectivity",
    work: bi(
      "Rack identification|Equipment identification|Network connectivity|Migration assistance|Rollback execution|Technical coordination",
      "랙 식별|장비 식별|네트워크 연결|마이그레이션 지원|롤백 수행|기술 조율",
    ),
    outcome: bi(
      "Migration assistance and rollback execution are documented. A successful final migration is not asserted.",
      "마이그레이션 지원과 롤백 수행 경험이 확인됩니다. 최종 마이그레이션 성공을 의미하지는 않습니다.",
    ),
  },
  {
    slug: "enterprise-endpoint-support",
    title: bi("Enterprise endpoint investigation", "기업 엔드포인트 문제 조사"),
    category: "workplace",
    context: bi(
      "Investigation of device compliance and update behavior within a Microsoft endpoint environment.",
      "Microsoft 엔드포인트 환경에서 장치 규정 준수 및 업데이트 동작을 조사한 경험입니다.",
    ),
    challenge: bi(
      "Separate configuration and update symptoms from conclusions that require administrator verification.",
      "설정 및 업데이트 증상과 관리자 확인이 필요한 최종 판단을 구분해야 했습니다.",
    ),
    technology: "Microsoft Intune · Windows · Microsoft Defender",
    work: bi(
      "Intune compliance troubleshooting|Windows update investigation|Defender update investigation|Device configuration support",
      "Intune 규정 준수 문제 점검|Windows 업데이트 조사|Defender 업데이트 조사|장치 구성 지원",
    ),
    outcome: bi(
      "Troubleshooting and investigation were performed. Final compliance restoration was not confirmed.",
      "문제 점검과 조사를 수행했습니다. 최종 규정 준수 상태 복구 여부는 확인되지 않았습니다.",
    ),
  },
  {
    slug: "workplace-it-deployment",
    title: bi("Workplace IT deployment", "업무용 IT 장비 배포"),
    category: "workplace",
    context: bi(
      "Preparation of Windows workplace devices for enterprise use.",
      "기업 업무 환경을 위한 Windows 장비 준비 경험입니다.",
    ),
    challenge: bi(
      "Prepare a consistent operating-system configuration within the assigned workplace requirements.",
      "지정된 업무 요건에 맞는 일관된 운영체제 구성이 필요했습니다.",
    ),
    technology: "Windows 10/11 · Enterprise endpoints",
    work: bi(
      "Windows installation|Device preparation|OS configuration|Enterprise endpoint support",
      "Windows 설치|장비 준비|운영체제 구성|기업 엔드포인트 지원",
    ),
    outcome: bi(
      "Installation, preparation and configuration activities are documented; no rollout volume or acceptance metric is claimed.",
      "설치, 준비, 구성 작업 경험이 확인됩니다. 배포 규모나 승인 수치는 제시하지 않습니다.",
    ),
  },
  {
    slug: "hardware-maintenance",
    title: bi("Laptop hardware maintenance", "노트북 하드웨어 유지보수"),
    category: "workplace",
    context: bi(
      "Physical memory maintenance on a laptop.",
      "노트북 메모리 유지보수 작업 경험입니다.",
    ),
    challenge: bi(
      "Handle components carefully and verify the hardware following replacement.",
      "부품을 주의하여 취급하고 교체 후 하드웨어를 확인해야 했습니다.",
    ),
    technology: "Laptop hardware · RAM",
    work: bi(
      "Laptop memory removal|RAM replacement|Hardware verification",
      "노트북 메모리 분리|RAM 교체|하드웨어 확인",
    ),
    outcome: bi(
      "Memory removal, replacement and hardware verification were performed. No benchmark or performance gain is claimed.",
      "메모리 분리, 교체, 하드웨어 확인을 수행했습니다. 성능 향상 수치는 제시하지 않습니다.",
    ),
  },
  {
    slug: "it-asset-management",
    title: bi("IT asset inventory & verification", "IT 자산 실사 및 확인"),
    category: "workplace",
    context: bi(
      "Physical stock auditing and technical asset documentation.",
      "실물 재고 점검과 기술 자산 문서화 경험입니다.",
    ),
    challenge: bi(
      "Reconcile equipment observations with records while handling asset identifiers confidentially.",
      "자산 식별 정보를 보호하면서 실물 장비와 기록을 대조해야 했습니다.",
    ),
    technology: "Equipment inventory · Asset records",
    work: bi(
      "Stock auditing|Equipment verification|Asset records|Technical documentation",
      "재고 실사|장비 확인|자산 기록|기술 문서 작성",
    ),
    outcome: bi(
      "Auditing, verification and record preparation are documented. No financial savings or inventory accuracy percentage is asserted.",
      "실사, 확인, 기록 작성 경험이 확인됩니다. 비용 절감이나 재고 정확도 수치는 제시하지 않습니다.",
    ),
  },
  {
    slug: "enterprise-printer-support",
    title: bi("Enterprise printer support", "기업 프린터 지원"),
    category: "workplace",
    context: bi(
      "Workplace printer support involving Ricoh and Fuji Xerox equipment.",
      "Ricoh 및 Fuji Xerox 장비에 대한 업무 현장 프린터 지원 경험입니다.",
    ),
    challenge: bi(
      "Investigate driver and configuration issues in the user's workplace environment.",
      "사용자 업무 환경의 드라이버와 설정 문제를 조사해야 했습니다.",
    ),
    technology: "Ricoh · Fuji Xerox · Printer drivers",
    work: bi(
      "Printer support|Driver troubleshooting|Configuration troubleshooting|Workplace IT assistance",
      "프린터 지원|드라이버 문제 점검|설정 문제 점검|업무 현장 IT 지원",
    ),
    outcome: bi(
      "Support and troubleshooting activities are documented. Universal issue resolution is not claimed.",
      "지원 및 문제 점검 경험이 확인됩니다. 모든 문제의 최종 해결을 의미하지는 않습니다.",
    ),
  },
  {
    slug: "remote-engineering-assistance",
    title: bi("Remote engineering assistance", "원격 엔지니어링 현장 지원"),
    category: "network",
    photo: "router-console-connection",
    context: bi(
      "Onsite assistance connecting remote technical specialists with physical infrastructure.",
      "원격 기술 전문가와 현장 인프라를 연결하는 지원 경험입니다.",
    ),
    challenge: bi(
      "Provide accurate physical observations and console connectivity so the remote team can direct the next step.",
      "원격팀이 다음 작업을 결정할 수 있도록 정확한 현장 관찰과 콘솔 연결을 제공해야 했습니다.",
    ),
    technology: "Console access · Enterprise network hardware",
    work: bi(
      "Onsite troubleshooting|Console connectivity|Infrastructure inspection|Remote technical coordination",
      "현장 문제 점검|콘솔 연결|인프라 점검|원격 기술 협업",
    ),
    outcome: bi(
      "Physical inspection, connectivity assistance and technical coordination were performed; no service-level guarantee is implied.",
      "물리적 점검, 연결 지원, 기술 협업을 수행했습니다. 서비스 수준 보장을 의미하지 않습니다.",
    ),
  },
];

export const industries = [
  {
    slug: "international-it-vendors",
    title: bi("International IT Vendors", "해외 IT 서비스 기업"),
    text: bi(
      "Extend your delivery team into South Korea with locally coordinated installation, equipment verification and technical handover. Agree the work order, escalation path and reporting requirements before dispatch.",
      "한국 현장의 설치, 장비 확인, 기술 인수인계를 통해 해외 서비스팀의 업무를 지원합니다. 방문 전 작업 지시서, 에스컬레이션 경로, 보고 요건을 협의합니다.",
    ),
  },
  {
    slug: "managed-service-providers",
    title: bi("Managed Service Providers", "매니지드 서비스 제공업체"),
    text: bi(
      "Connect remote operations with onsite execution. Arrange smart hands, workplace support and scheduled hardware tasks within your ticketing and change-management process.",
      "원격 운영과 현장 작업을 연결합니다. 고객사의 티켓 및 변경 관리 절차에 맞춰 스마트 핸즈, 업무 현장 지원, 계획된 하드웨어 작업을 협의합니다.",
    ),
  },
  {
    slug: "enterprise-organizations",
    title: bi("Enterprise Organizations", "기업 IT 부서"),
    text: bi(
      "Support workplace technology and physical infrastructure through clearly scoped projects. Prepare endpoints, investigate local issues and maintain asset documentation alongside your IT department.",
      "명확한 프로젝트 범위를 바탕으로 업무용 기술과 물리적 인프라를 지원합니다. IT 부서와 함께 엔드포인트 준비, 현장 문제 조사, 자산 문서 관리를 수행합니다.",
    ),
  },
  {
    slug: "data-center-operators",
    title: bi("Data Center Operators", "데이터센터 운영사"),
    text: bi(
      "Arrange physical inspection, equipment verification, rack installation and hardware replacement assistance. Site access, safety procedures, change windows and remote ownership are agreed in advance.",
      "물리적 점검, 장비 확인, 랙 설치, 하드웨어 교체 지원을 협의합니다. 출입, 안전 절차, 변경 시간, 원격 담당자의 역할을 사전에 확인합니다.",
    ),
  },
  {
    slug: "system-integrators",
    title: bi("System Integrators", "시스템 통합업체"),
    text: bi(
      "Add local engineering assistance to a broader rollout. Coordinate network installation, site surveys and documentation while your project team retains solution design and final acceptance responsibilities.",
      "대규모 구축 프로젝트에 현지 기술 지원을 더합니다. 프로젝트팀의 설계 및 최종 승인 체계 안에서 네트워크 설치, 현장 조사, 문서화를 지원합니다.",
    ),
  },
];
export const processSteps = [
  {
    title: bi("Understand the requirements", "요구사항 파악"),
    text: bi(
      "Share the site, equipment, task list and proposed schedule.",
      "현장, 장비, 작업 목록, 희망 일정을 확인합니다.",
    ),
  },
  {
    title: bi("Confirm technical scope", "기술 범위 확인"),
    text: bi(
      "Agree access, responsibilities, runbooks and acceptance checks.",
      "접근 요건, 역할, 작업 지침, 확인 기준을 협의합니다.",
    ),
  },
  {
    title: bi("Coordinate onsite execution", "현장 작업 협업"),
    text: bi(
      "Work with your remote team through the agreed change window.",
      "합의된 작업 시간에 원격 기술팀과 협력합니다.",
    ),
  },
  {
    title: bi("Document & hand over", "기록 및 인수인계"),
    text: bi(
      "Record work performed, observations and any follow-up actions.",
      "수행 작업, 확인 내용, 후속 조치를 문서로 전달합니다.",
    ),
  },
];
export const faqs = [
  {
    q: bi(
      "What onsite IT services do you provide?",
      "어떤 현장 IT 서비스를 제공하나요?",
    ),
    a: bi(
      "Our scope includes field engineering, network and server assistance, smart hands, workplace support, Microsoft endpoints, asset handling, cabling and AV site assessments. Each engagement is confirmed against its technical requirements.",
      "현장 엔지니어링, 네트워크 및 서버 지원, 스마트 핸즈, 업무용 IT, Microsoft 엔드포인트, 자산 관리, 배선, AV 현황 조사를 지원합니다. 각 업무의 기술 요건에 따라 수행 범위를 확인합니다.",
    ),
  },
  {
    q: bi(
      "Where in South Korea can you support a project?",
      "한국 내 지원 지역은 어떻게 되나요?",
    ),
    a: bi(
      "South Korea is our service focus. Please provide the city, site access requirements and schedule so that travel, resource availability and the project scope can be confirmed. Seoul is a geographic reference, not a claim of an office address.",
      "한국 현장을 중심으로 지원합니다. 도시, 출입 요건, 일정을 알려주시면 이동 및 인력 가용성과 수행 범위를 확인합니다. 서울 표시는 지리적 기준점이며 사무실 주소를 의미하지 않습니다.",
    ),
  },
  {
    q: bi(
      "Can you work with an international engineering team?",
      "해외 엔지니어링 팀과 협업할 수 있나요?",
    ),
    a: bi(
      "Yes. The delivery model supports remote technical direction, agreed runbooks, console assistance and documented handovers. Communication arrangements and access permissions are agreed before work starts.",
      "가능합니다. 원격 기술 지시, 합의된 작업 지침, 콘솔 연결 지원, 문서 인수인계를 바탕으로 협업합니다. 연락 방식과 접근 권한은 작업 전에 협의합니다.",
    ),
  },
  {
    q: bi(
      "Do you accept project-based or smart-hands requests?",
      "프로젝트 단위 또는 스마트 핸즈 지원이 가능한가요?",
    ),
    a: bi(
      "Project-based requirements can be reviewed. Provide a task list, equipment details, location and change window. Scheduling and any service commitments depend on confirmed scope and availability.",
      "프로젝트 단위 요청을 검토할 수 있습니다. 작업 목록, 장비 정보, 위치, 변경 시간을 준비해 주세요. 일정과 지원 조건은 범위 및 가용성을 확인한 후 협의합니다.",
    ),
  },
  {
    q: bi(
      "What should I prepare for a quotation?",
      "견적 요청 시 어떤 정보가 필요한가요?",
    ),
    a: bi(
      "Prepare the site location, equipment models, scope, preferred timing, access requirements and expected deliverables. Submit a booking or quotation request for manual review; scope and engineer availability must be confirmed before work begins.",
      "현장 위치, 장비 모델, 작업 범위, 희망 일정, 출입 요건, 결과물 기준을 준비해 주세요. 엔지니어 또는 견적 요청을 보내시면 담당자가 검토합니다. 작업 전 범위와 엔지니어 가용 여부를 확인해야 합니다.",
    ),
  },
  {
    q: bi(
      "Does technology experience mean an official partnership?",
      "기술 경험이 공식 파트너 자격을 뜻하나요?",
    ),
    a: bi(
      "No. Product and manufacturer names describe practical engineering experience. They do not imply certification, authorized reseller status or a business partnership.",
      "아닙니다. 제품 및 제조사 명칭은 실무 기술 경험을 설명하기 위한 것입니다. 인증, 공인 리셀러 자격, 사업 제휴를 의미하지 않습니다.",
    ),
  },
];
export function serviceNote(slug: string, locale: Locale) {
  const notes: Record<string, ReturnType<typeof bi>> = {
    "server-data-center": bi(
      "Specialist GPU cluster engineering is outside the confirmed service scope.",
      "전문 GPU 클러스터 엔지니어링은 확인된 서비스 범위에 포함되지 않습니다.",
    ),
    "it-asset-lifecycle": bi(
      "Certified data destruction is not offered as a confirmed capability. Data handling and disposal arrangements require separate agreement.",
      "인증된 데이터 파기는 확인된 제공 역량에 포함되지 않습니다. 데이터 처리 및 폐기 방식은 별도 협의가 필요합니다.",
    ),
    "av-workplace-technology": bi(
      "Full AV design, DSP programming and specialist integration remain subject to confirmed resource availability.",
      "전체 AV 설계, DSP 프로그래밍, 전문 통합 작업은 해당 인력의 가용성 확인 후 협의합니다.",
    ),
  };
  return notes[slug]?.[locale];
}
