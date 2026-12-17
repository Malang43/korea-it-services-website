import type { Locale, NavigationItem, PageDefinition } from "@/types/site";
import { bi, services, projects, industries } from "@/content/koreatech";
import { fieldGuides } from "@/content/field-guides";
import { publishedEngineers } from "@/lib/engineers";
const fixed = [
  {slug:"become-a-partner",title:bi("Become Our IT Service Partner in South Korea","한국 IT 서비스 파트너 신청"),description:bi("Apply for technical collaboration with Onsite IT Desk in South Korea. Engineers, MSPs, specialist service companies and suppliers can submit a secure application for manual review.","Onsite IT Desk와 한국 현장 기술 협력을 신청하세요. 엔지니어, MSP, 전문 서비스 기업 및 공급사는 안전한 신청서를 제출하고 담당자 검토를 받을 수 있습니다.")},
  {
    slug: "book-engineer",
    title: bi("Book an Engineer", "엔지니어 요청"),
    description: bi(
      "Request onsite IT engineering in South Korea. All requests require manual confirmation.",
      "한국 현장 IT 엔지니어를 요청하세요.",
    ),
  },
  {
    slug: "get-quotation",
    title: bi("Get a Quotation", "견적 요청"),
    description: bi(
      "Request a manually prepared project quotation.",
      "IT 프로젝트 견적을 요청하세요.",
    ),
  },
  {
    slug: "pricing",
    title: bi(
      "South Korea IT Support Pricing & Estimate",
      "전국 IT 지원 요금 및 견적",
    ),
    description: bi(
      "Plan onsite and remote IT support across South Korea. Build a nonbinding USD estimate request; rates and travel require a confirmed quotation.",
      "대한민국 전국 현장 및 원격 IT 지원 견적을 준비하세요. 요금, 출장비, 일정은 서면 견적 확인이 필요합니다.",
    ),
  },
  {
    slug: "",
    title: bi(
      "IT Infrastructure & Onsite Engineering in South Korea",
      "한국 현장 IT 지원 및 인프라 엔지니어링",
    ),
    description: bi(
      "Onsite IT Support connects international teams with onsite IT engineering, network infrastructure, remote hands and enterprise endpoint support in South Korea.",
      "온사이트 IT 지원은 해외 및 국내 기업을 위한 한국 현장 IT 엔지니어링, 네트워크 인프라, 스마트 핸즈, 기업 엔드포인트 지원을 제공합니다.",
    ),
  },
  {
    slug: "services",
    title: bi("IT Infrastructure Services", "IT 인프라 서비스"),
    description: bi(
      "Explore technical services for enterprise infrastructure, onsite engineering and workplace IT in South Korea.",
      "한국 기업 현장을 위한 인프라, 현장 엔지니어링, 업무용 IT 분야의 기술 서비스를 살펴보세요.",
    ),
  },
  {
    slug: "industries",
    title: bi("Industries & Delivery Teams", "산업별 지원 및 협업"),
    description: bi(
      "Local engineering support for international IT vendors, MSPs, enterprises, data center operators and system integrators.",
      "해외 IT 기업, MSP, 기업 IT 부서, 데이터센터 운영사, 시스템 통합업체를 위한 현지 기술 지원입니다.",
    ),
  },
  {
    slug: "projects",
    title: bi("Professional Engineering Experience", "전문 엔지니어링 경험"),
    description: bi(
      "Explore documented prior engineering assignments in network deployment, migration, endpoint investigation and workplace support.",
      "네트워크 구축, 마이그레이션, 엔드포인트 조사, 업무 현장 지원에 관한 이전 전문 엔지니어링 경험을 소개합니다.",
    ),
  },
  {
    slug: "technology-expertise",
    title: bi("Technology Expertise", "기술 역량"),
    description: bi(
      "Practical experience with Cisco, Meraki, Juniper, Fortinet, Windows, Microsoft Intune, Active Directory and enterprise hardware.",
      "Cisco, Meraki, Juniper, Fortinet, Windows, Microsoft Intune, Active Directory 및 기업 하드웨어 실무 경험을 소개합니다.",
    ),
  },
  {
    slug: "about",
    title: bi("About Onsite IT Desk", "온사이트 IT 지원 소개"),
    description: bi(
      "An independent South Korea-focused IT infrastructure service brand built around practical engineering, remote coordination and clear documentation.",
      "실무 엔지니어링, 원격 협업, 명확한 문서화를 바탕으로 한국 현장에 집중하는 독립 IT 인프라 서비스 브랜드입니다.",
    ),
  },
  {
    slug: "insights",
    title: bi("Insights & Resources", "인사이트 및 자료"),
    description: bi(
      "Practical preparation guides for onsite IT work, network change windows and responsible equipment handovers in Korea.",
      "한국 현장 IT 작업, 네트워크 변경 시간, 책임 있는 장비 인수인계를 위한 실무 준비 자료입니다.",
    ),
  },
  {
    slug: "insights/onsite-project-checklist",
    title: bi("Preparing an Onsite IT Work Order", "현장 IT 작업 지시서 준비"),
    description: bi(
      "A practical checklist for equipment details, access requirements, change control and technical handover before an onsite IT visit.",
      "현장 IT 방문 전 장비 정보, 출입 요건, 변경 관리, 기술 인수인계를 준비하기 위한 실무 체크리스트입니다.",
    ),
  },
  {
    slug: "insights/network-change-readiness",
    title: bi(
      "Network Change & Rollback Readiness",
      "네트워크 변경 및 롤백 준비",
    ),
    description: bi(
      "Prepare port maps, remote access, test criteria and rollback decisions before a network migration window.",
      "네트워크 변경 전 포트 구성, 원격 접근, 시험 기준, 롤백 판단 절차를 준비하세요.",
    ),
  },
  {
    slug: "contact",
    title: bi("Request IT Engineering Support", "IT 엔지니어링 지원 문의"),
    description: bi(
      "Share your South Korean onsite IT project requirements for manual scope, schedule and availability confirmation.",
      "한국 현장 IT 프로젝트의 요구사항을 보내 주세요. 담당자가 범위, 일정 및 엔지니어 가용 여부를 확인합니다.",
    ),
  },
  {
    slug: "privacy",
    title: bi("Privacy & Review Notice", "개인정보 및 검토 사이트 안내"),
    description: bi(
      "Understand how the Onsite IT Support review website handles local form entries, hosting requests and future business contact configuration.",
      "온사이트 IT 지원 검토 사이트의 양식 입력, 호스팅 요청, 향후 사업 연락 수단 설정에 대해 안내합니다.",
    ),
  },
  {
    slug: "capability-statement",
    title: bi("Engineering Capabilities", "엔지니어링 역량 안내"),
    description: bi(
      "Review Onsite IT Support technical scope, delivery process and engagement boundaries for onsite IT projects in South Korea.",
      "한국 현장 IT 프로젝트를 위한 온사이트 IT 지원의 기술 범위, 수행 절차, 협의 사항을 확인하세요.",
    ),
  },
];
export const pages: readonly PageDefinition[] = [
  ...fixed,
  {
    slug: "engineers",
    title: bi("Book IT Engineers in South Korea", "한국 IT 엔지니어 예약"),
    description: bi("Meet IT engineers in South Korea and explore profiles, technical skills, working languages and hourly rates. Request onsite engineering in South Korea.", "한국 IT 엔지니어의 전문 분야, 기술, 업무 언어와 시간당 요금을 확인하고 현장 IT 지원을 요청하세요."),
  },
  ...publishedEngineers.map((engineer) => ({
    slug: `engineers/${engineer.id}`,
    title: bi(
      engineer.displayName==='Lee'?'Lee — Bilingual Network & Fiber Engineer in Busan, Korea':`${engineer.displayName} — ${engineer.title}${engineer.title.includes('Specialist')?'':' Engineer'} in ${engineer.regions.join(", ")}, Korea`,
      `${engineer.displayName} — ${engineer.titleKo || engineer.title} 엔지니어`,
    ),
    description: bi(
      engineer.displayName==='Lee'?'Book Lee, an L2 network and fiber optics engineer in Busan. Korean Native, English Advanced. Fiber connectivity, structured cabling and onsite network support.':`${engineer.displayName}: ${engineer.level} ${engineer.title.toLowerCase()} support in ${engineer.regions.join(", ")}, South Korea. Explore technical skills, working languages and hourly pricing.`,
      `${engineer.displayName} 엔지니어의 ${engineer.titleKo || engineer.title} 전문 분야, ${engineer.level} 등급, 지원 지역, 언어 및 시간당 요금을 확인하고 예약을 요청하세요.`,
    ),
  })),
  {
    slug: "service-areas",
    title: bi(
      "Onsite IT Support Service Areas in South Korea",
      "한국 현장 IT 지원 요청 지역",
    ),
    description: bi(
      "Plan onsite IT work in Seoul, Incheon, Gyeonggi-do and other South Korean regions. Site access, travel and engineer availability require confirmation.",
      "서울, 인천, 경기도 및 전국 현장 IT 지원을 요청하세요. 지역별 출입 조건, 출장과 엔지니어 가용 여부는 개별 확인이 필요합니다.",
    ),
  },
  ...fieldGuides.map((g) => ({
    slug: `insights/${g.slug}`,
    title: g.title,
    description: g.text,
  })),
  ...services.map((s) => ({
    slug: `services/${s.slug}`,
    title: s.title,
    description: s.description,
  })),
  ...projects.map((p) => ({
    slug: `projects/${p.slug}`,
    title: p.title,
    description: p.context,
  })),
  ...industries.map((i) => ({
    slug: `industries/${i.slug}`,
    title: i.title,
    description: i.text,
  })),
].map((p) => ({ ...p, stage: 4 as const }));
export type PageSlug = string;
export const primaryNavigation: NavigationItem[] = [
  { slug: "pricing", label: bi("Pricing", "요금 안내") },
  { slug: "services", label: bi("Services", "서비스") },
  { slug: "industries", label: bi("Industries", "산업별 지원") },
  { slug: "projects", label: bi("Projects", "프로젝트 경험") },
  { slug: "technology-expertise", label: bi("Expertise", "기술 역량") },
  { slug: "about", label: bi("About", "회사 소개") },
];
export const footerNavigation = primaryNavigation;
export function localizedPath(locale: Locale, slug = ""): string {
  return `${locale === "ko" ? "/ko" : ""}/${slug ? `${slug}/` : ""}`;
}
export function getPage(slug: string) {
  return pages.find((page) => page.slug === slug);
}
export function isActivePage(currentSlug: string, targetSlug: string) {
  return currentSlug === targetSlug || currentSlug.startsWith(`${targetSlug}/`);
}
export function staticPageParams() {
  return pages
    .filter((p) => p.slug !== "")
    .map((p) => ({ slug: p.slug.split("/") }));
}
