import { bi } from "./koreatech";
import {serviceCommercialDetail} from './service-commercial-detail';
export const platformSeo: Record<
  string,
  {
    title: ReturnType<typeof bi>;
    description: ReturnType<typeof bi>;
    faq: readonly { q: ReturnType<typeof bi>; a: ReturnType<typeof bi> }[];
  }
> = {
  "microsoft-endpoint-support": {
    title: bi("Microsoft Intune & Windows Autopilot Field Support Korea | Onsite IT Desk", "한국 Microsoft Intune · Windows Autopilot 현장 지원 | Onsite IT Desk"),
    description: bi("Request onsite Windows staging, approved Intune enrollment and Autopilot deployment checks in Korea under your existing policies. Engineer fit and access are confirmed.", "고객의 기존 정책에 따른 Windows 장치 준비, 승인된 Intune 등록과 Autopilot 배포 확인을 한국 현장에서 지원합니다. 인력 적합성과 접근 권한을 사전 확인합니다."),
    faq: [],
  },
  "structured-cabling-migration": {
    title: bi("Structured Cabling & Fiber Migration Support Korea | Onsite IT Desk", "한국 기업 통합배선 · 광케이블 패치 및 이전 지원 | Onsite IT Desk"),
    description: bi("Existing rack cable tracing, labeling, approved copper/fiber patching and migration checks in Korea. Scope, access and any required qualifications are confirmed.", "한국 기업의 기존 랙 케이블 추적·라벨링, 승인된 구리·광 패치와 이전 후 연결 확인을 지원합니다. 작업 범위, 출입과 필요한 자격을 사전 확인합니다."),
    faq: [],
  },
  "onsite-it-field-engineering": {
    title: bi("Onsite IT Support & Field Services in Korea | Onsite IT Desk", "한국 현장 IT 지원 · 엔지니어 파견 | Onsite IT Desk"),
    description: bi("Request onsite IT support and IT engineer dispatch in South Korea for installations, hardware break/fix and planned maintenance. Scope and schedule confirmed manually.", "한국 현장 IT 지원과 엔지니어 파견을 요청하세요. 장비 설치, 하드웨어 장애 점검 및 정기 유지보수의 작업 범위와 일정을 담당자가 확인합니다."),
    faq: [],
  },
  "remote-smart-hands": {
    title: bi(
      "Smart Hands & Remote Hands in South Korea | Onsite IT Desk",
      "한국 스마트 핸즈 · 리모트 핸즈 | Onsite IT Desk",
    ),
    description: bi(
      "Book Smart Hands and Remote Hands in South Korea for data center checks, console connections and hardware replacement. Scope and availability confirmed manually.",
      "서울 및 한국 현장 스마트 핸즈를 요청하세요. 콘솔 연결, 장비 점검, 작업 지침 수행과 문서 인수인계를 원격 IT팀과 협의합니다. 범위는 담당자가 확인합니다.",
    ),
    faq: [
      {
        q: bi(
          "Can your team follow our remote runbook?",
          "원격팀의 작업 지침에 따라 지원할 수 있나요?",
        ),
        a: bi(
          "Share the authorized steps, access requirements, remote escalation contact and stop conditions. We confirm the feasible scope and recording requirements before the visit.",
          "승인된 작업 단계, 출입 요건, 원격 담당자 및 중단 기준을 알려 주세요. 방문 전 지원 범위와 기록 요건을 확인합니다.",
        ),
      },
    ],
  },
  "server-data-center": {
    title: bi(
      "Rack & Stack, Server & Data Center Support Korea | Onsite IT Desk",
      "한국 서버 랙 설치 · 데이터센터 지원 | Onsite IT Desk",
    ),
    description: bi(
      "Plan rack and stack, server installation, hardware replacement and data center field support in Seoul and South Korea. Access, lifting and change procedures require confirmation.",
      "서울 및 전국 서버 랙 설치, 장비 장착, 하드웨어 교체와 데이터센터 현장 지원을 협의하세요. 출입, 운반 및 변경 절차는 사전 확인이 필요합니다.",
    ),
    faq: [
      {
        q: bi(
          "What should we prepare for a rack-and-stack request?",
          "랙 설치 요청 전에 무엇을 준비해야 하나요?",
        ),
        a: bi(
          "Provide the rack elevation, equipment dimensions and weight, rails, power and patching plan, change window and acceptance checks. Lifting arrangements and site access are agreed before work.",
          "랙 배치도, 장비 크기 및 무게, 레일, 전원과 패치 계획, 작업 시간과 인수 기준을 준비하세요. 운반 방법 및 현장 출입은 사전에 협의합니다.",
        ),
      },
      {
        q: bi(
          "Can you replace server components?",
          "서버 부품 교체를 지원하나요?",
        ),
        a: bi(
          "Authorized physical replacements and diagnostics can be scoped with your infrastructure team. Confirm component ownership, compatible parts, data handling and the rollback procedure first.",
          "고객 인프라팀과 승인된 물리 교체 및 진단 범위를 협의할 수 있습니다. 부품 소유권, 호환성, 데이터 취급 및 롤백 절차를 먼저 확인합니다.",
        ),
      },
    ],
  },
  "network-infrastructure": {
    title: bi(
      "Network Installation & Engineer Support Korea | Onsite IT Desk",
      "한국 네트워크 구축 · 현장 엔지니어 지원 | Onsite IT Desk",
    ),
    description: bi(
      "Request enterprise router, switch, firewall and LAN/WAN field support in Korea. Coordinate installations, physical diagnostics and network migrations with your engineering team.",
      "한국 기업용 라우터, 스위치, 방화벽 및 LAN/WAN 현장 지원을 요청하세요. 장비 설치, 물리 진단과 네트워크 이전을 담당 엔지니어와 협의합니다.",
    ),
    faq: [
      {
        q: bi(
          "Do you manage our network configuration?",
          "네트워크 설정까지 관리하나요?",
        ),
        a: bi(
          "Configuration authority and the exact task list must be agreed with your authorized network administrator. Remote direction, patch plans, validation and rollback owners are confirmed per project.",
          "설정 권한과 작업 목록은 승인된 네트워크 관리자와 협의해야 합니다. 원격 지시, 패치 계획, 검증 및 롤백 담당자는 프로젝트별로 확인합니다.",
        ),
      },
    ],
  },
  "desktop-euc-support": {
    title: bi(
      "Desktop & EUC Support Korea | Intune & Windows | Onsite IT Desk",
      "한국 기업 PC 유지보수 · EUC 지원 | Onsite IT Desk",
    ),
    description: bi(
      "Request desktop IT services in South Korea: Windows device deployment, deskside support and bilingual L1/L2 coordination for enterprises and MSPs. Scope confirmed.",
      "한국 기업과 해외 MSP를 위한 데스크톱 IT 서비스, Windows 장치 배포, 현장 PC 지원과 한영 L1/L2 조율을 문의하세요. 지역·업무 범위·엔지니어 가능 일정을 확인 후 확정합니다.",
    ),
    faq: [
      {
        q: bi(
          "Can you help with Intune or Windows Autopilot?",
          "Intune 또는 Windows Autopilot 지원이 가능한가요?",
        ),
        a: bi(
          "Endpoint enrollment, deployment and troubleshooting can be reviewed with your tenant administrator. Credentials are never collected through this public enquiry form; authorized access is arranged separately.",
          "테넌트 관리자와 장치 등록, 배포 및 문제 해결 범위를 검토할 수 있습니다. 공개 문의 양식에서는 인증 정보를 수집하지 않으며 승인된 접근은 별도로 협의합니다.",
        ),
      },
    ],
  },
  "av-workplace-technology": {
    title: bi(
      "AV & Meeting Room IT Support Korea | Onsite IT Desk",
      "한국 회의실 AV · 화상회의 현장 지원 | Onsite IT Desk",
    ),
    description: bi(
      "Request meeting-room AV surveys, equipment inventories, connectivity checks and specialist coordination in Korea. Installation and commissioning requirements are scoped individually.",
      "한국 회의실 AV 현장 조사, 장비 목록, 연결 점검과 전문팀 협업을 요청하세요. 설치 및 시운전 요건은 개별 검토합니다.",
    ),
    faq: [
      {
        q: bi(
          "Is full AV installation included?",
          "전체 AV 설치가 포함되나요?",
        ),
        a: bi(
          "The confirmed scope starts with site assessment, equipment checks and specialist coordination. Design, installation, commissioning or certification must be expressly agreed with a suitable specialist.",
          "확인된 범위는 현장 평가, 장비 점검 및 전문팀 협업부터 시작합니다. 설계, 설치, 시운전 또는 인증은 적합한 전문업체와 명시적으로 협의해야 합니다.",
        ),
      },
    ],
  },
  "it-asset-lifecycle": {
    title: bi(
      "IT Asset Decommissioning & Disposal Coordination Korea | Onsite IT Desk",
      "한국 IT 자산 철거 · 전산장비 폐기 협의 | Onsite IT Desk",
    ),
    description: bi(
      "Plan IT asset inventory, server decommissioning, rack removal and documented handover in Korea. Disposal-provider qualifications and data destruction requirements are confirmed in quotation.",
      "한국 IT 자산 목록, 서버 철거, 랙 장비 회수 및 문서 인수인계를 협의하세요. 폐기 업체 자격과 데이터 파기 요건은 견적 시 확인합니다.",
    ),
    faq: [
      {
        q: bi(
          "Do you provide certified data destruction or disposal certificates?",
          "인증된 데이터 파기 또는 폐기 증명서를 제공하나요?",
        ),
        a: bi(
          "No certification is represented as included. Your data destruction, disposal and evidence requirements must be confirmed with an appropriately qualified provider during quotation before equipment is released.",
          "인증이 기본 포함된다고 표시하지 않습니다. 장비 반출 전에 적절한 자격을 갖춘 업체와 데이터 파기, 폐기 및 증빙 요건을 견적 과정에서 확인해야 합니다.",
        ),
      },
    ],
  },
  "it-equipment-supply-fiber-optics": {
    title: bi(
      "IT Equipment & Fiber Optic Sourcing Enquiries Korea | Onsite IT Desk",
      "한국 네트워크 장비 · 광케이블 공급 문의 | Onsite IT Desk",
    ),
    description: bi(
      "Request sourcing review for enterprise routers, switches, fiber patch cords, SFP/SFP+ transceivers and rack accessories in Korea. Stock, compatibility, warranty and delivery need confirmation.",
      "한국 기업용 라우터, 스위치, 광 패치 코드, SFP/SFP+ 및 랙 부속품 공급을 문의하세요. 재고, 호환성, 보증 및 배송은 개별 확인이 필요합니다.",
    ),
    faq: [
      {
        q: bi(
          "Can I buy equipment directly from this website?",
          "웹사이트에서 바로 장비를 구매할 수 있나요?",
        ),
        a: bi(
          "This is an enquiry service, not a stock catalogue or checkout. Share the category, manufacturer, model or part number, quantity, destination and required date for a manual sourcing and quotation review.",
          "재고 카탈로그 또는 결제 시스템이 아닌 문의 서비스입니다. 분류, 제조사, 모델 또는 부품 번호, 수량, 배송지와 희망 날짜를 보내 공급 및 견적을 검토받으세요.",
        ),
      },
      {
        q: bi(
          "Are manufacturer authorization and warranties guaranteed?",
          "제조사 공식 판매 권한과 보증이 보장되나요?",
        ),
        a: bi(
          "No manufacturer partnership, stock availability or warranty term is implied. Sourcing feasibility, compatibility, origin and commercial terms must be confirmed in the written quotation.",
          "제조사 파트너 관계, 재고 또는 보증 조건을 의미하지 않습니다. 공급 가능성, 호환성, 출처와 거래 조건은 서면 견적에서 확인해야 합니다.",
        ),
      },
    ],
  },
};

const categoryBySlug:Record<string,string>={'remote-smart-hands':'hands','server-data-center':'datacenter','network-infrastructure':'network','desktop-euc-support':'desktop','av-workplace-technology':'workplace','it-asset-lifecycle':'retirement','it-equipment-supply-fiber-optics':'supply'};
for(const [slug,id] of Object.entries(categoryBySlug)){
 const copy=serviceCommercialDetail[id];if(!platformSeo[slug]||!copy)continue;
 platformSeo[slug].faq=copy.faq;
 // Keep the authored search description: a content excerpt can omit the service,
 // country and booking conditions. FAQs still share the visible page copy.
}
