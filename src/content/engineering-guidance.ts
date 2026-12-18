import type {ProfileText} from './engineer-project-scope';
const t=(en:string,ko:string):ProfileText=>({en,ko});
export const engineeringGuidanceModified='2026-12-17';
export const engineeringGuidance:Record<string,{engineers?:string[];questions:{q:ProfileText;a:ProfileText}[]}>= {
 'onsite-it-field-engineering': {
  engineers:['oit-2a8ff7fdb611','oit-107b7b350409','oit-988375c6f678'],
  questions:[
   {q:t('How do I arrange onsite IT support in South Korea?','한국에서 현장 IT 지원을 어떻게 요청하나요?'),a:t('Send the site address, equipment models, symptoms or installation objective, preferred window and remote technical contact. Onsite IT Desk reviews the scope and engineer availability before confirming a quotation. Site access, change approval and completion checks should be agreed before attendance.','현장 주소, 장비 모델, 증상 또는 설치 목적, 희망 시간과 원격 기술 담당자를 알려 주세요. Onsite IT Desk는 업무 범위와 엔지니어 일정을 검토한 후 견적을 확인합니다. 방문 전에 출입 절차, 변경 승인과 완료 확인 기준을 협의하세요.')},
   {q:t('Can an international MSP request an English-speaking engineer?','해외 MSP가 영어로 소통하는 엔지니어를 요청할 수 있나요?'),a:t('Yes. Include the required working language and remote coordination window in the request. Profile pages show each engineer’s listed languages; proficiency labels appear only where confirmed. Use a named remote owner, an approved task sequence and a clear handover format rather than assuming the onsite engineer owns every system change.','네. 필요한 업무 언어와 원격 협업 시간을 요청에 포함하세요. 각 프로필에는 등록된 업무 언어가 표시되며 확인된 경우에만 숙련도를 표시합니다. 원격 책임자, 승인된 작업 순서와 인계 형식을 지정하고 모든 시스템 변경을 현장 엔지니어가 결정한다고 가정하지 마세요.')},
  ],
 },
 'microsoft-endpoint-support': {
  engineers:['oit-c66df8b36557','oit-b246fafb5a55'],
  questions:[
   {q:t('What should an endpoint-support brief contain?','엔드포인트 지원 작업서에는 무엇이 필요한가요?'),a:t('Identify affected devices, operating-system versions, user symptoms, application dependencies and the remote endpoint owner. For reimaging, agree the approved image, backup responsibility and post-image checks. Access credentials should use the customer’s secure process.','대상 장치, 운영체제 버전, 사용자 증상, 관련 애플리케이션과 원격 엔드포인트 담당자를 명시하세요. 재이미징 작업은 승인된 이미지, 백업 책임과 작업 후 점검 기준을 합의하세요. 접속 자격 정보는 고객의 안전한 절차로 전달하세요.')},
   {q:t('Do the linked desktop profiles confirm Microsoft product specializations?','연결된 데스크톱 프로필이 Microsoft 제품 전문성을 보증하나요?'),a:t('The linked profiles support matching general desktop troubleshooting, device checks or reimaging tasks. They do not establish Intune, Autopilot, Entra, Microsoft 365 administration or Microsoft certification. State any product-specific requirement so suitability and authorization can be confirmed before assignment.','연결된 프로필은 일반 데스크톱 문제 해결, 장치 점검 또는 재이미징 업무를 검토하는 데 활용합니다. Intune, Autopilot, Entra, Microsoft 365 관리나 Microsoft 자격을 보증하지 않습니다. 제품별 요구 사항을 알려 주시면 배정 전에 적합성과 권한을 확인합니다.')},
  ],
 },
 'structured-cabling-migration': {
  engineers:['oit-188e7c63f710'],
  questions:[
   {q:t('What information is needed before a cabling migration?','배선 이전 전에 어떤 정보가 필요한가요?'),a:t('Prepare the current and target endpoint lists, port mapping, labels, cable routes, outage window and rollback decision owner. Separate physical connection checks from application or network-service acceptance. Confirm materials, access restrictions and any specialist testing before the visit.','현재 및 목표 종단 목록, 포트 매핑, 라벨, 배선 경로, 중단 시간과 복구 결정 담당자를 준비하세요. 물리 연결 점검과 애플리케이션·네트워크 서비스 완료 검증을 구분하세요. 방문 전에 자재, 출입 제한과 전문 시험 필요 여부를 확인하세요.')},
   {q:t('Does fiber-connectivity support include every fiber installation task?','광 연결 지원에 모든 광 설치 작업이 포함되나요?'),a:t('No. Connector handling and connection support must be scoped separately from splicing, new cable installation, specialist optical testing and certification. Lee’s published skill areas include fiber connectivity and structured cabling; confirm the required installation method, equipment and acceptance evidence for the particular job.','아니요. 커넥터 취급과 연결 지원은 광 융착, 신규 케이블 설치, 전문 광 시험 및 인증 작업과 구분해 협의해야 합니다. Lee의 등록 기술에는 광 연결과 구조화 배선이 포함됩니다. 개별 작업에 필요한 설치 방식, 장비와 완료 증빙을 확인하세요.')},
  ],
 },
 'remote-smart-hands': {questions:[
  {q:t('What is the difference between Remote Hands and Smart Hands?','Remote Hands와 Smart Hands는 어떻게 다른가요?'),a:t('Providers use these terms differently. Remote Hands commonly describes specific physical actions directed by a remote owner, while Smart Hands may involve a wider diagnostic brief. Define the exact checks, access rights, change limits and evidence required; the service name alone does not authorize a restart, cable move or configuration change.','제공업체마다 용어 사용이 다릅니다. Remote Hands는 일반적으로 원격 담당자의 지시에 따른 구체적인 물리 작업을, Smart Hands는 더 넓은 진단 업무를 의미할 수 있습니다. 정확한 점검, 접근 권한, 변경 한계와 증빙을 정하세요. 서비스 명칭만으로 재시작, 케이블 이동이나 설정 변경이 승인되지는 않습니다.')},
  {q:t('What makes a remote handover useful?','원격 인계에는 어떤 내용이 도움이 되나요?'),a:t('Record the requested action, device identifier, observations before and after the action, unresolved symptoms and the person accepting the result. Agree whether photographs are permitted and how sensitive equipment information will be transferred.','요청 작업, 장치 식별 정보, 작업 전후 관찰 내용, 남은 증상과 결과 인수 담당자를 기록하세요. 사진 촬영 가능 여부와 민감한 장비 정보 전달 방식을 합의하세요.')},
 ]},
 'server-data-center': {questions:[
  {q:t('What should be confirmed before Rack and Stack work?','랙 앤 스택 작업 전에 무엇을 확인해야 하나요?'),a:t('Confirm rack position, equipment dimensions and weight, mounting hardware, lifting arrangements, power allocation, cable mapping and site authorization. Agree who owns shutdown, startup and remote service validation. Physical installation alone does not confirm that a production service has recovered.','랙 위치, 장비 크기와 무게, 장착 부품, 운반·인양 방식, 전원 배정, 케이블 매핑과 현장 승인을 확인하세요. 종료, 시작과 원격 서비스 검증 책임자를 정하세요. 물리 설치만으로 운영 서비스 복구가 확인되는 것은 아닙니다.')},
  {q:t('How is a data center field-engineering visit scoped?','데이터센터 현장 엔지니어링 방문 범위는 어떻게 정하나요?'),a:t('Use an asset-specific work order with access approval, the maintenance window, permitted diagnostic actions, required parts and acceptance checks. Match hardware diagnostics, server support or rack-installation needs to the individual profile, then confirm facility rules and engineer availability.','자산별 작업 지시서에 출입 승인, 작업 시간, 허용된 진단, 필요한 부품과 완료 확인 기준을 포함하세요. 하드웨어 진단, 서버 지원 또는 랙 설치 요구를 개별 프로필과 대조한 후 시설 규칙과 엔지니어 일정을 확인하세요.')},
 ]},
 'network-infrastructure': {questions:[
  {q:t('What helps an onsite engineer investigate a network fault?','현장 엔지니어의 네트워크 장애 조사에 무엇이 도움이 되나요?'),a:t('Share the affected locations and interfaces, time of failure, recent changes, relevant topology and a remote network contact. Separate power and physical-link observations from routing, firewall-policy and application checks. Record what changed and who approved it; avoid unplanned resets or configuration changes.','영향받는 위치와 인터페이스, 장애 시점, 최근 변경, 관련 구성도와 원격 네트워크 담당자를 알려 주세요. 전원·물리 링크 관찰을 라우팅, 방화벽 정책 및 애플리케이션 점검과 구분하세요. 변경 내용과 승인자를 기록하고 계획되지 않은 초기화나 설정 변경을 피하세요.')},
 ]},
 'it-equipment-supply-fiber-optics': {questions:[
  {q:t('How do I request compatible fiber equipment and installation support?','호환되는 광 장비와 설치 지원은 어떻게 요청하나요?'),a:t('Specify both endpoints, interface and connector types, fiber type, distance and the intended installation or testing task. Equipment compatibility, supply availability, specialist tools and installation scope require confirmation in the quotation. A published fiber-connectivity skill does not establish every splicing or test qualification.','양쪽 종단, 인터페이스와 커넥터 유형, 광섬유 종류, 거리 및 설치·시험 작업을 명시하세요. 장비 호환성, 공급 가능 여부, 전문 공구와 설치 범위는 견적에서 확인해야 합니다. 광 연결 기술이 등록되어 있다고 해서 모든 융착·시험 자격이 확인되는 것은 아닙니다.')},
 ]},
};
