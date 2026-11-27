import type { Locale } from "@/types/site";

const dictionaries = {
  en: {
    skip: "Skip to content", primaryNav: "Primary", mobileNav: "Mobile", menu: "Menu", closeMenu: "Close menu",
    quote: "Get a quote", switchLabel: "한국어", switchDescription: "View this page in Korean",
    foundation: "Stage 1 · Website foundation", pendingTitle: "Page content is planned for a later stage.",
    pendingText: "The shared layout, typography and language routing are ready for review. This is an implementation placeholder; the page body has not been built yet.",
    homeLink: "Back to home", logoPending: "Logo placeholder — approved artwork pending",
    intro: "Technical services for international teams. Service copy and business details are awaiting approval.",
    legalPending: "Verified legal name and registration details pending.", address: "Address", hours: "Hours", contact: "Contact",
    addressPending: "Approved business address pending.", hoursPending: "Confirmed operating hours pending.",
    emailPending: "Email pending", phonePending: "Phone pending", whatsappPending: "WhatsApp pending", linkedinPending: "LinkedIn pending",
    brochure: "Company brochure (PDF)", documentPending: "Company brochure — asset pending", privacy: "Privacy notice",
    copyright: "All rights reserved.", footerNote: "Local support. Clear handovers.", call: "Call", whatsapp: "WhatsApp", unavailable: "Not configured",
  },
  ko: {
    skip: "본문으로 건너뛰기", primaryNav: "주 메뉴", mobileNav: "모바일 메뉴", menu: "메뉴", closeMenu: "메뉴 닫기",
    quote: "견적 요청", switchLabel: "English", switchDescription: "View this page in English",
    foundation: "1단계 · 웹사이트 기반", pendingTitle: "페이지 콘텐츠는 다음 단계에서 구현됩니다.",
    pendingText: "공통 레이아웃, 글꼴 및 언어별 경로가 검토를 위해 준비되었습니다. 현재는 구현용 자리 표시자이며 본문은 아직 제작되지 않았습니다.",
    homeLink: "홈으로 돌아가기", logoPending: "로고 자리 표시자 — 승인된 디자인 대기 중",
    intro: "한국 현장 작업이 필요한 글로벌 팀을 위한 기술지원, 스마트핸즈, 데이터센터 구축과 장비 철거. 작업 범위와 일정, 인수인계 기준을 사전에 협의합니다. 사업자 정보와 계약 조건은 확인 중입니다.",
    legalPending: "확인된 상호 및 사업자등록 정보를 기다리고 있습니다.", address: "주소", hours: "운영 시간", contact: "문의",
    addressPending: "승인된 사업장 주소를 기다리고 있습니다.", hoursPending: "확인된 운영 시간을 기다리고 있습니다.",
    emailPending: "이메일 설정 대기 중", phonePending: "전화번호 설정 대기 중", whatsappPending: "WhatsApp 설정 대기 중", linkedinPending: "LinkedIn 설정 대기 중",
    brochure: "회사 브로슈어 (PDF)", documentPending: "회사 브로슈어 — 자료 대기 중", privacy: "개인정보처리방침",
    copyright: "모든 권리 보유.", footerNote: "현장 지원 · 명확한 인수인계", call: "전화", whatsapp: "WhatsApp", unavailable: "미설정",
  },
} as const;

export function getDictionary(locale: Locale) { return dictionaries[locale]; }
