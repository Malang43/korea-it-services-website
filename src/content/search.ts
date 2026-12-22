import type { Locale, PageDefinition } from "@/types/site";
import { bi } from "@/content/koreatech";
import { platformSeo } from "@/content/platform-seo";

const summaries: Record<
  string,
  { title: ReturnType<typeof bi>; description: ReturnType<typeof bi> }
> = {
  "": {
    title: bi(
      "Onsite IT Support & Smart Hands in South Korea | Onsite IT Desk",
      "한국 현장 IT 지원 · 스마트 핸즈 | Onsite IT Desk",
    ),
    description: bi(
      "Book local IT engineers in South Korea for Smart Hands, Remote Hands, data center support, rack and stack and network deployment. Availability confirmed manually.",
      "해외 기업, MSP, 기업 IT팀을 위한 한국 현장 IT 지원, 스마트 핸즈, 네트워크 설치 및 엔지니어 파견 요청. 범위와 일정은 담당자 확인 후 확정합니다.",
    ),
  },
  "book-engineer": {
    title: bi(
      "Book an IT Engineer in Korea | Onsite IT Desk",
      "한국 현장 IT 엔지니어 요청 | Onsite IT Desk",
    ),
    description: bi(
      "Request an onsite engineer in South Korea. Share your service, location and preferred schedule; availability and scope require manual confirmation.",
      "한국 현장 IT 엔지니어를 요청하세요. 서비스, 위치, 희망 일정을 알려 주시면 담당자가 범위와 엔지니어 가용 여부를 확인합니다. 요청만으로 예약이 확정되지 않습니다.",
    ),
  },
  "get-quotation": {
    title: bi(
      "IT Support Quotation Korea | Onsite IT Desk",
      "한국 IT 지원 견적 요청 | Onsite IT Desk",
    ),
    description: bi(
      "Request a project quotation for onsite IT support, smart hands or infrastructure work in South Korea. Scope, travel and pricing are confirmed individually.",
      "한국 현장 IT 지원, 스마트 핸즈 및 인프라 작업 견적을 요청하세요. 작업 범위, 출장 조건, 비용은 개별 협의 후 확정합니다.",
    ),
  },
  pricing: {
    title: bi(
      "IT Support Pricing in Korea | Onsite IT Desk",
      "한국 현장 IT 지원 요금 및 견적 | Onsite IT Desk",
    ),
    description: bi(
      "Plan onsite and remote IT support in South Korea. Prepare a nonbinding estimate request; rates, travel, scope and availability need a confirmed quotation.",
      "한국 현장 및 원격 IT 지원 견적을 준비하세요. 요금, 출장비, 작업 범위와 가용 일정은 개별 견적 확인 후 확정합니다.",
    ),
  },
  contact: {
    title: bi(
      "Contact Our Korea IT Support Team | Onsite IT Desk",
      "한국 IT 지원 문의 | Onsite IT Desk",
    ),
    description: bi(
      "Contact Onsite IT Desk about engineering requirements in South Korea. Submit your project details for manual review and scope confirmation.",
      "한국 현장 IT 작업을 문의하세요. 프로젝트 정보를 보내 주시면 담당자가 요구사항, 작업 범위 및 일정을 확인합니다.",
    ),
  },
};

export function searchMetadata(page: PageDefinition, locale: Locale) {
  const serviceSeo = platformSeo[page.slug.replace(/^services\//, "")];
  if (page.slug.startsWith("services/") && serviceSeo) return {title:serviceSeo.title[locale],description:serviceSeo.description[locale]};
  const override = summaries[page.slug];
  if (override)
    return {
      title: override.title[locale],
      description: override.description[locale],
    };
  const service = page.slug.startsWith("services/");
  const topic = page.title[locale];
  return {
    title: service
      ? locale === "ko"
        ? `${topic} · 한국 | Onsite IT Desk`
        : `${topic} Korea | Onsite IT Desk`
      : `${topic} | ${locale === "ko" ? "Onsite IT Desk" : "Onsite IT Desk"}`,
    description: page.description[locale],
  };
}

export const teamPreparation: Record<string, ReturnType<typeof bi>> = {
  "international-it-vendors": bi(
    "Agree customer authorization, approved installation instructions, replacement-part ownership and the remote escalation contact. Local assistance follows the accepted scope; vendor authorization or partnership is not implied.",
    "고객 승인, 설치 지침, 교체 부품 책임과 원격 에스컬레이션 담당자를 확인합니다. 현장 지원은 합의된 범위에 따르며 공식 제조사 인증이나 파트너 관계를 의미하지 않습니다.",
  ),
  "managed-service-providers": bi(
    "Provide a ticket reference through an approved channel, an authorized remote engineer, stop conditions and closure evidence. Agree customer communications and access responsibilities before the visit; no white-label or response-time commitment is assumed.",
    "승인된 채널로 티켓 참조, 원격 담당자, 중단 조건과 종료 증빙을 공유합니다. 방문 전 고객 연락과 출입 책임을 협의합니다. 화이트라벨 운영이나 응답 시간 약정을 전제로 하지 않습니다.",
  ),
  "enterprise-organizations": bi(
    "Confirm affected users or devices, the approved change window, data-handling rules and the internal IT owner. Endpoint deployment and troubleshooting follow your organization's permissions. Never send user credentials through a public form.",
    "대상 사용자 또는 장비, 승인된 변경 시간, 데이터 취급 규정과 사내 IT 담당자를 확인합니다. 엔드포인트 배포와 장애 조치는 고객사의 권한 정책을 따릅니다. 공개 양식에 비밀번호를 보내지 마세요.",
  ),
  "data-center-operators": bi(
    "Agree facility access, rack and equipment identification, approved physical actions and the remote validation owner. Power, lifting and safety arrangements require facility approval. Physical completion is distinct from service acceptance.",
    "시설 출입, 랙 및 장비 식별, 승인된 물리적 작업과 원격 검증 담당자를 협의합니다. 전원, 운반과 안전 계획은 시설 승인이 필요합니다. 물리적 작업 완료와 서비스 인수는 구분합니다.",
  ),
  "system-integrators": bi(
    "Align equipment delivery, network readiness and the customer change window. Identify configuration, rollback and acceptance owners. Follow the approved port map and installation plan, then record exceptions and outstanding actions for handover.",
    "장비 입고, 네트워크 준비와 고객 변경 시간의 선행 조건을 맞춥니다. 구성, 롤백 판단과 인수 담당자를 지정합니다. 승인된 포트 구성과 설치 계획에 따라 작업하고 예외와 후속 조치를 기록합니다.",
  ),
};
