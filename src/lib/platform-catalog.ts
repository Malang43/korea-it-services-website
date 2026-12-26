import { pricing, type EngineerLevel } from "./pricing";
import { publishedEngineers } from "./engineers";
import {engineerPresentation,type EngineerPresentation} from './engineer-presentation';
import {text} from './platform-service-catalog';
export {text,platformServices} from './platform-service-catalog';
export {localizedSkill,profileHref,bookingServiceFor} from './profile-links';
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
