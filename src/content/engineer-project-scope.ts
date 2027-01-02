/** Editorial scope derived from approved published skills; not completed-project claims. */
export type ProfileText = { en: string; ko: string };
export type EngineerProjectScope = {
  focus: ProfileText;
  responsibilities: ProfileText[];
  equipment: ProfileText[];
  suitability: ProfileText;
  preparation: ProfileText;
  services: string[];
};
const t = (en: string, ko: string): ProfileText => ({ en, ko });

export const engineerProjectScope: Record<string, EngineerProjectScope> = {
  'oit-188e7c63f710': {
    focus: t('Fiber & Network Engineer', '네트워크·광 연결 엔지니어'),
    responsibilities: [
      t('Review the requested fiber endpoints and associated network connections before an approved physical change.', '승인된 물리 변경 전에 요청된 광 종단과 연결된 네트워크 구간을 확인하는 업무를 협의합니다.'),
      t('Organize structured-cabling connections against the customer’s endpoint list and intended layout.', '고객의 종단 목록과 계획된 배치에 맞춰 구조화 배선 연결을 정리하는 업무에 적합합니다.'),
      t('Record connection observations for the remote network owner; separate physical connectivity checks from service validation.', '연결 상태를 기록해 원격 네트워크 담당자에게 전달하며 물리 연결 점검과 서비스 검증을 구분합니다.'),
    ],
    equipment: [t('Fiber connections and associated connectors', '광 연결과 관련 커넥터'), t('Structured network cabling and endpoints', '구조화 네트워크 배선과 종단')],
    suitability: t('Consider Lee for a Busan site needing fiber-connectivity assistance alongside structured cabling and local network checks. Confirm specialist installation or test requirements before assigning the work.', '부산 현장에서 광 연결, 구조화 배선 및 네트워크 점검 지원이 필요한 경우 Lee 엔지니어에게 업무를 요청하는 방안을 검토할 수 있습니다. 전문 설치나 시험 요건은 업무 배정 전에 확인합니다.'),
    preparation: t('Provide both fiber endpoints, connector/interface details, the approved connection plan and the remote person responsible for validation. Splicing, specialist test instruments and certification are not established by this profile.', '광 케이블 양쪽 연결 지점, 커넥터·인터페이스 정보, 승인된 연결 계획과 원격 검증 담당자를 알려 주세요. 이 프로필만으로 광 융착, 전문 시험 장비나 자격을 확인할 수는 없습니다.'),
    services: ['structured-cabling-migration', 'network-infrastructure'],
  },
  'oit-f8b2a288be87': {
    focus: t('Network Infrastructure Engineer', '네트워크 인프라 엔지니어'),
    responsibilities: [
      t('Inspect the physical router, switch and firewall connections relevant to the reported connectivity issue.', '연결 문제와 관련된 라우터, 스위치 및 방화벽의 물리 연결을 점검하는 업무에 적합합니다.'),
      t('Relate LAN/WAN symptoms to the affected device and network segment so the remote owner can direct the next check.', 'LAN/WAN 증상을 대상 장비 및 네트워크 구간과 연결해 원격 담당자가 다음 점검을 결정하도록 지원합니다.'),
      t('Follow the agreed equipment-change sequence; configuration access and change authority must be confirmed for the assignment.', '합의한 장비 변경 순서를 따르며 설정 접근 권한과 변경 승인은 개별 업무에서 확인합니다.'),
    ],
    equipment: [t('Routers, switches and firewall equipment', '라우터, 스위치 및 방화벽 장비'), t('LAN/WAN links and device interfaces', 'LAN/WAN 링크와 장비 인터페이스')],
    suitability: t('Consider Deep for Seoul network troubleshooting or installation assistance where the local device checks must be coordinated with an international MSP or remote network team.', '서울에서 네트워크 문제 조사나 설치 지원 시 해외 MSP 또는 원격 네트워크팀과 현장 장비 점검을 조율해야 하는 경우 Deep 엔지니어에게 업무를 요청하는 방안을 검토할 수 있습니다.'),
    preparation: t('Share device models, a relevant topology, the affected interfaces, symptoms and the approved maintenance window. Specific vendor certifications or firewall-policy ownership are not implied.', '장비 모델, 관련 구성도, 대상 인터페이스, 증상과 승인된 작업 시간을 알려 주세요. 특정 제조사 자격이나 방화벽 정책 관리 권한을 의미하지는 않습니다.'),
    services: ['network-infrastructure', 'onsite-it-field-engineering'],
  },
  'oit-b246fafb5a55': {
    focus: t('Desktop & IT Support Engineer', '데스크톱·IT 지원 엔지니어'),
    responsibilities: [
      t('Clarify the user-reported issue and inspect the affected desktop device within the agreed support scope.', '사용자가 보고한 문제를 확인하고 합의한 지원 범위 안에서 대상 데스크톱 장치를 점검합니다.'),
      t('Connect local device observations with the service desk ticket and the remote support team’s next action.', '현장 장치 관찰 내용을 서비스 데스크 요청 및 원격 지원팀의 후속 조치와 연결합니다.'),
      t('Record what was checked and which symptoms remain, without treating a device check as proof that every application is restored.', '점검 내용과 남은 증상을 기록하며 장치 점검만으로 모든 애플리케이션의 복구를 판단하지 않습니다.'),
    ],
    equipment: [t('Desktop computers and user devices', '데스크톱 컴퓨터와 사용자 장치'), t('Device connections relevant to the reported fault', '보고된 장애와 관련된 장치 연결')],
    suitability: t('Consider Engli for English-language user support and practical desktop checks in Seoul, coordinated through the customer’s service desk.', '서울에서 고객 서비스 데스크와 협업하는 영어 사용자 지원 및 데스크톱 점검이 필요한 경우 Engli 엔지니어에게 업무를 요청하는 방안을 검토할 수 있습니다.'),
    preparation: t('Include the device type, symptoms, affected user workflow and remote ticket owner. Named operating systems, management products and administrator permissions require separate confirmation.', '장치 종류, 증상, 영향을 받는 사용자 업무와 원격 요청 담당자를 알려 주세요. 운영체제, 관리 제품 및 관리자 권한은 별도로 확인합니다.'),
    services: ['desktop-euc-support', 'microsoft-endpoint-support', 'onsite-it-field-engineering'],
  },
  'oit-107b7b350409': {
    focus: t('Server & Data Center Engineer', '서버·데이터센터 엔지니어'),
    responsibilities: [
      t('Review the requested server hardware checks and gather physical findings for the responsible systems team.', '요청된 서버 하드웨어 점검 범위를 확인하고 시스템 담당팀에 필요한 물리 상태를 기록합니다.'),
      t('Assess the rack-installation task against the supplied equipment identification and mounting plan.', '제공된 장비 식별 정보와 장착 계획을 기준으로 랙 설치 업무를 검토합니다.'),
      t('Distinguish installation completion from remote commissioning and application acceptance.', '설치 완료와 원격 가동 검증 및 애플리케이션 인수를 구분합니다.'),
    ],
    equipment: [t('Server hardware and rack-mounted equipment', '서버 하드웨어와 랙 장비'), t('Rack positions and mounting arrangements', '랙 위치와 장착 구성')],
    suitability: t('Consider Jeff for Seoul server and data-center field tasks combining hardware diagnostics with rack installation. Facility access, safe handling and the customer’s validation owner must be agreed first.', '서울의 서버·데이터센터 현장에서 하드웨어 진단과 랙 설치가 함께 필요한 경우 Jeff 엔지니어에게 업무를 요청하는 방안을 검토할 수 있습니다. 시설 출입 조건, 안전한 장비 취급 방법과 고객 측 검증 담당자를 사전에 협의합니다.'),
    preparation: t('Provide server models, equipment identification, rack position, mounting requirements and permitted actions. Do not assume storage, hypervisor or operating-system expertise from a hardware profile alone.', '서버 모델, 장비 식별 정보, 랙 위치, 장착 요건과 허용된 조치를 알려 주세요. 하드웨어 프로필만으로 스토리지, 하이퍼바이저 또는 운영체제 전문성을 가정하지 마세요.'),
    services: ['server-data-center', 'onsite-it-field-engineering'],
  },
  'oit-2a8ff7fdb611': {
    focus: t('Smart Hands & Network Engineer', '스마트 핸즈·네트워크 엔지니어'),
    responsibilities: [
      t('Carry out scoped local device and network checks directed by the responsible remote team.', '원격 담당팀이 지시한 범위 안에서 현장 장치와 네트워크 점검을 수행하는 업무에 적합합니다.'),
      t('Keep the reported network symptom and observed device condition connected in the technical handover.', '기술 인수인계에서 보고된 네트워크 증상과 관찰한 장치 상태를 함께 정리합니다.'),
      t('Document completed actions, observations and questions that require escalation rather than assuming remote service recovery.', '원격 서비스 복구를 가정하지 않고 완료 조치, 관찰 결과와 상위 지원이 필요한 질문을 기록합니다.'),
    ],
    equipment: [t('Network equipment and connected devices', '네트워크 장비와 연결 장치'), t('Customer-provided task instructions and handover records', '고객이 제공하는 작업 지침과 인수인계 기록')],
    suitability: t('Consider Jhon for Busan Smart Hands requests where an English-speaking local contact needs to relay device findings to an international MSP.', '해외 MSP에 장치 점검 결과를 전달할 영어 현장 담당자가 필요한 부산 스마트 핸즈 요청의 경우 Jhon 엔지니어에게 업무를 요청하는 방안을 검토할 수 있습니다.'),
    preparation: t('Supply the device list, allowed actions, remote contact window and evidence required at closure. Agree stop conditions for anything outside the requested device checks.', '장치 목록, 허용 조치, 원격 연락 가능 시간과 종료 시 필요한 기록을 준비해 주세요. 요청된 점검 범위를 벗어나는 작업의 중단 조건을 협의합니다.'),
    services: ['remote-smart-hands', 'onsite-it-field-engineering'],
  },
  'oit-c66df8b36557': {
    focus: t('Desktop & Reimaging Engineer', '데스크톱·재이미징 엔지니어'),
    responsibilities: [
      t('Investigate the reported desktop fault and agree whether troubleshooting or a customer-approved reimage is the intended task.', '데스크톱 문제를 확인하고 장애 조사 또는 고객이 승인한 재이미징 중 필요한 업무를 협의합니다.'),
      t('Use the customer’s approved image and handling instructions for a scoped reimaging request.', '범위가 합의된 재이미징 요청에서 고객의 승인된 이미지와 취급 지침을 따릅니다.'),
      t('Keep device identification and asset records aligned with the equipment handed back to the customer.', '고객에게 인계하는 장비의 식별 정보와 자산 기록을 일치시킵니다.'),
    ],
    equipment: [t('Desktop devices and asset identifiers', '데스크톱 장치와 자산 식별 정보'), t('Customer-approved reimaging materials', '고객이 승인한 재이미징 자료')],
    suitability: t('Consider Kathi for Seoul endpoint-support tasks involving desktop troubleshooting, approved reimaging and asset-record updates. Specific Microsoft products are not confirmed qualifications in this profile.', '서울에서 데스크톱 문제 점검, 승인된 재이미징과 자산 기록 업무가 필요한 경우 Kathi 엔지니어에게 업무를 요청하는 방안을 검토할 수 있습니다. 특정 Microsoft 제품 관련 자격은 이 프로필에서 확인되지 않았습니다.'),
    preparation: t('Confirm the device list, approved image, data-retention or backup owner and acceptance checks before reimaging. Never send user passwords through the public form.', '재이미징 전에 장치 목록, 승인 이미지, 데이터 보존·백업 담당자와 인수 점검 항목을 확인합니다. 공개 양식으로 사용자 비밀번호를 보내지 마세요.'),
    services: ['desktop-euc-support', 'microsoft-endpoint-support'],
  },
  'oit-4658e29dc34b': {
    focus: t('Infrastructure & Change Support Engineer', '인프라·변경 지원 엔지니어'),
    responsibilities: [
      t('Organize local infrastructure observations across the affected equipment and its connections.', '대상 장비와 연결 구간의 현장 인프라 관찰 내용을 정리합니다.'),
      t('Support server checks while keeping the remote systems owner informed of the physical findings.', '서버 점검을 지원하며 원격 시스템 담당자에게 물리 상태를 전달합니다.'),
      t('Coordinate the local task sequence with the approved change owner and agreed escalation points.', '변경 담당자와 현장 업무 순서를 조율하고 합의한 보고 체계를 따릅니다.'),
    ],
    equipment: [t('Servers and connected infrastructure components', '서버와 연결된 인프라 구성요소'), t('Customer change plans and technical handover records', '고객 변경 계획과 기술 인수인계 기록')],
    suitability: t('Consider Kim for Seoul infrastructure investigations where server findings and change coordination need to be brought together for the customer’s engineering team.', '서버 점검 결과와 변경 조율 사항을 고객 엔지니어링팀에 통합해 전달해야 하는 서울 인프라 조사에서는 Kim 엔지니어에게 업무를 요청하는 방안을 검토할 수 있습니다.'),
    preparation: t('Share the affected infrastructure, approved change sequence, remote owner and escalation boundary. Final change authority remains with the designated customer owner.', '대상 인프라, 승인된 변경 순서, 원격 담당자와 보고 범위를 알려 주세요. 최종 변경 권한은 지정된 고객 담당자에게 있습니다.'),
    services: ['server-data-center', 'network-infrastructure'],
  },
  'oit-ee19c5563f6e': {
    focus: t('Enterprise Server Support Engineer', '기업 서버 지원 엔지니어'),
    responsibilities: [
      t('Gather server and infrastructure observations for a clearly defined enterprise support request.', '범위가 명확한 기업 지원 요청에 필요한 서버 및 인프라 상태를 기록합니다.'),
      t('Relate physical findings to the reported systems issue without assuming application-level diagnosis.', '애플리케이션 수준의 진단을 가정하지 않고 물리 점검 결과를 보고된 시스템 문제와 연결합니다.'),
      t('Prepare technical records that separate completed checks, unresolved questions and the remote team’s next action.', '완료된 점검, 미해결 질문과 원격팀의 후속 조치를 구분하는 기술 기록을 준비합니다.'),
    ],
    equipment: [t('Enterprise server hardware and associated infrastructure', '기업 서버 하드웨어와 관련 인프라'), t('Technical findings and handover documentation', '기술 점검 결과와 인수인계 문서')],
    suitability: t('Consider Park for Seoul enterprise support where server checks and infrastructure diagnostics need a clear written handover to an international operations team.', '서버 점검과 인프라 진단 결과를 해외 운영팀에 명확한 문서로 인계해야 하는 서울 기업 지원에서는 Park 엔지니어에게 업무를 요청하는 방안을 검토할 수 있습니다.'),
    preparation: t('Specify the server equipment, reported symptoms, requested observations and documentation format. Product-specific systems administration needs separate scope confirmation.', '서버 장비, 보고된 증상, 필요한 관찰 항목과 문서 형식을 지정해 주세요. 제품별 시스템 관리 업무는 별도 범위 확인이 필요합니다.'),
    services: ['server-data-center', 'onsite-it-field-engineering'],
  },
  'oit-988375c6f678': {
    focus: t('Rack & Stack Engineer', '랙 설치·장비 배치 엔지니어'),
    responsibilities: [
      t('Align the proposed equipment placement with the supplied rack plan and mounting requirements.', '제공된 랙 계획 및 장착 요건과 장비 배치가 일치하도록 협의합니다.'),
      t('Identify cable endpoints using the customer’s agreed labeling scheme.', '고객과 합의한 라벨 체계로 케이블 종단을 식별합니다.'),
      t('Hand over the equipment placement and labeling record so the next team can complete its commissioning checks.', '후속 담당팀이 가동 점검을 진행할 수 있도록 장비 배치와 라벨 기록을 인계합니다.'),
    ],
    equipment: [t('Rack-mounted equipment and mounting positions', '랙 장비와 장착 위치'), t('Cable labels and equipment handover records', '케이블 라벨과 장비 인수인계 기록')],
    suitability: t('Consider Ravi for Incheon rack-and-stack requests where physical placement, cable labeling and equipment handover are the principal deliverables.', '장비 배치, 케이블 라벨링과 장비 인수인계가 주요 결과물인 인천 랙 설치 요청의 경우 Ravi 엔지니어에게 업무를 요청하는 방안을 검토할 수 있습니다.'),
    preparation: t('Provide rack units, equipment dimensions and weight, compatible mounting hardware, the labeling plan and the receiving team. Lifting and power work require separate approval.', '랙 유닛, 장비 크기·무게, 호환되는 장착 부품, 라벨 계획과 인수팀을 알려 주세요. 중량물 취급 및 전원 작업은 별도 승인이 필요합니다.'),
    services: ['server-data-center', 'onsite-it-field-engineering'],
  },
  'oit-02fe74957d28': {
    focus: t('Server & Network Support Engineer', '서버·네트워크 지원 엔지니어'),
    responsibilities: [
      t('Inspect the server and local network connections implicated in a reported infrastructure issue.', '보고된 인프라 문제와 관련된 서버 및 현장 네트워크 연결을 점검합니다.'),
      t('Gather hardware-condition observations that help the remote team distinguish device issues from connection symptoms.', '원격팀이 장비 문제와 연결 증상을 구분하는 데 필요한 하드웨어 상태를 기록합니다.'),
      t('Confirm which physical checks are complete and which system-level questions still require the customer’s technical owner.', '완료된 물리 점검과 고객 기술 담당자의 추가 확인이 필요한 시스템 질문을 구분합니다.'),
    ],
    equipment: [t('Server hardware and network-connected equipment', '서버 하드웨어와 네트워크 연결 장비'), t('Physical device interfaces and connections', '물리 장비 인터페이스와 연결')],
    suitability: t('Consider Stefan for Gyeonggi-do sites where server support, network checks and hardware diagnostics belong in the same field visit.', '한 번의 현장 방문에서 서버 지원, 네트워크 점검과 하드웨어 진단을 함께 다뤄야 하는 경기도 현장에서는 Stefan 엔지니어에게 업무를 요청하는 방안을 검토할 수 있습니다.'),
    preparation: t('Include the exact service location, server and network models, symptoms and the remote validation contact. Travel and site access are reviewed for the specific Gyeonggi-do location.', '정확한 현장 주소, 서버·네트워크 모델, 증상과 원격 검증 담당자를 알려 주세요. 출장과 출입은 해당 경기도 현장 위치를 기준으로 검토합니다.'),
    services: ['server-data-center', 'network-infrastructure'],
  },
};
