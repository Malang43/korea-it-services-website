import type { Locale, NavigationItem, PageDefinition } from "@/types/site";

// One allowlist drives static routes, language counterparts and page metadata.
// Page bodies remain explicit Stage 1 placeholders until their stage is approved.
export const pages = [
  { slug: "", title: { en: "Home", ko: "홈" }, description: { en: "Kuro Tech website foundation and English navigation.", ko: "쿠로테크 웹사이트 기반 및 한국어 탐색." }, stage: 2 },
  { slug: "field-services", title: { en: "Field Services", ko: "현장 기술지원" }, description: { en: "Field deployment and smart-hands service page, scheduled for implementation.", ko: "현장 기술지원 및 스마트핸즈 서비스 페이지를 준비하고 있습니다." }, stage: 3 },
  { slug: "vendors", title: { en: "For IT vendors", ko: "IT 벤더 협력" }, description: { en: "IT vendor and MSP partnership page, scheduled for implementation.", ko: "IT 벤더 및 MSP 협력 안내 페이지를 준비하고 있습니다." }, stage: 3 },
  { slug: "korea-it-desk", title: { en: "Korea IT Desk", ko: "코리아 IT 데스크" }, description: { en: "Recurring office IT support page, scheduled for implementation.", ko: "사무실 정기 IT 지원 안내 페이지를 준비하고 있습니다." }, stage: 3 },
  { slug: "decommissioning", title: { en: "Decommissioning", ko: "장비 철거" }, description: { en: "Equipment decommissioning and ITAD page, scheduled for implementation.", ko: "장비 철거 및 IT 자산 처분 안내 페이지를 준비하고 있습니다." }, stage: 3 },
  { slug: "gpu-data-center-deployment", title: { en: "GPU deployment", ko: "GPU 구축" }, description: { en: "GPU and data-centre deployment page, scheduled for implementation.", ko: "GPU 및 데이터센터 구축 안내 페이지를 준비하고 있습니다." }, stage: 3 },
  { slug: "work", title: { en: "Work", ko: "수행 사례" }, description: { en: "Project case-study index, scheduled for implementation with approved content.", ko: "승인된 콘텐츠를 바탕으로 수행 사례 목록을 준비하고 있습니다." }, stage: 3 },
  { slug: "work/catalyst-9300-stack-seoul", title: { en: "Switch-stack installation case", ko: "스위치 스택 설치 사례" }, description: { en: "Reserved switch-stack case route; approved project content is pending.", ko: "스위치 스택 설치 사례 경로입니다. 승인된 프로젝트 내용을 기다리고 있습니다." }, stage: 3 },
  { slug: "work/server-decommission-gyeonggi", title: { en: "Server decommissioning case", ko: "서버 철거 사례" }, description: { en: "Reserved server-retirement case route; approved project content is pending.", ko: "서버 철거 사례 경로입니다. 승인된 프로젝트 내용을 기다리고 있습니다." }, stage: 3 },
  { slug: "work/cable-connectivity-seoul-office", title: { en: "Cable connectivity case", ko: "케이블 연결 지원 사례" }, description: { en: "Reserved cable-support case route; approved project content is pending.", ko: "케이블 연결 지원 사례 경로입니다. 승인된 프로젝트 내용을 기다리고 있습니다." }, stage: 3 },
  { slug: "about", title: { en: "About", ko: "회사 소개" }, description: { en: "Company introduction page; verified business information is pending.", ko: "회사 소개 페이지입니다. 확인된 사업자 정보를 기다리고 있습니다." }, stage: 3 },
  { slug: "contact", title: { en: "Get a quote", ko: "견적 요청" }, description: { en: "Quote-request page; form delivery will be configured in a later stage.", ko: "견적 요청 페이지입니다. 문의 전송 기능은 추후 단계에서 설정됩니다." }, stage: 3 },
  { slug: "capability-statement", title: { en: "Capability Statement", ko: "회사 역량 소개서" }, description: { en: "Supplier capability document page; approved document assets are pending.", ko: "회사 역량 소개서 페이지입니다. 승인된 문서 자료를 기다리고 있습니다." }, stage: 3 },
  { slug: "ai-engineering", title: { en: "AI Engineering", ko: "AI 엔지니어링" }, description: { en: "AI engineering service page, scheduled for implementation.", ko: "AI 엔지니어링 서비스 안내 페이지를 준비하고 있습니다." }, stage: 3 },
  { slug: "privacy", title: { en: "Privacy notice", ko: "개인정보처리방침" }, description: { en: "Privacy notice page; approved policy text is pending.", ko: "개인정보처리방침 페이지입니다. 승인된 정책 내용을 기다리고 있습니다." }, stage: 3 },
] as const satisfies readonly PageDefinition[];

export type PageSlug = (typeof pages)[number]["slug"];

export const primaryNavigation = [
  { slug: "field-services", label: { en: "Field Services", ko: "현장 기술지원" } },
  { slug: "vendors", label: { en: "For IT vendors", ko: "IT 벤더 협력" } },
  { slug: "korea-it-desk", label: { en: "Korea IT Desk", ko: "코리아 IT 데스크" } },
  { slug: "decommissioning", label: { en: "Decommissioning", ko: "장비 철거" } },
  { slug: "work", label: { en: "Work", ko: "수행 사례" } },
  { slug: "about", label: { en: "About", ko: "회사 소개" } },
] as const satisfies readonly NavigationItem[];

export const footerNavigation = [
  ...primaryNavigation.filter((item) => ["field-services", "korea-it-desk", "decommissioning"].includes(item.slug)),
  { slug: "gpu-data-center-deployment", label: { en: "GPU deployment", ko: "GPU 구축" } },
  primaryNavigation[1],
  { slug: "capability-statement", label: { en: "Capability Statement", ko: "회사 역량 소개서" } },
] satisfies NavigationItem[];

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
  return pages.filter((page) => page.slug !== "").map((page) => ({ slug: page.slug.split("/") }));
}
