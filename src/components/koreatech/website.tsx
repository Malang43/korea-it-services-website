import { publishedEngineers } from "@/lib/engineers";
import { siteConfig } from "@/lib/site-config";
import { RequestPrivacy } from "@/components/forms/request-privacy";
import { RequestForm, PricingPage } from "./page-interactions";
import { BookingSearch } from "@/components/forms/booking-search";
import Image from "next/image";
import { KoreaCoverage } from "./korea-coverage";
import { ServiceIllustration } from "./service-illustration";
import {
  Network,
  Server,
  Monitor,
  Cable,
  ScanLine,
  Wrench,
  Radio,
  Laptop,
  PanelsTopLeft,
  Check,
  ShieldCheck,
  ClipboardCheck,
  MapPin,
  Layers3,
} from "lucide-react";
import type { ReactNode } from "react";
import type { Locale } from "@/types/site";
import {
  bi,
  services,
  projects,
  industries,
  processSteps,
  faqs,
  serviceNote,
} from "@/content/koreatech";
import { localizedPath as path, getPage } from "@/lib/routes";
import { pageGraph } from "@/lib/structured-data";
import { Navigation, MapMotion } from "./interactions";
import { BrandMark } from "./brand-mark";
import { Gallery } from "./gallery";
import { WorldMap } from "@/components/sections/world-map";
import { fieldGuides } from "@/content/field-guides";
import { regions } from "@/lib/coverage";
import { teamPreparation } from "@/content/search";

const icons = {
  field: Wrench,
  network: Network,
  server: Server,
  remote: Radio,
  desktop: Monitor,
  endpoint: Laptop,
  asset: ScanLine,
  cable: Cable,
  av: PanelsTopLeft,
};
function Icon({ name }: { name: string }) {
  const Component = icons[name as keyof typeof icons] || Layers3;
  return <Component size={27} strokeWidth={1.5} aria-hidden="true" />;
}
function Button({
  locale,
  slug = "contact",
  children,
  secondary = false,
}: {
  locale: Locale;
  slug?: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <a
      className={`kt-button ${secondary ? "kt-button-secondary" : ""}`}
      href={path(locale, slug)}
    >
      {children}
    </a>
  );
}
function SectionHeading({
  label,
  title,
  description,
  light = false,
}: {
  label: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className={`kt-section-heading ${light ? "kt-on-dark" : ""}`}>
      <span className="kt-eyebrow">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
function Process({ locale }: { locale: Locale }) {
  return (
    <div className="kt-process">
      {processSteps.map((s, i) => (
        <article key={s.title.en}>
          <div className="kt-process-icon">
            {i === 0 ? (
              <ScanLine />
            ) : i === 1 ? (
              <ClipboardCheck />
            ) : i === 2 ? (
              <Wrench />
            ) : (
              <Check />
            )}
          </div>
          <h3>{s.title[locale]}</h3>
          <p>{s.text[locale]}</p>
        </article>
      ))}
    </div>
  );
}
function FAQ({
  locale,
  service,
}: {
  locale: Locale;
  service?: (typeof services)[number];
}) {
  const localQuestion = service
    ? {
        q: bi(
          `What is included in ${service.title.en.toLowerCase()}?`,
          `${service.title.ko}에는 어떤 작업이 포함되나요?`,
        ),
        a: bi(
          `${service.capabilities.en.split("|").join(", ")}. The exact work order, responsibilities and checks are confirmed before the engagement.`,
          `${service.capabilities.ko.split("|").join(", ")} 등을 지원합니다. 실제 작업 목록, 역할, 확인 항목은 업무 시작 전에 협의합니다.`,
        ),
      }
    : undefined;
  return (
    <div className="kt-faq">
      {[...(localQuestion ? [localQuestion] : []), ...faqs].map((f) => (
        <details key={f.q.en}>
          <summary>
            {f.q[locale]}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{f.a[locale]}</p>
        </details>
      ))}
    </div>
  );
}
function ServiceCards({
  locale,
  items = services,
}: {
  locale: Locale;
  items?: typeof services;
}) {
  return (
    <div className="kt-service-grid">
      {items.map((s) => (
        <a
          className="kt-service-card"
          key={s.slug}
          href={path(locale, `services/${s.slug}`)}
        >
          <div className="kt-service-icon">
            <Icon name={s.icon} />
          </div>
          <h3>{s.title[locale]}</h3>
          <p>{s.short[locale]}</p>
          <span className="kt-card-action">
            {locale === "ko" ? "서비스 자세히 보기" : "Explore service"}
          </span>
          <div className="kt-card-graphic" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </a>
      ))}
    </div>
  );
}
function CTA({ locale }: { locale: Locale }) {
  return (
    <section className="kt-cta">
      <div className="kt-container kt-cta-inner">
        <div>
          <span className="kt-eyebrow">
            {locale === "ko"
              ? "다음 프로젝트를 함께 준비하세요"
              : "LET’S BUILD YOUR NEXT CONNECTION"}
          </span>
          <h2>
            {locale === "ko"
              ? "한국 현장의 믿을 수 있는 IT 기술 지원이 필요하신가요?"
              : "Need reliable IT engineering support in South Korea?"}
          </h2>
          <p>
            {locale === "ko"
              ? "요구사항부터 현장 수행, 기술 인수인계까지 명확한 협업을 준비합니다."
              : "From the first technical brief to the final handover. Start with a clearly defined scope."}
          </p>
        </div>
        <Button locale={locale}>
          {locale === "ko" ? "프로젝트 문의 준비" : "Book an Engineer"}
        </Button>
      </div>
    </section>
  );
}
function Footer({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  return (
    <footer className="kt-footer">
      <div className="kt-container">
        <div className="kt-footer-grid">
          <div>
            <a className="kt-brand" href={path(locale)}>
              <BrandMark />
              <span>
                ONSITE IT{" "}<small>SUPPORT</small>
              </span>
            </a>
            <p>
              {ko
                ? "한국 현장의 IT 인프라를 함께 지원하는 기술 파트너."
                : "Your Trusted IT Infrastructure Partner in South Korea"}
            </p>
            <span className="kt-footer-location">
              <MapPin size={16} />
              {ko ? "대한민국 현장 지원" : "South Korea · Onsite engineering"}
            </span>
          </div>
          <div>
            <h2>{ko ? "서비스" : "Services"}</h2>
            {services.map((s) => (
              <a key={s.slug} href={path(locale, `services/${s.slug}`)}>
                {s.title[locale]}
              </a>
            ))}
          </div>
          <div>
            <h2>{ko ? "산업별 지원" : "Who we support"}</h2>
            {industries.map((i) => (
              <a key={i.slug} href={path(locale, `industries/${i.slug}`)}>
                {i.title[locale]}
              </a>
            ))}
          </div>
          <div>
            <h2>{ko ? "회사 및 자료" : "Company & resources"}</h2>
            <a href="mailto:info@onsiteitdesk.com">info@onsiteitdesk.com</a>
            <a href={path(locale, "book-engineer")}>
              {ko ? "엔지니어 요청" : "Book an Engineer"}
            </a>
            <a href={path(locale, "get-quotation")}>
              {ko ? "견적 요청" : "Get a Quotation"}
            </a>
            {[
              ["pricing", ko ? "요금 안내" : "Pricing"],
              ["about", ko ? "회사 소개" : "About us"],
              ["projects", ko ? "엔지니어링 경험" : "Engineering experience"],
              [
                "technology-expertise",
                ko ? "기술 역량" : "Technology expertise",
              ],
              ["insights", ko ? "자료실" : "Insights & resources"],
              ["service-areas", ko ? "지원 요청 지역" : "Service areas"],
              ["capability-statement", ko ? "역량 안내" : "Capabilities"],
              ["contact", ko ? "문의" : "Contact"],
              ["privacy", ko ? "개인정보 안내" : "Privacy notice"],
            ].map(([s, t]) => (
              <a key={s} href={path(locale, s)}>
                {t}
              </a>
            ))}
          </div>
        </div>
        <div className="kt-footer-bottom">
          <span>© {new Date().getUTCFullYear()} Onsite IT Support</span>
          <span>
            {ko
              ? "info@onsiteitdesk.com · 모든 요청은 수동 확인"
              : "info@onsiteitdesk.com · All requests require manual confirmation"}
          </span>
          <a href={path(ko ? "en" : "ko")} lang={ko ? "en" : "ko"}>
            {ko ? "English" : "한국어"}
          </a>
        </div>
      </div>
    </footer>
  );
}

function Home({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  return (
    <>
      <section className="kt-hero">
        <div className="kt-hero-grid" aria-hidden="true" />
        <div className="kt-container kt-hero-content">
          <div className="kt-hero-copy">
            <span className="kt-eyebrow kt-hero-eyebrow">
              <span />
              {ko
                ? "한국 현장 IT 인프라 엔지니어링"
                : "IT INFRASTRUCTURE. SOUTH KOREA."}
            </span>
            <h1>
              {ko ? (
                <>
                  한국 현장 IT 지원 및
                  <br />
                  필드 엔지니어링.
                  <br />
                  <em>기업 IT 인프라 지원.</em>
                </>
              ) : (
                <>
                  Onsite IT Support &{" "}
                  <br />
                  Field Engineering{" "}
                  <br />
                  <em>in South Korea.</em>
                </>
              )}
            </h1>
            <p>
              {ko
                ? "현장 IT 지원부터 네트워크, 서버 및 기업 엔드포인트까지. 한국 현장의 실무 기술로 글로벌 팀의 실행을 지원합니다."
                : "Professional onsite IT support, network infrastructure, server and enterprise technology services. Connecting global teams with practical engineering in South Korea."}
            </p>
            <div className="kt-hero-actions">
              <Button locale={locale} slug="book-engineer">
                {ko ? "엔지니어 요청" : "Book an Engineer"}
              </Button>
              <Button locale={locale} slug="get-quotation" secondary>
                {ko ? "견적 요청" : "Get a Quotation"}
              </Button>
            </div>
            <BookingSearch locale={locale} />
            <div className="kt-hero-assurance">
              <span>
                <Check size={15} />
                {ko ? "실무 엔지니어링 경험" : "Practical engineering"}
              </span>
              <span>
                <Check size={15} />
                {ko ? "원격 기술팀 협업" : "Remote team coordination"}
              </span>
            </div>
          </div>
          <div className="kt-hero-visual">
            <div className="kt-hero-photo">
              <Image
                src="/images/projects/cisco-network-deployment.webp"
                alt={
                  ko
                    ? "이전 엔지니어링 경험의 Cisco 라우터와 네트워크 랙, 식별 정보 가림 처리"
                    : "Cisco routers and enterprise network rack from prior engineering experience, identifying details redacted"
                }
                fill
                sizes="(max-width: 900px) 100vw, 48vw"
                loading="eager"
                fetchPriority="high"
              />
              <div className="kt-photo-shade" />
              <div className="kt-hero-image-label">
                <span>
                  {ko ? "현장에서 쌓은 기술 경험" : "ENGINEERING IN PRACTICE"}
                </span>
                <strong>
                  {ko
                    ? "실제 장비. 실무 경험."
                    : "Real equipment. Practical experience."}
                </strong>
              </div>
            </div>
            <div className="kt-coordination-card">
              <Network size={24} />
              <div>
                <strong>
                  {ko
                    ? "글로벌 협업, 현지 실행"
                    : "Global coordination. Local execution."}
                </strong>
                <small>
                  {ko
                    ? "대한민국 · 현장 인프라 지원"
                    : "SOUTH KOREA / ONSITE INFRASTRUCTURE"}
                </small>
              </div>
            </div>
            <div className="kt-technical-cross" aria-hidden="true">
              +
            </div>
          </div>
        </div>
        <div className="kt-container kt-hero-bottom">
          <span>
            {ko
              ? "정확한 범위. 명확한 기록. 원활한 협업."
              : "DEFINED SCOPE. CLEAR DOCUMENTATION. CONNECTED TEAMS."}
          </span>
          <a href="#capabilities">
            {ko ? "서비스 역량 살펴보기" : "Discover our capabilities"}
            <Chevron />
          </a>
        </div>
      </section>
      <section id="capabilities" className="kt-capability-strip">
        <div className="kt-container">
          {[0, 1, 2, 5, 3, 6].map((n) => (
            <a key={n} href={path(locale, `services/${services[n].slug}`)}>
              <Icon name={services[n].icon} />
              <span>
                {
                  [
                    bi("Field engineering", "현장 엔지니어링"),
                    bi("Network infrastructure", "네트워크 인프라"),
                    bi("Server support", "서버 지원"),
                    bi("Endpoint management", "엔드포인트 관리"),
                    bi("Remote hands", "리모트 핸즈"),
                    bi("Asset management", "자산 관리"),
                  ][[0, 1, 2, 5, 3, 6].indexOf(n)][locale]
                }
              </span>
            </a>
          ))}
        </div>
      </section>
      <section className="kt-section">
        <div className="kt-container">
          <div className="kt-heading-row">
            <SectionHeading
              label={ko ? "서비스 포트폴리오" : "OUR SERVICES"}
              title={
                ko
                  ? "한국 기업을 위한 IT 서비스"
                  : "Enterprise IT Services in South Korea"
              }
              description={
                ko
                  ? "장비 설치에서 일상적인 운영 지원까지, 각 현장에 필요한 작업 범위를 함께 정의합니다."
                  : "From equipment installation to the everyday needs of enterprise IT. The right assistance, scoped around your environment."
              }
            />
            <a className="kt-text-link" href={path(locale, "services")}>
              {ko ? "전체 서비스" : "View all services"}
            </a>
          </div>
          <ServiceCards locale={locale} />
        </div>
      </section>
      <KoreaCoverage locale={locale} />
      <section className="kt-global">
        <div className="kt-container">
          <div className="kt-global-top">
            <SectionHeading
              label={ko ? "글로벌 협업" : "GLOBAL REACH. LOCAL FOCUS."}
              title={
                ko
                  ? "글로벌 기업을 위한 한국 현장 IT 엔지니어링"
                  : "Local IT Engineering for Global Businesses"
              }
              description={
                ko
                  ? "해외 서비스 제공업체와 기업 IT 부서가 현장 작업을 명확하게 조율할 수 있도록 지원합니다."
                  : "A local connection for international service providers and enterprise teams. Coordinate the plan remotely. Execute the physical work locally."
              }
              light
            />
            <div className="kt-korea-label">
              <MapPin />
              <span>
                {ko ? "대한민국" : "SOUTH KOREA"}
                <strong>
                  {ko ? "현장 엔지니어링 중심" : "Our service focus"}
                </strong>
              </span>
            </div>
          </div>
          <WorldMap locale={locale} />
          <MapMotion />
          <p className="kt-map-note">
            {ko
              ? "연결선은 글로벌 협업 방식을 설명하는 예시이며 실제 고객 위치나 해외 사무소를 의미하지 않습니다. 서울은 지리적 기준점입니다."
              : "Illustrative connections show our coordination model, not verified client locations or international offices. Seoul is a geographic reference."}
          </p>
        </div>
      </section>
      <section className="kt-section">
        <div className="kt-container">
          <div className="kt-heading-row">
            <SectionHeading
              label={ko ? "실무 엔지니어링" : "ENGINEERING IN PRACTICE"}
              title={
                ko
                  ? "IT 인프라 엔지니어링 경험"
                  : "IT Infrastructure Engineering Experience"
              }
              description={
                ko
                  ? "실제 장비와 현장 작업을 통해 쌓은 이전 전문 엔지니어링 경험입니다."
                  : "Real infrastructure. Genuine technical context. Explore prior professional engineering experience."
              }
            />
            <a className="kt-text-link" href={path(locale, "projects")}>
              {ko ? "프로젝트 경험 보기" : "Explore engineering experience"}
            </a>
          </div>
          <Gallery locale={locale} compact />
          <p className="kt-caption">
            {ko
              ? "사진의 식별 정보는 영구 가림 처리했습니다. 이전 전문 경력이며 신설 회사의 계약 실적을 의미하지 않습니다."
              : "Photographs have permanent identifier redactions. These are prior professional assignments, not contracts attributed to the new company."}
          </p>
        </div>
      </section>
      <section className="kt-section kt-soft">
        <div className="kt-container kt-why">
          <SectionHeading
            label={ko ? "ONSITE IT의 접근 방식" : "WHY ONSITE IT SUPPORT"}
            title={
              ko
                ? "온사이트 IT 지원을 선택하는 이유"
                : "Why Choose Onsite IT Support?"
            }
            description={
              ko
                ? "실제 업무 경험을 바탕으로 현장 요건과 원격팀의 기대를 함께 확인합니다."
                : "Practical enterprise experience meets careful coordination. We focus on the details that make onsite work easier to manage."
            }
          />
          <div className="kt-why-grid">
            {[
              bi("Practical technical experience", "실무 기술 경험"),
              bi("Professional remote coordination", "전문적인 원격 협업"),
              bi("Flexible project-based support", "프로젝트 단위 지원"),
              bi("Clear technical documentation", "명확한 기술 문서화"),
              bi("Infrastructure expertise", "인프라 기술 역량"),
              bi("South Korea-focused execution", "한국 현장 중심 수행"),
            ].map((t, i) => (
              <div key={t.en}>
                {i % 2 ? <ClipboardCheck /> : <ShieldCheck />}
                <h3>{t[locale]}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Technology locale={locale} compact />
      <section className="kt-section kt-soft">
        <div className="kt-container">
          <SectionHeading
            label={ko ? "산업별 지원" : "BUILT FOR YOUR DELIVERY MODEL"}
            title={
              ko
                ? "MSP와 기업을 위한 현장 IT 서비스"
                : "IT Field Services for MSPs and Enterprises"
            }
          />
          <IndustryCards locale={locale} />
        </div>
      </section>
      <section className="kt-section">
        <div className="kt-container">
          <SectionHeading
            label={ko ? "진행 절차" : "HOW WE WORK"}
            title={
              ko
                ? "IT 서비스 진행 절차"
                : "Our IT Service Delivery Process"
            }
          />
          <Process locale={locale} />
        </div>
      </section>
      <section className="kt-section kt-soft">
        <div className="kt-container kt-faq-layout">
          <SectionHeading
            label={ko ? "자주 묻는 질문" : "YOUR QUESTIONS, ANSWERED"}
            title={
              ko ? "자주 묻는 질문" : "Frequently Asked Questions"
            }
          />
          <FAQ locale={locale} />
        </div>
      </section>
    </>
  );
}
function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="m5 7 5 5 5-5"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.5"
      />
    </svg>
  );
}
const technologies = [
  "Cisco",
  "Cisco Meraki",
  "Juniper",
  "Fortinet",
  "Microsoft",
  "Windows 10 / 11",
  "Microsoft Intune",
  "Windows Autopilot",
  "Active Directory",
  "Microsoft 365",
  "TCP/IP · LAN/WAN · VPN",
  "Server & network hardware",
];
function Technology({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  const ko = locale === "ko";
  return (
    <section className="kt-section">
      <div className="kt-container">
        <div className="kt-heading-row">
          <SectionHeading
            label={ko ? "기술 역량" : "TECHNOLOGY EXPERTISE"}
            title={
              ko
                ? "기업 IT 기술 역량"
                : "Enterprise IT Technology Expertise"
            }
            description={
              ko
                ? "기업 네트워크와 업무용 장비의 설치, 지원, 문제 점검 경험을 바탕으로 협업합니다."
                : "Practical experience across enterprise networking, workplace systems and infrastructure hardware."
            }
          />
          {compact && (
            <a
              className="kt-text-link"
              href={path(locale, "technology-expertise")}
            >
              {ko ? "기술 역량 보기" : "Explore our expertise"}
            </a>
          )}
        </div>
        <div className="kt-technologies">
          {technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <p className="kt-caption">
          {ko
            ? "기술 및 제품 명칭은 경험 분야를 설명하며 공식 인증, 리셀러 자격 또는 제휴 관계를 의미하지 않습니다."
            : "Technology names describe engineering experience. No official certification, reseller status or manufacturer partnership is implied."}
        </p>
        {!compact && (
          <div className="kt-grid-three kt-spaced">
            {[
              bi("Network & connectivity", "네트워크 및 연결"),
              bi("Enterprise endpoints", "기업 엔드포인트"),
              bi("Hardware & operations", "하드웨어 및 운영"),
            ].map((t, i) => (
              <article className="kt-info-card" key={t.en}>
                <Icon name={["network", "endpoint", "server"][i]} />
                <h3>{t[locale]}</h3>
                <p>
                  {
                    [
                      bi(
                        "Router and switch installation, firewall connections, physical diagnostics, structured cabling, fiber support and migration assistance.",
                        "라우터 및 스위치 설치, 방화벽 연결, 물리적 진단, 구내 배선, 광 연결 및 마이그레이션 지원.",
                      ),
                      bi(
                        "Windows deployment, Microsoft Intune investigation, Autopilot, Active Directory, Microsoft 365 and workplace device preparation.",
                        "Windows 배포, Microsoft Intune 문제 조사, Autopilot, Active Directory, Microsoft 365 및 업무용 장비 준비.",
                      ),
                      bi(
                        "Rack and stack, hardware checks, drive replacement, stock audits, equipment recovery and clear technical handovers.",
                        "랙 장착, 하드웨어 점검, 드라이브 교체, 재고 실사, 장비 회수 및 명확한 기술 인수인계.",
                      ),
                    ][i][locale]
                  }
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
function IndustryCards({ locale }: { locale: Locale }) {
  return (
    <div className="kt-industry-grid">
      {industries.map((i, n) => (
        <a
          key={i.slug}
          className="kt-industry-card"
          href={path(locale, `industries/${i.slug}`)}
        >
          <Icon name={["network", "remote", "desktop", "server", "field"][n]} />
          <h3>{i.title[locale]}</h3>
          <p>{i.text[locale]}</p>
          <span className="kt-card-action">
            {locale === "ko" ? "지원 방식 보기" : "Explore the approach"}
          </span>
        </a>
      ))}
    </div>
  );
}
function InteriorHero({ locale, slug }: { locale: Locale; slug: string }) {
  const page = getPage(slug)!;
  const service = services.find((s) => slug === `services/${s.slug}`);
  const project = projects.find((p) => slug === `projects/${p.slug}`);
  const photo = service?.photo || project?.photo;
  return (
    <section className={`kt-interior-hero ${photo ? "has-photo" : ""}`}>
      <div className="kt-container">
        <nav
          className="kt-breadcrumb"
          aria-label={locale === "ko" ? "현재 위치" : "Breadcrumb"}
        >
          <a href={path(locale)}>{locale === "ko" ? "홈" : "Home"}</a>
          <span>/</span>
          {slug.includes("/") && (
            <>
              <a href={path(locale, slug.split("/")[0])}>
                {getPage(slug.split("/")[0])?.title[locale]}
              </a>
              <span>/</span>
            </>
          )}
          <span aria-current="page">{page.title[locale]}</span>
        </nav>
        <div className="kt-interior-hero-grid">
          <div>
            <span className="kt-eyebrow">
              {project
                ? locale === "ko"
                  ? "이전 전문 엔지니어링 경험"
                  : "PRIOR PROFESSIONAL ENGINEERING EXPERIENCE"
                : "ONSITE IT SUPPORT / SOUTH KOREA"}
            </span>
            <h1>{page.title[locale]}</h1>
            <p>{page.description[locale]}</p>
            {slug !== "contact" && (
              <Button locale={locale}>
                {locale === "ko"
                  ? "프로젝트 문의 준비"
                  : "Discuss your requirements"}
              </Button>
            )}
          </div>
          <div
            className={`kt-interior-visual ${photo ? "" : "kt-diagram"}`}
            style={
              {
                "--diagram-accent": `hsl(${185 + (services.indexOf(service!) + 1) * 5} 80% 58%)`,
              } as React.CSSProperties
            }
          >
            {photo ? (
              <Image
                src={`/images/projects/${photo}.webp`}
                alt={
                  locale === "ko"
                    ? "식별 정보가 가려진 이전 현장 엔지니어링 사진"
                    : "Prior onsite engineering photograph with identifying details redacted"
                }
                fill
                sizes="(max-width: 800px) 100vw, 42vw"
                loading="eager"
                fetchPriority="high"
              />
            ) : (
              <TechnicalDiagram
                icon={service?.icon || "network"}
                label={
                  service?.short[locale] ||
                  (locale === "ko"
                    ? "정확한 범위 · 명확한 협업"
                    : "DEFINED SCOPE · CONNECTED TEAMS")
                }
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
function TechnicalDiagram({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="kt-technical-diagram">
      <div className="kt-diagram-orbit" />
      <div className="kt-diagram-orbit inner" />
      <div className="kt-diagram-core">
        <Icon name={icon} />
      </div>
      <span className="kt-diagram-node n1">
        <Server />
      </span>
      <span className="kt-diagram-node n2">
        <Monitor />
      </span>
      <span className="kt-diagram-node n3">
        <Network />
      </span>
      <p>{label}</p>
    </div>
  );
}
function ServiceDetail({
  locale,
  service: s,
}: {
  locale: Locale;
  service: (typeof services)[number];
}) {
  const ko = locale === "ko";
  return (
    <>
      <section className="kt-section">
        <div className="kt-container kt-detail-grid">
          <div>
            <SectionHeading
              label={ko ? "기술 지원 범위" : "TECHNICAL CAPABILITIES"}
              title={s.short[locale]}
            />
            <p className="kt-body-large">{s.description[locale]}</p>
            {serviceNote(s.slug, locale) && (
              <aside className="kt-note">{serviceNote(s.slug, locale)}</aside>
            )}
            <h3 className="kt-spaced">
              {ko ? "일반적인 활용 사례" : "Typical use cases"}
            </h3>
            <ul className="kt-check-list">
              {s.uses[locale].split("|").map((u) => (
                <li key={u}>
                  <Check size={18} />
                  {u}
                </li>
              ))}
            </ul>
            <h3 className="kt-spaced">
              {ko ? "작업 전 준비" : "Prepare before the visit"}
            </h3>
            <p>
              {ko
                ? `${s.title.ko} 요청 시 장비 모델, 현장 위치, 희망 일정, 출입 승인 상태와 원격 담당자를 알려 주세요. ${s.capabilities.ko.split("|")[0]} 관련 작업도 승인된 범위와 현장 조건을 먼저 확인합니다. 민감한 접근 정보는 공개 양식에 넣지 마세요.`
                : `For ${s.title.en.toLowerCase()}, share equipment models, the site location, preferred schedule, access approval status and your remote technical contact. Work involving ${s.capabilities.en.split("|")[0].toLowerCase()} still requires an approved scope and suitable site conditions. Keep sensitive access details out of public forms.`}
            </p>
            <p>
              {ko
                ? "완료 작업, 관찰 결과, 시험 및 미확인 사항을 기록하고 고객 담당자와 인수 기준을 협의합니다. 요청 접수는 일정, 가용 여부 또는 비용 확정이 아닙니다."
                : "Agree the handover evidence: completed actions, observations, test results and unresolved items. A submitted request does not confirm the schedule, availability or pricing."}
            </p>
            <div className="kt-hero-actions">
              <Button locale={locale} slug="book-engineer">
                {ko ? "엔지니어 요청" : "Book an Engineer"}
              </Button>
              <Button locale={locale} slug="get-quotation" secondary>
                {ko ? "견적 요청" : "Get a Quotation"}
              </Button>
            </div>
            <p>
              <a
                className="kt-text-link"
                href={path(locale, "insights/onsite-project-checklist")}
              >
                {ko
                  ? "현장 작업 준비 체크리스트"
                  : "Onsite work order checklist"}
              </a>
            </p>
          </div>
          <div className="kt-capabilities">
            <ServiceIllustration kind={s.icon} locale={locale} />
            <h3>{ko ? "지원 작업" : "What we can assist with"}</h3>
            <ul>
              {s.capabilities[locale].split("|").map((c) => (
                <li key={c}>
                  <Check size={16} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="kt-section kt-soft">
        <div className="kt-container">
          <SectionHeading
            label={ko ? "수행 절차" : "DELIVERY PROCESS"}
            title={
              ko
                ? "현장 작업 전, 함께 확인합니다."
                : "Aligned before we arrive."
            }
          />
          <Process locale={locale} />
        </div>
      </section>
      <section className="kt-section">
        <div className="kt-container">
          <SectionHeading
            label={ko ? "협업 대상" : "INDUSTRIES SERVED"}
            title={
              ko
                ? "고객사의 운영 방식에 맞춘 협업."
                : "Designed around your delivery team."
            }
          />
          <div className="kt-industry-tags">
            {industries.map((i) => (
              <a key={i.slug} href={path(locale, `industries/${i.slug}`)}>
                {i.title[locale]}
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="kt-section kt-soft">
        <div className="kt-container kt-faq-layout">
          <SectionHeading
            label="FAQ"
            title={ko ? "서비스 관련 안내" : "Plan your engagement."}
          />
          <FAQ locale={locale} service={s} />
        </div>
      </section>
      <section className="kt-section">
        <div className="kt-container">
          <SectionHeading
            label={ko ? "함께 검토할 서비스" : "RELATED SERVICES"}
            title={
              ko ? "프로젝트에 필요한 추가 지원." : "Build a complete scope."
            }
          />
          <ServiceCards
            locale={locale}
            items={services
              .filter((x) => x.slug !== s.slug)
              .slice(
                Math.max(0, services.indexOf(s) - 1),
                Math.max(0, services.indexOf(s) - 1) + 3,
              )}
          />
        </div>
      </section>
    </>
  );
}
function ProjectDetail({
  locale,
  project: p,
}: {
  locale: Locale;
  project: (typeof projects)[number];
}) {
  const ko = locale === "ko";
  return (
    <section className="kt-section">
      <div className="kt-container kt-case-layout">
        <div>
          <div className="kt-note">
            {ko
              ? "이 사례는 이전 전문 엔지니어링 경험입니다. 온사이트 IT 지원이 체결한 계약이나 고객 관계를 의미하지 않습니다."
              : "This case describes prior professional engineering experience. It does not represent a contract or customer relationship held by Onsite IT Support."}
          </div>
          <h2>{ko ? "기술적 배경" : "Technical context"}</h2>
          <p>{p.context[locale]}</p>
          <h2>{ko ? "과제" : "The challenge"}</h2>
          <p>{p.challenge[locale]}</p>
          <h2>
            {ko ? "작업 범위 및 수행 활동" : "Scope & activities performed"}
          </h2>
          <ul className="kt-check-list">
            {p.work[locale].split("|").map((w) => (
              <li key={w}>
                <Check size={18} />
                {w}
              </li>
            ))}
          </ul>
          <h2>
            {ko
              ? "확인된 결과 및 한계"
              : "Verified activities & outcome boundaries"}
          </h2>
          <p>{p.outcome[locale]}</p>
          {p.photo && (
            <figure className="kt-case-photo">
              <Image
                src={`/images/projects/${p.photo}.webp`}
                alt={p.title[locale]}
                width={1440}
                height={1080}
                sizes="(max-width: 800px) 100vw, 65vw"
              />
              <figcaption>
                {ko
                  ? "실제 현장 사진 · 식별 정보 영구 가림 처리"
                  : "Genuine onsite photograph · Identifying details permanently redacted"}
              </figcaption>
            </figure>
          )}
        </div>
        <aside className="kt-case-aside">
          <span className="kt-eyebrow">
            {ko ? "기술 정보" : "TECHNICAL NOTES"}
          </span>
          <h3>{ko ? "장비 및 기술" : "Equipment & technology"}</h3>
          <p>{p.technology}</p>
          <h3>{ko ? "경험 구분" : "Experience classification"}</h3>
          <p>
            {ko
              ? "이전 전문 경력. 고객사, 작업 날짜, 가치는 공개하지 않습니다."
              : "Prior professional assignments. Customer identities, dates and project values are not published."}
          </p>
          <a className="kt-text-link" href={path(locale, "projects")}>
            {ko ? "모든 경험 보기" : "Explore all experience"}
          </a>
        </aside>
      </div>
    </section>
  );
}
function Projects({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  return (
    <>
      <section className="kt-section">
        <div className="kt-container">
          <div className="kt-note">
            {ko
              ? "모든 사례는 이전 전문 엔지니어링 경험을 바탕으로 합니다. 신설 회사의 계약 실적이나 파트너 관계를 주장하지 않습니다."
              : "All cases are based on prior professional engineering assignments. They are not presented as contracts or partnerships of the new company."}
          </div>
          <Gallery locale={locale} />
        </div>
      </section>
      <section className="kt-section kt-soft">
        <div className="kt-container">
          <SectionHeading
            label={ko ? "경험 사례" : "EXPERIENCE NOTES"}
            title={
              ko
                ? "업무 범위와 확인된 활동을 구체적으로."
                : "The scope behind the experience."
            }
          />
          <div className="kt-project-grid">
            {projects.map((p) => (
              <a
                className="kt-project-card"
                key={p.slug}
                href={path(locale, `projects/${p.slug}`)}
              >
                {p.photo ? (
                  <div className="kt-project-photo">
                    <Image
                      src={`/images/projects/${p.photo}.webp`}
                      alt={p.title[locale]}
                      fill
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />
                  </div>
                ) : (
                  <div className="kt-project-abstract">
                    <Icon
                      name={p.category === "network" ? "network" : "endpoint"}
                    />
                    <span>
                      {ko
                        ? "전문 엔지니어링 경험"
                        : "PROFESSIONAL ENGINEERING EXPERIENCE"}
                    </span>
                  </div>
                )}
                <div>
                  <span className="kt-eyebrow">
                    {p.category === "network"
                      ? ko
                        ? "네트워크 인프라"
                        : "NETWORK INFRASTRUCTURE"
                      : ko
                        ? "기업 업무 환경"
                        : "ENTERPRISE WORKPLACE"}
                  </span>
                  <h3>{p.title[locale]}</h3>
                  <p>{p.context[locale]}</p>
                  <span className="kt-card-action">
                    {ko ? "경험 사례 보기" : "Read experience note"}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function About({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  return (
    <>
      <section className="kt-section">
        <div className="kt-container kt-detail-grid">
          <SectionHeading
            label={ko ? "소개" : "ABOUT ONSITE IT"}
            title={
              ko
                ? "한국 현장에 집중하는 독립 IT 서비스 브랜드."
                : "A local focus. An engineering mindset."
            }
          />
          <div className="kt-prose">
            <p>
              {ko
                ? "온사이트 IT 지원은 국내외 기업의 한국 현장 IT 인프라 작업을 지원하기 위한 독립 서비스 브랜드입니다. 실제 엔지니어링 경험을 바탕으로 업무 범위, 기술 협업, 명확한 기록을 중요하게 생각합니다."
                : "Onsite IT Support is an independent IT services brand focused on supporting local and international businesses with onsite infrastructure work in South Korea. Its approach is grounded in practical engineering experience, technical coordination and clear records."}
            </p>
            <p>
              {ko
                ? "현장 기술 지원, 네트워크 및 서버, 엔드포인트 배포, 자산 확인과 원격팀 협업 경험을 서비스의 기반으로 삼습니다. 이전 경력은 신설 회사의 고객 계약과 구분하여 소개합니다."
                : "The service portfolio draws on experience in desktop and network support, server assistance, endpoint deployment, equipment lifecycle work and remote engineering coordination. Previous assignments are described separately from the new company's commercial activity."}
            </p>
            <p>
              {ko
                ? "info@onsiteitdesk.com 또는 웹사이트 요청 양식으로 문의하세요. 작업 위치, 일정, 담당자, 계약 조건과 인수인계 기준은 개별 프로젝트의 기술 범위에 따라 확인합니다."
                : "Contact info@onsiteitdesk.com or use the website request forms. Location, timing, responsibilities, contracting terms and handover criteria are confirmed for each proposed engagement."}
            </p>
            <p>
              {ko
                ? "온사이트 IT 지원은 한국기술교육대학교 또는 다른 유사 명칭의 기관과 무관한 독립 브랜드입니다."
                : "Onsite IT Support is independent and is not affiliated with Korea University of Technology and Education or other similarly named institutions."}
            </p>
          </div>
        </div>
      </section>
      <section className="kt-section kt-soft">
        <div className="kt-container">
          <SectionHeading
            label={ko ? "업무 원칙" : "OUR WORKING PRINCIPLES"}
            title={
              ko
                ? "기술 지원은 명확한 협의에서 시작됩니다."
                : "Start with clarity. Deliver with care."
            }
          />
          <Process locale={locale} />
        </div>
      </section>
      <Technology locale={locale} compact />
    </>
  );
}
function Resources({ locale, slug }: { locale: Locale; slug: string }) {
  const ko = locale === "ko";
  const guides = [
    ...fieldGuides,
    {
      slug: "onsite-project-checklist",
      title: bi(
        "Preparing an onsite IT work order",
        "현장 IT 작업 지시서 준비",
      ),
      text: bi(
        "The information your onsite engineer needs before the first visit.",
        "첫 방문 전 현장 엔지니어에게 필요한 정보를 정리합니다.",
      ),
      sections: [
        {
          title: bi("Define the site and access", "현장 및 접근 요건 정의"),
          text: bi(
            "Record the city, site contact, entry approval process, safety requirements and permitted work areas. Confirm who authorizes access. Share sensitive access details only through an approved secure channel.",
            "도시, 현장 담당자, 출입 승인 절차, 안전 요건, 작업 가능 구역을 기록합니다. 접근 승인 권한자를 확인하고 민감한 출입 정보는 승인된 보안 채널로 공유합니다.",
          ),
        },
        {
          title: bi("Identify equipment and tasks", "장비 및 작업 목록 확인"),
          text: bi(
            "Provide manufacturer, model, rack location and the required physical actions. Distinguish inspection from replacement and onsite assistance from remote configuration ownership. Do not attach confidential identifiers to a public form.",
            "제조사, 모델, 랙 위치, 필요한 물리적 작업을 정리합니다. 점검과 교체, 현장 지원과 원격 구성 책임을 구분합니다. 공개 양식에는 기밀 식별 정보를 첨부하지 않습니다.",
          ),
        },
        {
          title: bi("Agree the handover", "인수인계 방식 협의"),
          text: bi(
            "Set the evidence required: task checklist, observations, test results and follow-up items. Agree whether privacy-reviewed photographs are appropriate and who accepts the handover. Completion of a physical task does not by itself confirm end-to-end service recovery.",
            "작업 체크리스트, 관찰 내용, 시험 결과, 후속 조치 등 필요한 기록을 정합니다. 개인정보를 검토한 사진의 적절성과 인수인계 승인자를 확인합니다. 물리적 작업 완료만으로 전체 서비스 복구가 확인되는 것은 아닙니다.",
          ),
        },
      ],
    },
    {
      slug: "network-change-readiness",
      title: bi(
        "Network change & rollback readiness",
        "네트워크 변경 및 롤백 준비",
      ),
      text: bi(
        "Prepare physical connectivity, remote coordination and decision points before a migration.",
        "마이그레이션 전 물리적 연결, 원격 협업, 판단 기준을 준비합니다.",
      ),
      sections: [
        {
          title: bi("Capture the current state", "현재 상태 기록"),
          text: bi(
            "Agree the rack and device identification method, port map and existing patching record. Keep customer labels and circuit details in the approved project record, not public material.",
            "랙 및 장비 식별 방식, 포트 구성, 기존 패치 기록을 확인합니다. 고객 라벨과 회선 정보는 승인된 프로젝트 기록으로 관리하고 공개 자료에 포함하지 않습니다.",
          ),
        },
        {
          title: bi("Define checks and ownership", "확인 항목 및 책임 정의"),
          text: bi(
            "Confirm console access, the remote engineering contact and the test steps. Identify who validates the network configuration and authorizes each change. Physical link indicators are observations, not proof of application availability.",
            "콘솔 접근, 원격 담당자, 시험 절차를 확인합니다. 네트워크 구성 검증과 각 변경의 승인 권한자를 지정합니다. 링크 표시등 관찰만으로 애플리케이션 가용성이 입증되지는 않습니다.",
          ),
        },
        {
          title: bi("Prepare a rollback decision", "롤백 판단 준비"),
          text: bi(
            "Document the previous connections and the approved restoration sequence. Agree the decision deadline, rollback authority and communications before the window begins. Record what was attempted and what remains unverified at handover.",
            "기존 연결과 승인된 복원 순서를 문서화합니다. 작업 전 판단 시점, 롤백 권한, 연락 방식을 협의합니다. 인수인계 시 시도한 작업과 미확인 사항을 기록합니다.",
          ),
        },
      ],
    },
  ];
  const guide = guides.find((g) => slug === `insights/${g.slug}`);
  return (
    <section className="kt-section">
      <div className="kt-container">
        {guide ? (
          <article className="kt-article">
            <span className="kt-eyebrow">
              {ko ? "실무 준비 자료" : "PRACTICAL PREPARATION GUIDE"}
            </span>
            {guide.sections.map((s) => (
              <section key={s.title.en}>
                <h2>{s.title[locale]}</h2>
                <p>{s.text[locale]}</p>
              </section>
            ))}
            {fieldGuides.some((item) => item.slug === guide.slug) && (
              <>
                <p className="kt-caption">
                  {ko
                    ? "게시일: 2026년 12월 7일 · 온사이트 IT 지원"
                    : "Published 7 December 2026 · Onsite IT Support"}
                </p>
                <p>
                  <a
                    className="kt-text-link"
                    href={path(
                      locale,
                      guide.slug === "rack-and-stack-readiness"
                        ? "services/server-data-center"
                        : "services/remote-smart-hands",
                    )}
                  >
                    {ko
                      ? "관련 서비스 범위 확인"
                      : "Review the relevant service scope"}
                  </a>
                </p>
                <p>
                  {ko
                    ? "설치 작업 전 해당 모델의 제조사 문서를 확인하세요: "
                    : "Before installation, consult the manufacturer's model-specific documentation: "}
                  <a
                    className="kt-text-link"
                    href="https://www.cisco.com/c/en/us/support/index.html"
                  >
                    Cisco Support
                  </a>
                  {" · "}
                  <a
                    className="kt-text-link"
                    href="https://www.dell.com/support/home/en-us/products"
                  >
                    Dell Product Support
                  </a>
                  .{" "}
                  {ko
                    ? "이 링크는 제조사 인증이나 파트너 관계를 의미하지 않습니다."
                    : "These references do not imply certification or a vendor partnership."}
                </p>
                <div className="kt-hero-actions">
                  <Button locale={locale} slug="book-engineer">
                    {ko ? "엔지니어 요청" : "Book an Engineer"}
                  </Button>
                  <Button locale={locale} slug="get-quotation" secondary>
                    {ko ? "견적 요청" : "Get a Quotation"}
                  </Button>
                </div>
              </>
            )}
            <a className="kt-text-link" href={path(locale, "insights")}>
              {ko ? "전체 자료 보기" : "All resources"}
            </a>
          </article>
        ) : (
          <div className="kt-grid-two">
            {guides.map((g) => (
              <a
                className="kt-resource-card"
                key={g.slug}
                href={path(locale, `insights/${g.slug}`)}
              >
                <ClipboardCheck />
                <span className="kt-eyebrow">
                  {ko ? "현장 준비 가이드" : "FIELD PREPARATION GUIDE"}
                </span>
                <h2>{g.title[locale]}</h2>
                <p>{g.text[locale]}</p>
                <span className="kt-card-action">
                  {ko ? "자료 읽기" : "Read the guide"}
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
function Interior({ locale, slug }: { locale: Locale; slug: string }) {
  const ko = locale === "ko";
  if (slug === "service-areas")
    return (
      <section className="kt-section">
        <div className="kt-container kt-article">
          <h2>
            {ko
              ? "현장 위치를 기준으로 계획합니다"
              : "Plan around the actual site"}
          </h2>
          <p>
            {ko
              ? "아래 지역은 지원을 요청할 수 있는 위치이며 지점, 상주 인력 또는 가용 일정의 보장이 아닙니다. 고객의 현장, 필요한 기술, 출장 조건과 출입 승인을 확인한 후 작업 가능 여부를 안내합니다."
              : "These are request locations, not offices, resident engineer locations or guaranteed availability. Feasibility depends on the actual site, required skills, travel arrangements and entry approval."}
          </p>
          <h2>{ko ? "서울·인천·경기도" : "Seoul, Incheon and Gyeonggi-do"}</h2>
          <p>
            {ko
              ? "서울 사무실, 인천 시설, 수원·평택 등 경기도 현장은 정확한 주소와 건물 출입 절차를 확인합니다. 도시가 같아도 이동 시간, 주차, 장비 반입과 시설 담당자 동행 조건에 따라 계획이 달라질 수 있습니다."
              : "For Seoul offices, Incheon facilities and Gyeonggi-do sites including Suwon and Pyeongtaek, confirm the exact address and building access process. Travel time, parking, equipment intake and facility escort requirements can vary even within one city."}
          </p>
          <h2>{ko ? "기타 국내 지역" : "Other South Korean regions"}</h2>
          <p>
            {ko
              ? "대전·세종의 업무 현장, 부산·울산의 사업장과 대구·광주·제주 등 지역 요청은 이동, 숙박 필요 여부, 장비 도착과 작업 시간을 함께 검토합니다. 전국 동일 요금이나 즉시 출동을 약속하지 않습니다."
              : "Requests in Daejeon, Sejong, Busan, Ulsan, Daegu, Gwangju, Jeju and other regions need a review of travel, possible accommodation, equipment delivery and the work window. Nationwide flat pricing and immediate dispatch are not promised."}
          </p>
          <ul className="kt-check-list">
            {regions.map((r) => (
              <li key={r[0]}>{r[ko ? 1 : 0]}</li>
            ))}
          </ul>
          <h2>
            {ko
              ? "지역 지원 요청 시 필요한 정보"
              : "Information for a regional request"}
          </h2>
          <p>
            {ko
              ? "도시와 우편번호, 서비스, 장비 종류, 예상 시간, Asia/Seoul 기준 희망 날짜, 출입 신청 기한과 원격 담당자의 연락 가능 시간을 알려 주세요. 정확한 현장 위치와 민감한 출입 정보는 승인된 채널로 확인합니다. 엔지니어 가용 여부와 비용은 담당자 협의 후 확정합니다."
              : "Provide the city and postcode, service, equipment category, expected duration, preferred date in Asia/Seoul, access application deadline and remote contact window. Confirm precise site details and sensitive access information through an approved channel. Engineer availability and costs require manual agreement."}
          </p>
          <p>
            <a className="kt-text-link" href={path(locale, "services")}>
              {ko ? "서비스 범위 확인" : "Review service scope"}
            </a>
          </p>
          <div className="kt-hero-actions">
            <Button locale={locale} slug="book-engineer">
              {ko ? "엔지니어 요청" : "Book an Engineer"}
            </Button>
            <Button locale={locale} slug="get-quotation" secondary>
              {ko ? "견적 요청" : "Get a Quotation"}
            </Button>
          </div>
        </div>
      </section>
    );
  const s = services.find((s) => slug === `services/${s.slug}`),
    p = projects.find((p) => slug === `projects/${p.slug}`),
    industry = industries.find((i) => slug === `industries/${i.slug}`);
  if (s) return <ServiceDetail locale={locale} service={s} />;
  if (p) return <ProjectDetail locale={locale} project={p} />;
  if (industry)
    return (
      <>
        <section className="kt-section">
          <div className="kt-container kt-detail-grid">
            <div>
              <SectionHeading
                label={ko ? "협업 방식" : "HOW WE SUPPORT YOUR TEAM"}
                title={industry.title[locale]}
                description={industry.text[locale]}
              />
              <p>{teamPreparation[industry.slug]?.[locale]}</p>
              <div className="kt-hero-actions">
                <Button locale={locale} slug="book-engineer">
                  {ko ? "엔지니어 요청" : "Book an Engineer"}
                </Button>
                <Button locale={locale} slug="get-quotation" secondary>
                  {ko ? "견적 요청" : "Get a Quotation"}
                </Button>
              </div>
            </div>
            <div className="kt-capabilities">
              <h3>
                {ko ? "프로젝트 전 확인 사항" : "What we agree before work"}
              </h3>
              <ul>
                {[
                  bi(
                    "Technical scope and authorized actions",
                    "기술 범위 및 승인 작업",
                  ),
                  bi(
                    "Remote escalation and site access",
                    "원격 에스컬레이션 및 현장 출입",
                  ),
                  bi(
                    "Schedule and resource availability",
                    "일정 및 인력 가용성",
                  ),
                  bi(
                    "Reporting and acceptance criteria",
                    "보고 및 인수인계 기준",
                  ),
                ].map((t) => (
                  <li key={t.en}>
                    <Check size={16} />
                    {t[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="kt-section kt-soft">
          <div className="kt-container">
            <Process locale={locale} />
          </div>
        </section>
        <section className="kt-section">
          <div className="kt-container">
            <SectionHeading
              label={ko ? "관련 기술 지원" : "RELEVANT CAPABILITIES"}
              title={
                ko
                  ? "함께 구성하는 기술 지원 범위."
                  : "Scope the right technical support."
              }
            />
            <ServiceCards
              locale={locale}
              items={
                industry.slug === "data-center-operators"
                  ? services.filter((s) =>
                      ["server", "remote", "cable"].includes(s.icon),
                    )
                  : industry.slug === "enterprise-organizations"
                    ? services.filter((s) =>
                        ["desktop", "endpoint", "asset"].includes(s.icon),
                      )
                    : services.slice(0, 3)
              }
            />
          </div>
        </section>
      </>
    );
  if (slug === "services" || slug === "capability-statement")
    return (
      <>
        <section className="kt-section">
          <div className="kt-container">
            <ServiceCards locale={locale} />
            <p className="kt-caption">
              {ko
                ? "프로젝트 범위와 가용성은 별도 확인이 필요합니다. 인증 데이터 파기 및 전문 GPU 엔지니어링은 확인된 역량에 포함되지 않습니다."
                : "Scope and availability require confirmation. Certified data destruction and specialist GPU engineering are outside the confirmed capabilities."}
            </p>
          </div>
        </section>
        <section className="kt-section kt-soft">
          <div className="kt-container">
            <Process locale={locale} />
          </div>
        </section>
      </>
    );
  if (slug === "industries")
    return (
      <section className="kt-section">
        <div className="kt-container">
          <IndustryCards locale={locale} />
        </div>
      </section>
    );
  if (slug === "pricing") return <PricingPage locale={locale} serviceOptions={services.map(s => ({ slug: s.slug, title: s.title[locale] }))} />;
  if (slug === "projects") return <Projects locale={locale} />;
  if (slug === "technology-expertise") return <Technology locale={locale} />;
  if (slug === "about") return <About locale={locale} />;
  if (slug.startsWith("insights"))
    return <Resources locale={locale} slug={slug} />;
  if (slug === "book-engineer")
    return (
      <RequestForm
        approvedEngineers={publishedEngineers}
        locale={locale}
        kind="booking"
        whatsappUrl={siteConfig.whatsappUrl}
      />
    );
  if (slug === "get-quotation")
    return (
      <RequestForm
        approvedEngineers={publishedEngineers}
        locale={locale}
        kind="quotation"
        whatsappUrl={siteConfig.whatsappUrl}
      />
    );
  if (slug === "contact")
    return (
      <RequestForm
        approvedEngineers={publishedEngineers}
        locale={locale}
        kind="quotation"
        whatsappUrl={siteConfig.whatsappUrl}
      />
    );
  if (slug === "privacy") return <RequestPrivacy locale={locale} />;
  return null;
}
export function KoreatechPage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const page = getPage(slug)!;
  const graph = pageGraph(
    slug,
    locale,
    page.title[locale],
    page.description[locale],
  );
  return (
    <div className={slug === "" ? "kt-site kt-home" : "kt-site"}>
      <a href="#main" className="skip-link">
        {locale === "ko" ? "본문으로 이동" : "Skip to content"}
      </a>
      <Navigation locale={locale} slug={slug} serviceLinks={services.map(s => ({ slug: s.slug, title: s.title[locale] }))} />
      <main id="main" tabIndex={-1}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
          }}
        />
        {slug === "" ? (
          <Home locale={locale} />
        ) : (
          <>
            <InteriorHero locale={locale} slug={slug} />
            <Interior locale={locale} slug={slug} />
          </>
        )}
        {slug !== "contact" && slug !== "privacy" && <CTA locale={locale} />}
      </main>
      <Footer locale={locale} />
    </div>
  );
}
