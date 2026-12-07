import { bi } from "@/content/koreatech";

/** Editorial guidance, not a promise of availability or a substitute for an approved runbook. */
export const fieldGuides = [
  {
    slug: "smart-hands-vs-remote-hands",
    title: bi(
      "Smart hands vs remote hands in Korea",
      "한국 스마트 핸즈와 리모트 핸즈 비교",
    ),
    text: bi(
      "Choose a practical support scope for a remotely managed site, without relying on ambiguous service labels.",
      "서비스 명칭보다 실제 작업과 책임을 기준으로 원격 관리 현장의 지원 범위를 정리합니다.",
    ),
    sections: [
      {
        title: bi(
          "Specify the action, not just the label",
          "명칭보다 작업 내용 정의",
        ),
        text: bi(
          "Smart hands and remote hands are used differently by facilities and providers. A request for remote hands might mean reading a label or checking a cable, while another customer expects a supervised component replacement. Write the physical action, equipment model, permitted intervention and expected evidence into the work order. A broad label does not authorize configuration changes or establish an engineer's availability.",
          "스마트 핸즈와 리모트 핸즈의 의미는 시설과 제공업체마다 다릅니다. 라벨 확인이나 케이블 점검을 뜻하기도 하고, 원격 지시에 따른 부품 교체를 기대하기도 합니다. 작업 지시서에 물리적 작업, 장비 모델, 허용 범위와 필요한 증빙을 적으세요. 서비스 명칭만으로 구성 변경이 승인되거나 엔지니어 가용 여부가 확정되지는 않습니다.",
        ),
      },
      {
        title: bi(
          "Separate onsite and remote responsibilities",
          "현장 담당자와 원격 담당자의 책임 구분",
        ),
        text: bi(
          "Identify the person approving each step and the remote specialist responsible for configuration and application checks. Agree whether console assistance, photographs or inventory observations are in scope. Never include passwords, access codes or confidential rack identifiers in a public request. Arrange a secure handover after the scope is accepted. Site entry approval, facility escort and replacement-part availability remain separate prerequisites.",
          "단계별 승인자와 구성 및 애플리케이션 검증을 맡을 원격 담당자를 지정하세요. 콘솔 지원, 사진 또는 자산 확인이 범위에 포함되는지 협의합니다. 공개 요청에 비밀번호, 출입 코드, 기밀 랙 식별 정보를 넣지 마세요. 범위 협의 후 안전한 채널로 전달합니다. 출입 승인, 시설 동행 및 교체 부품 확보도 별도로 확인해야 합니다.",
        ),
      },
      {
        title: bi(
          "Use observable acceptance criteria",
          "관찰 가능한 완료 기준 설정",
        ),
        text: bi(
          "For a connectivity inspection, define which device indicators and patch connections should be recorded. For an approved replacement, agree the identification checks, stop conditions and remote validation owner before the visit. A lit link LED is not proof of application recovery. Close the request with completed actions, observations, unverified items and the customer's acceptance decision. If the required skill or access is unavailable, revise the plan rather than treating the booking request as a confirmed dispatch.",
          "연결 점검은 기록할 장비 표시등과 패치 연결을 정합니다. 승인된 교체 작업은 방문 전 식별 확인, 중단 조건과 원격 검증 담당자를 협의합니다. 링크 표시등만으로 애플리케이션 복구가 확인되지는 않습니다. 수행 작업, 관찰 결과, 미확인 항목과 고객의 인수 판단을 기록합니다. 필요한 기술이나 접근 권한이 없으면 계획을 조정하며, 요청 접수를 출동 확정으로 간주하지 않습니다.",
        ),
      },
      {
        title: bi("Prepare a Korea site request", "한국 현장 지원 요청 준비"),
        text: bi(
          "Provide the city, preferred date, Asia/Seoul time zone, expected duration, language needs and the remote team's contact window. Korea Standard Time is UTC+09:00 and does not use daylight saving time; check the remote team's local conversion for the proposed date. Explain any facility-specific access lead time without assuming it can be met. Submit the service and location through Book an Engineer, or use Get a Quotation when scope and travel need review. Pricing and scheduling remain subject to manual confirmation.",
          "도시, 희망 날짜, Asia/Seoul 시간대, 예상 소요 시간, 언어 요구와 원격팀 연락 가능 시간을 알려 주세요. 한국 표준시는 UTC+09:00이며 서머타임을 사용하지 않습니다. 해당 날짜의 해외팀 현지 시간을 별도로 확인하세요. 시설별 출입 신청 기한을 설명하되 승인 가능 여부를 단정하지 마세요. 엔지니어 요청 양식으로 서비스와 위치를 보내거나 범위 및 출장 검토가 필요하면 견적을 요청하세요. 비용과 일정은 담당자 확인 후 확정합니다.",
        ),
      },
    ],
  },
  {
    slug: "rack-and-stack-readiness",
    title: bi(
      "Rack and stack preparation checklist",
      "서버 랙 설치 사전 준비 체크리스트",
    ),
    text: bi(
      "Plan equipment, rack access, cabling and acceptance before a supervised server installation.",
      "감독하에 진행하는 서버 설치 전 장비, 랙 접근, 케이블과 인수 기준을 확인합니다.",
    ),
    sections: [
      {
        title: bi(
          "Confirm the installation prerequisites",
          "설치 선행 조건 확인",
        ),
        text: bi(
          "Provide the approved rack elevation, equipment models, rail compatibility and delivery status. Confirm that the facility authorizes the work and that the required people and lifting arrangements are available. Do not assume rack space, electrical capacity or compatible rails from a photograph. The customer and facility must approve the installation plan. Electrical alterations, structural work and unapproved heavy lifting are outside a routine IT assistance request.",
          "승인된 랙 배치도, 장비 모델, 레일 호환성과 입고 상태를 확인하세요. 시설의 작업 허가와 필요한 인력 및 운반 계획을 확인합니다. 사진만으로 랙 공간, 전력 용량이나 레일 호환성을 단정하지 마세요. 고객과 시설 담당자가 설치 계획을 승인해야 합니다. 전기 설비 변경, 구조물 작업과 승인되지 않은 중량물 취급은 일반 IT 지원 요청에 포함되지 않습니다.",
        ),
      },
      {
        title: bi(
          "Agree connections and remote ownership",
          "연결 정보와 원격 책임 협의",
        ),
        text: bi(
          "Use a reviewed port map and cable schedule. Identify the remote owner for device configuration and testing, the permitted work window and the authority to stop. Facility staff should confirm the approved power connections and site-specific requirements. Follow the equipment manufacturer's installation instructions and facility rules rather than a generic online checklist. Missing parts, unclear labeling or an access restriction should trigger clarification before intervention.",
          "검토된 포트 구성과 케이블 목록을 사용하세요. 장비 구성 및 시험을 맡을 원격 담당자, 작업 시간과 중단 권한자를 지정합니다. 시설 담당자가 승인된 전원 연결과 현장별 요건을 확인해야 합니다. 일반 온라인 체크리스트보다 장비 제조사의 설치 지침과 시설 규정을 우선합니다. 부품 누락, 불명확한 라벨 또는 접근 제한이 있으면 개입 전 확인합니다.",
        ),
      },
      {
        title: bi("Prepare evidence and acceptance", "증빙과 인수 준비"),
        text: bi(
          "Agree what may be photographed and where records will be stored. Record installation observations, connection checks, exceptions and unresolved items without publishing customer identifiers. Physical installation, device power-on and business-service acceptance are separate milestones. The customer's remote specialist should validate the agreed service checks. Document any deviation and obtain a decision from the authorized contact instead of silently expanding the scope.",
          "사진 촬영 허용 범위와 기록 보관 위치를 협의하세요. 고객 식별 정보를 공개하지 않고 설치 관찰, 연결 점검, 예외와 미해결 사항을 기록합니다. 물리적 설치, 전원 켜짐과 업무 서비스 인수는 별도 단계입니다. 고객의 원격 담당자가 합의된 서비스 시험을 검증해야 합니다. 범위를 임의로 넓히지 말고 변경 사항을 기록해 권한 있는 담당자의 판단을 받으세요.",
        ),
      },
      {
        title: bi("What to include in your request", "요청에 포함할 정보"),
        text: bi(
          "Share the city, equipment category, unit count, estimated duration, preferred date and remote coordination requirements. State whether equipment is already delivered and whether facility access is approved. Avoid attaching confidential asset records to a public enquiry. Use the server and data center service page to review relevant scope, then request a quotation for travel, staffing and scheduling. A submitted request is pending manual confirmation and does not reserve a maintenance window.",
          "도시, 장비 종류, 수량, 예상 소요 시간, 희망 날짜와 원격 협업 요건을 알려 주세요. 장비 입고와 시설 출입 승인 여부를 설명합니다. 공개 문의에 기밀 자산 기록을 첨부하지 마세요. 서버 및 데이터센터 서비스에서 범위를 확인한 후 출장, 인력과 일정 견적을 요청하세요. 요청은 담당자 확인 대기 상태이며 유지보수 시간이 자동 확보되지 않습니다.",
        ),
      },
    ],
  },
];
