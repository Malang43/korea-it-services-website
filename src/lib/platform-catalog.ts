import { pricing, type EngineerLevel } from "./pricing";
import { publishedEngineers } from "./engineers";
import {engineerPresentation,type EngineerPresentation} from './engineer-presentation';
export const text = (en: string, ko: string) => ({ en, ko });
const skillLabels: Record<string,string>={"Network support":"\uB124\uD2B8\uC6CC\uD06C \uC9C0\uC6D0","Reimaging":"재이미징","Desktop troubleshooting":"데스크톱 문제 점검","Routers & switches":"라우터 및 스위치","Firewall support":"방화벽 지원","Server support":"서버 지원","Hardware diagnostics":"하드웨어 진단","Rack installation":"랙 설치","Service desk support":"서비스 데스크 지원","Device checks":"장치 점검","Asset records":"자산 기록","Rack & stack":"랙 장착 및 배치","Cable labeling":"케이블 라벨링","Equipment handover":"장비 인수인계","Fiber connectivity":"광 연결","Structured cabling":"구조화 배선","Circuit migration":"회선 마이그레이션","Infrastructure diagnostics":"인프라 진단","Change coordination":"변경 작업 조율","Meeting-room assessment":"회의실 현황 평가","AV equipment checks":"AV 장비 점검","Technical documentation":"기술 문서 작성","Asset identification":"자산 식별","Equipment inventory":"장비 목록","Handover records":"인수인계 기록"};
export function localizedSkill(skill:string,locale:"en"|"ko"){return locale==="ko"?skillLabels[skill]||skill:skill;}
export const platformServices = [
  {
    id: "hands",
    slug: "remote-smart-hands",
    title: text("Smart Hands & Remote Hands", "스마트 핸즈 및 리모트 핸즈"),
    description: text(
      "Local hands for your remote engineering team.",
      "원격 엔지니어링 팀을 위한 현장 기술 지원.",
    ),
    image: "hands",
    icon: "headset",
    skills: ["Console connectivity", "Runbook execution", "Visual checks"],
  },
  {
    id: "rack",
    slug: "server-data-center",
    anchor: "rack-and-stack",
    title: text("Rack & Stack", "랙 설치 및 장비 배치"),
    description: text(
      "Careful installation. Documented handover.",
      "정확한 장비 설치와 문서화된 인수인계.",
    ),
    image: "rack",
    icon: "layers",
    skills: ["Rack installation", "Asset checks", "Cable management"],
  },
  {
    id: "network",
    slug: "network-infrastructure",
    title: text("Network Infrastructure", "네트워크 인프라"),
    description: text(
      "Connect, migrate and troubleshoot with confidence.",
      "기업 네트워크 연결, 이전 및 문제 점검.",
    ),
    image: "network",
    icon: "network",
    skills: ["LAN/WAN", "Routers & switches", "Firewall support"],
  },
  {
    id: "datacenter",
    slug: "server-data-center",
    title: text("Data Center & Server Support", "데이터센터 및 서버 지원"),
    description: text(
      "Practical care for critical infrastructure.",
      "핵심 인프라를 위한 실무 현장 지원.",
    ),
    image: "datacenter",
    icon: "server",
    skills: ["Server hardware", "Diagnostics", "Drive replacement"],
  },
  {
    id: "desktop",
    slug: "desktop-euc-support",
    title: text("Desktop & EUC Support", "데스크톱 및 EUC 지원"),
    description: text(
      "Keep your people and devices working.",
      "업무용 장치와 사용자를 위한 IT 지원.",
    ),
    image: "desktop",
    icon: "monitor",
    skills: ["Windows 10/11", "Reimaging", "Peripheral support"],
  },
  {
    id: "workplace",
    slug: "av-workplace-technology",
    title: text("AV & Workplace Technology", "AV 및 업무 공간 기술"),
    description: text(
      "Meeting-room checks and specialist coordination.",
      "회의실 장비 점검과 전문 기술팀 협업.",
    ),
    image: "workplace",
    icon: "video",
    skills: ["Meeting-room surveys", "Equipment inventory", "AV coordination"],
  },
  {
    id: "retirement",
    slug: "it-asset-lifecycle",
    title: text(
      "IT Asset Decommissioning & Secure Disposal",
      "IT 자산 철거 및 안전한 폐기 협의",
    ),
    description: text(
      "Retire equipment with a clear chain of handover.",
      "명확한 인수인계 절차에 따른 장비 철거.",
    ),
    image: "retirement",
    icon: "recycle",
    skills: ["Asset inventory", "Rack removal", "Disposal coordination"],
  },
  {
    id: "supply",
    slug: "it-equipment-supply-fiber-optics",
    title: text(
      "IT Equipment Supply & Fiber Optics",
      "IT 장비 공급 및 광 연결 문의",
    ),
    description: text(
      "Share your specification. Request a sourcing review.",
      "장비 사양을 보내 공급 가능 여부를 확인하세요.",
    ),
    image: "supply",
    icon: "cable",
    skills: ["Hardware sourcing enquiries", "SFP / SFP+", "Fiber connectivity"],
  },
] as const;
export interface ServiceProfile {
  presentation?: EngineerPresentation;
  id: string;
  kind: "role" | "engineer";
  displayName?: string;
  languages?: string[];
  premium?: boolean;
  title: { en: string; ko: string };
  region: string;
  level: EngineerLevel;
  category: string;
  skills: string[];
  summary: { en: string; ko: string };
  hourly: number;
  photo?: string;
  initials?: string;
  experience?: {en:string;ko:string};
  qualifications: string[];
  review?: { average: number; count: number; updatedAt: string };
  completedAssignments?: number;
}
const rows: [string,string,string,string,EngineerLevel,string,string[]][] = [
  [
    "ENG-001",
    "Desktop & Network Engineer",
    "데스크톱 및 네트워크 엔지니어",
    "Seoul",
    "L2",
    "desktop",
    [
      "Windows 10/11",
      "Desktop troubleshooting",
      "Network support",
      "Microsoft Intune"
    ]
  ],
  [
    "ENG-002",
    "Network Infrastructure Engineer",
    "네트워크 인프라 엔지니어",
    "Seoul",
    "L2",
    "network",
    [
      "TCP/IP",
      "LAN/WAN",
      "Routers & switches",
      "Firewall support"
    ]
  ],
  [
    "ENG-003",
    "Server & Data Center Specialist",
    "서버 및 데이터센터 전문 역할",
    "Seoul",
    "L3",
    "datacenter",
    [
      "Server support",
      "Hardware diagnostics",
      "Rack installation"
    ]
  ],
  [
    "ENG-004",
    "General IT Support Engineer",
    "일반 IT 지원 엔지니어",
    "Seoul",
    "L1",
    "hands",
    [
      "Service desk support",
      "Device checks",
      "Asset records"
    ]
  ],
  [
    "ENG-005",
    "Microsoft Endpoint Specialist",
    "Microsoft 엔드포인트 전문 역할",
    "Seoul",
    "L2",
    "desktop",
    [
      "Microsoft Intune",
      "Windows Autopilot",
      "Active Directory",
      "Microsoft 365"
    ]
  ],
  [
    "ENG-006",
    "Network & Smart Hands Engineer",
    "네트워크 및 스마트 핸즈 엔지니어",
    "Busan",
    "L2",
    "network",
    [
      "LAN/WAN",
      "Routers & switches",
      "Service desk support"
    ]
  ],
  [
    "ENG-007",
    "Data Center Infrastructure Specialist",
    "데이터센터 인프라 전문 역할",
    "Busan",
    "L3",
    "datacenter",
    [
      "Infrastructure diagnostics",
      "Server support",
      "Change coordination"
    ]
  ],
  [
    "ENG-008",
    "Rack & Stack Engineer",
    "랙 설치 엔지니어",
    "Incheon",
    "L2",
    "rack",
    [
      "Rack & stack",
      "Cable labeling",
      "Equipment handover"
    ]
  ],
  [
    "ENG-009",
    "Fiber Optics & Structured Cabling Specialist",
    "광 연결 및 구조화 배선 전문 역할",
    "Gyeonggi-do",
    "L2",
    "network",
    [
      "Fiber connectivity",
      "Structured cabling",
      "Circuit migration"
    ]
  ],
  [
    "ENG-010",
    "IT Asset Decommissioning Specialist",
    "IT 자산 철거 전문 역할",
    "Pyeongtaek",
    "L2",
    "retirement",
    [
      "Asset identification",
      "Equipment inventory",
      "Handover records"
    ]
  ]
];
/** Public service-role templates, never ten claimed people or availability records. */
export const roleTemplates: readonly ServiceProfile[] = rows.map(
  ([id, en, ko, region, level, category, skills]) => ({
    id,
    kind: "role",
    title: text(en, ko),
    region,
    level,
    category,
    skills,
    summary: text(
      `${en} support for enterprise projects. A suitable professional and schedule are confirmed for each request.`,
      `${ko} 관련 기업 프로젝트 지원을 요청할 수 있습니다. 실제 담당자와 일정은 개별 요청 후 확인합니다.`,
    ),
    hourly: pricing.engineerHourly[level],
    qualifications: [],
  }),
);
export function publicProfiles(): readonly ServiceProfile[] {
  const genuine: ServiceProfile[] = publishedEngineers
    .filter((e) => ["L1", "L2", "L3"].includes(e.level))
    .map((e) => ({
      id: e.id,
      presentation: engineerPresentation(e),
      kind: "engineer",
      displayName: e.displayName,
      languages: e.languagesConfirmed ? [...e.languages] : [],
      premium: !!(e.premium && e.premiumApproved),
      title: text(e.title, e.titleKo || e.title),
      region: e.regions[0] || "South Korea",
      level: e.level as EngineerLevel,
      category: e.services[0] || "hands",
      skills: e.skills,
      summary: text(e.summary || e.title, e.summaryKo || e.titleKo || e.title),
      hourly:
        e.individualRateApproved && e.rates.hourly !== null && Number.isFinite(e.rates.hourly) && e.rates.hourly >= 0
          ? e.rates.hourly
          : pricing.engineerHourly[e.level as EngineerLevel],
      photo: e.photoPublicationApproved ? e.photo : undefined,
      initials: e.initialsPublicationApproved ? e.publicInitials : undefined,
      experience: e.experienceVerified && e.technicalExperience ? text(e.technicalExperience,e.technicalExperienceKo||e.technicalExperience) : undefined,
      qualifications: e.credentialsVerified ? e.certifications : [],
      ...(e.ratingVerificationStatus === "verified" &&
      e.averageRating !== undefined &&
      Number.isFinite(e.averageRating) && e.averageRating >= 1 && e.averageRating <= 5 &&
      Number.isInteger(e.verifiedReviewCount) && (e.verifiedReviewCount || 0) > 0 &&
      e.ratingLastUpdated && Number.isFinite(Date.parse(e.ratingLastUpdated))
        ? {
            review: {
              average: e.averageRating,
              count: e.verifiedReviewCount!,
              updatedAt: e.ratingLastUpdated,
            },
          }
        : {}),
      ...(e.assignmentCountVerified && e.completedAssignmentCount !== undefined && Number.isInteger(e.completedAssignmentCount) && e.completedAssignmentCount >= 0
        ? { completedAssignments: e.completedAssignmentCount }
        : {}),
    }));
  return genuine;
}
export function profileHref(profile: ServiceProfile, locale: "en" | "ko") {
  const q = new URLSearchParams({
    [profile.kind === "role" ? "requestedRole" : "preferredEngineer"]:
      profile.id,
    level: profile.level,
    city: profile.region,
    technical: profile.skills.join(", "),
    service: bookingServiceFor(profile.category),
  });
  return `${locale === "ko" ? "/ko" : ""}/book-engineer/?${q}`;
}
export function bookingServiceFor(category:string){return ({hands:"Network Smart Hands",rack:"Rack & Stack",network:"Network Installation",datacenter:"Data Center Support",desktop:"Desktop Support",workplace:"AV & Workplace Technology",retirement:"IT Asset Decommissioning & Secure Disposal",supply:"IT Equipment Supply & Fiber Optics"} as Record<string,string>)[category]||"Other Enterprise IT Services";}
