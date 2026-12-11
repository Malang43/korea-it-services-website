"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Headset,
  Server,
  Network,
  Monitor,
  Video,
  MapPin,
  Globe2,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Layers3,
  Mail,
  CarFront,
  Clock3,
} from "lucide-react";
import { BrandMark } from "./brand-mark";
import { services } from "@/content/koreatech";
import { regions } from "@/lib/coverage";
import cities from "@/data/korea-cities.json";
import { pricing, type EngineerLevel } from "@/lib/pricing";
import type { Locale } from "@/types/site";

const serviceItems = [
  {
    slug: "remote-smart-hands",
    en: "Smart Hands & Remote Hands",
    ko: "스마트 핸즈 & 리모트 핸즈",
    icon: Headset,
    image: "hands",
    tag: "ONSITE ASSISTANCE",
  },
  {
    slug: "server-data-center",
    en: "Rack & Stack",
    ko: "랙 설치 & 장비 배치",
    icon: Layers3,
    image: "rack",
    tag: "INSTALLATION",
  },
  {
    slug: "network-infrastructure",
    en: "Network Infrastructure",
    ko: "네트워크 인프라",
    icon: Network,
    image: "network",
    tag: "CONNECTIVITY",
  },
  {
    slug: "server-data-center",
    en: "Data Center & Server Support",
    ko: "데이터센터 & 서버 지원",
    icon: Server,
    image: "datacenter",
    tag: "INFRASTRUCTURE",
  },
  {
    slug: "desktop-euc-support",
    en: "Desktop & EUC Support",
    ko: "데스크톱 & EUC 지원",
    icon: Monitor,
    image: "desktop",
    tag: "END USER COMPUTING",
  },
  {
    slug: "av-workplace-technology",
    en: "AV & Workplace Technology",
    ko: "AV & 업무 공간 기술",
    icon: Video,
    image: "workplace",
    tag: "COLLABORATION",
  },
];
const roles = [
  {
    level: "L1" as EngineerLevel,
    en: "General IT Support",
    ko: "일반 IT 지원",
    skills: [
      "General IT troubleshooting",
      "Desktop & peripheral support",
      "Hardware installation",
      "Basic onsite assistance",
    ],
    kr: [
      "일반 IT 문제 해결",
      "데스크톱 및 주변기기 지원",
      "하드웨어 설치",
      "기본 현장 지원",
    ],
  },
  {
    level: "L2" as EngineerLevel,
    en: "Network & Desktop Support",
    ko: "네트워크 & 데스크톱 지원",
    skills: [
      "Routers & switches",
      "Network troubleshooting",
      "Smart Hands",
      "Microsoft endpoint support",
      "Structured cabling",
    ],
    kr: [
      "라우터 및 스위치",
      "네트워크 문제 해결",
      "스마트 핸즈",
      "Microsoft 엔드포인트 지원",
      "구조화 배선",
    ],
  },
  {
    level: "L3" as EngineerLevel,
    en: "Advanced Infrastructure Specialist",
    ko: "고급 인프라 전문가",
    skills: [
      "Advanced enterprise networking",
      "Server infrastructure",
      "Data center support",
      "Complex infrastructure troubleshooting",
    ],
    kr: [
      "고급 기업 네트워킹",
      "서버 인프라",
      "데이터센터 지원",
      "복합 인프라 문제 해결",
    ],
  },
];
export function CompactHome({
  locale,
  phone,
}: {
  locale: Locale;
  phone?: string;
}) {
  const ko = locale === "ko",
    t = (en: string, kr: string) => (ko ? kr : en),
    path = (slug = "") => `${ko ? "/ko" : ""}/${slug ? slug + "/" : ""}`;
  const [menu, setMenu] = useState(false),
    [city, setCity] = useState("Seoul"),
    [detail, setDetail] = useState<{
      title: string;
      description: string;
      skills: string[];
      href: string;
      booking?: string;
      level?: EngineerLevel;
    } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null),
    opener = useRef<HTMLElement | null>(null);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape" || dialog.current?.open) return;
      setMenu(false);
      document
        .querySelectorAll<HTMLDetailsElement>(".cp-dropdown[open]")
        .forEach((el) => {
          el.open = false;
          el.querySelector<HTMLElement>("summary")?.focus();
        });
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, []);
  function open(value: NonNullable<typeof detail>) {
    opener.current = document.activeElement as HTMLElement;
    setDetail(value);
    dialog.current?.showModal();
  }
  function close() {
    dialog.current?.close();
    opener.current?.focus();
  }
  function roleDetail(i: number) {
    const r = roles[i];
    open({
      title: `${r.level} ${t("Engineer", "엔지니어")} — ${t(r.en, r.ko)}`,
      description: t(
        "Choose capabilities that match your scope. Engineer assignment, rate and schedule require manual confirmation.",
        "작업 범위에 맞는 역량을 선택하세요. 담당 엔지니어, 요금 및 일정은 수동 확인 후 확정됩니다.",
      ),
      skills: ko ? r.kr : r.skills,
      level: r.level,
      href: path("book-engineer"),
      booking:
        path("book-engineer") +
        `?level=${r.level}&technical=${encodeURIComponent(r.level + " — " + r.en)}`,
    });
  }
  const booking = path("book-engineer"),
    quote = path("get-quotation");
  return (
    <div className="cp-home" data-theme="a">
      <a href="#main" className="skip-link">
        {t("Skip to content", "본문으로 이동")}
      </a>
      <header className="cp-header">
        <a
          className="cp-brand"
          href={path()}
          aria-label="Onsite IT Support home"
        >
          <BrandMark />
          <span>
            ONSITE IT <b>SUPPORT</b>
            <small>
              {t(
                "LOCAL ENGINEERS. GLOBAL STANDARDS.",
                "현지 엔지니어. 글로벌 기준.",
              )}
            </small>
          </span>
        </a>
        <button
          className="cp-menu"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="cp-nav"
          aria-label={t("Navigation menu", "탐색 메뉴")}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav
          id="cp-nav"
          className={menu ? "is-open" : ""}
          aria-label={t("Main navigation", "주 메뉴")}
        >
          <details className="cp-dropdown">
            <summary>
              {t("Services", "서비스")}
              <ChevronDown size={14} />
            </summary>
            <div>
              <a href={path("services")}>
                {t("All services", "전체 서비스")} <ArrowUpRight size={16} />
              </a>
              {services.map((s) => (
                <a key={s.slug} href={path(`services/${s.slug}`)}>
                  {s.title[locale]}
                </a>
              ))}
            </div>
          </details>
          <a href="#coverage" onClick={() => setMenu(false)}>
            {t("Coverage", "지원 지역")}
          </a>
          <a href={path("pricing")}>{t("Pricing", "요금")}</a>
          <a href="#engineers" onClick={() => setMenu(false)}>
            {t("Engineers", "엔지니어")}
          </a>
          <a href={path("about")}>{t("About", "회사 소개")}</a>
        </nav>
        <div className="cp-header-actions">
          <a
            className="cp-language"
            href={ko ? "/" : "/ko/"}
            lang={ko ? "en" : "ko"}
          >
            <Globe2 size={16} />
            {ko ? "EN" : "한국어"}
          </a>
          <a className="cp-button" href={booking}>
            {t("Book an Engineer", "엔지니어 예약")}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="cp-main">
        <section className="cp-hero">
          <div className="cp-hero-copy">
            <span className="cp-eyebrow">
              <i />
              {t(
                "YOUR IT FIELD SERVICE PARTNER IN KOREA",
                "대한민국 현장 IT 서비스 파트너",
              )}
            </span>
            <h1>
              {t("Enterprise IT Support.", "기업 IT 지원.")}
              <br />
              {t("On Demand in", "필요할 때, ")}{" "}
              <em>{t("South Korea.", "대한민국에서.")}</em>
            </h1>
            <p>
              {t(
                "Professional onsite engineering, network infrastructure and enterprise IT services across South Korea.",
                "대한민국 전역의 전문 현장 엔지니어링, 네트워크 인프라 및 기업 IT 서비스.",
              )}
            </p>
            <div className="cp-hero-actions">
              <a className="cp-button" href={booking}>
                {t("Book an Engineer", "엔지니어 예약")}
                <ArrowRight size={17} />
              </a>
              <a className="cp-button cp-secondary" href={quote}>
                {t("Get a Quotation", "견적 요청")}
                <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="cp-assurances">
              <span>
                <ShieldCheck size={16} />
                {t("Defined scope", "명확한 작업 범위")}
              </span>
              <span>
                <Globe2 size={16} />
                {t("Nationwide requests", "전국 서비스 요청")}
              </span>
              <span>
                <Headset size={16} />
                {t("Local coordination", "현지 업무 조율")}
              </span>
            </div>
          </div>
          <div className="cp-hero-photo">
            <Image
              src="/images/compact/hero.webp"
              alt={t(
                "Illustrative IT engineer checking connections in a data center",
                "데이터센터 연결을 점검하는 IT 엔지니어의 설명용 이미지",
              )}
              fill
              sizes="(max-width: 760px) 100vw, 42vw"
              preload
            />
            <div className="cp-image-caption">
              <span>
                <i />
                {t("ON THE GROUND. ON YOUR SIDE.", "현장에서, 함께합니다.")}
              </span>
              <small>
                {t(
                  "Infrastructure imagery · illustrative",
                  "인프라 설명용 이미지",
                )}
              </small>
            </div>
          </div>
        </section>
        <div className="cp-dashboard">
          <section className="cp-panel cp-services" id="services">
            <div className="cp-panel-heading">
              <h2>{t("Our Services", "주요 서비스")}</h2>
              <a href={path("services")}>
                {t("View all", "전체 보기")}
                <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="cp-service-grid">
              {serviceItems.map((s, i) => (
                <div className="cp-service" key={s.en}>
                  <button
                    onClick={() => {
                      const full = services.find((v) => v.slug === s.slug)!;
                      open({
                        title: t(s.en, s.ko),
                        description: full.description[locale],
                        skills: full.capabilities[locale].split("|"),
                        href: path(`services/${s.slug}`),
                      });
                    }}
                    aria-label={`${t("Explore", "자세히 보기")} ${t(s.en, s.ko)}`}
                  >
                    <div className="cp-service-image">
                      <Image
                        src={`/images/compact/${s.image}.webp`}
                        alt=""
                        fill
                        sizes="(max-width:760px) 45vw, 16vw"
                      />
                      <span className="cp-service-icon">
                        <s.icon size={17} />
                      </span>
                      <ArrowUpRight className="cp-explore" size={19} />
                    </div>
                    <h3>{t(s.en, s.ko)}</h3>
                  </button>
                  <a
                    className="cp-service-page"
                    href={path(`services/${s.slug}`)}
                  >
                    {t(
                      [
                        "Remote team assistance",
                        "Installation & deployment",
                        "Connect, migrate & troubleshoot",
                        "Hands-on infrastructure care",
                        "Enterprise workplace support",
                        "Meeting & collaboration systems",
                      ][i],
                      [
                        "원격팀 현장 지원",
                        "설치 및 구축",
                        "연결 · 이전 · 문제 해결",
                        "현장 인프라 유지보수",
                        "기업 업무 환경 지원",
                        "회의 및 협업 시스템",
                      ][i],
                    )}
                    <ArrowRight size={12} />
                  </a>
                </div>
              ))}
            </div>
          </section>
          <section className="cp-panel cp-coverage" id="coverage">
            <div className="cp-panel-heading">
              <h2>{t("Korea Coverage", "한국 지원 지역")}</h2>
              <MapPin size={19} />
            </div>
            <p className="cp-subtitle">
              {t(
                "Local expertise. Nationwide reach.",
                "현지 기술력으로 전국을 연결합니다.",
              )}
            </p>
            <div className="cp-map">
              <svg
                viewBox="0 0 520 600"
                role="group"
                aria-label={t(
                  "South Korea region selection map",
                  "대한민국 지역 선택 지도",
                )}
              >
                <image
                  href="/images/korea-coast.svg"
                  width="520"
                  height="600"
                />
                {Object.entries(cities).map(([name, data]) => (
                  <g
                    key={name}
                    role="button"
                    tabIndex={0}
                    aria-label={t(`Select ${name}`, `${name} 선택`)}
                    aria-pressed={city === name}
                    className={city === name ? "cp-city active" : "cp-city"}
                    onClick={() => setCity(name)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setCity(name);
                      }
                    }}
                  >
                    <title>{name}</title>
                    <circle
                      cx={data.point[0]}
                      cy={data.point[1]}
                      r="18"
                      className="cp-hit"
                    />
                    <circle
                      cx={data.point[0]}
                      cy={data.point[1]}
                      r={city === name ? 10 : 6}
                    />
                  </g>
                ))}
              </svg>
              <span className="cp-map-label seoul">Seoul</span>
              <span className="cp-map-label busan">Busan</span>
              <span className="cp-map-label jeju">Jeju</span>
            </div>
            <label className="cp-city-label" htmlFor="cp-city">
              {t("Select request region", "요청 지역 선택")}
            </label>
            <select
              id="cp-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              {regions.map((r) => (
                <option key={r[0]} value={r[0]}>
                  {r[ko ? 1 : 0]}
                </option>
              ))}
            </select>
            <a
              className="cp-region-link"
              href={`${booking}?city=${encodeURIComponent(city)}`}
            >
              {t("Request support in", "지원 요청:")}{" "}
              {regions.find((r) => r[0] === city)?.[ko ? 1 : 0]}
              <ArrowUpRight size={15} />
            </a>
            <p className="cp-note">
              {t(
                "Scheduling & travel confirmed per request. Locations are service regions, not offices.",
                "일정 및 출장비는 요청별로 확인합니다. 표시 지역은 사무소 위치가 아닙니다.",
              )}
            </p>
          </section>
          <section className="cp-panel cp-pricing" id="pricing">
            <div className="cp-panel-heading">
              <h2>{t("Engineer Pricing", "엔지니어 요금")}</h2>
              <span className="cp-currency">USD</span>
            </div>
            <p className="cp-subtitle">
              {t(
                "Clear scope. A confirmed quotation.",
                "명확한 범위. 확정된 견적.",
              )}
            </p>
            <div className="cp-rate-list">
              {roles.map((r, i) => (
                <button key={r.level} onClick={() => roleDetail(i)}>
                  <span>
                    <b>
                      {i === 0 ? (
                        <Monitor size={15} />
                      ) : i === 1 ? (
                        <Network size={15} />
                      ) : (
                        <Server size={15} />
                      )}
                      {r.level} {t("Engineer", "엔지니어")}
                    </b>
                    <small>{t(r.en, r.ko)}</small>
                  </span>
                  <strong>
                    <span className="cp-hourly">
                      ${pricing.engineerHourly[r.level]}
                      <small>{t("/hr", "/시간")}</small>
                    </span>
                    <ArrowUpRight size={14} />
                  </strong>
                </button>
              ))}
            </div>
            <div className="cp-travel-policy">
              <CarFront size={17} />
              <span>
                {t("Travel · max.", "출장비 · 최대")}{" "}
                <b>${pricing.travelMaximumPerSiteVisit}</b>
                <small>
                  {t(
                    "per site visit, where applicable",
                    "해당 시 현장 방문 1회 기준",
                  )}
                </small>
              </span>
            </div>
            <p className="cp-note">
              {t(
                "USD per engineer. Manual confirmation required.",
                "USD · 1명 기준. 담당자 확인 후 확정됩니다.",
              )}
            </p>
            <a className="cp-panel-link" href={path("pricing")}>
              {t("View pricing & options", "요금 및 옵션 보기")}
              <ArrowRight size={16} />
            </a>
            <a className="cp-button" href={booking}>
              {t("Request Engineer", "엔지니어 요청")}
              <ArrowUpRight size={16} />
            </a>
          </section>
          <section className="cp-panel cp-engineers" id="engineers">
            <div className="cp-panel-heading">
              <h2>{t("Engineer Categories", "엔지니어 유형")}</h2>
              <Layers3 size={19} />
            </div>
            <p className="cp-subtitle">
              {t("The right skills for your site.", "현장에 맞는 기술 역량.")}
            </p>
            <div className="cp-role-list">
              {roles.map((r, i) => (
                <button key={r.level} onClick={() => roleDetail(i)}>
                  <span className="cp-role-icon">
                    {i === 0 ? (
                      <Monitor size={21} />
                    ) : i === 1 ? (
                      <Network size={21} />
                    ) : (
                      <Server size={21} />
                    )}
                  </span>
                  <span>
                    <b>
                      {r.level} {t("Engineer", "엔지니어")}{" "}
                      <span className="cp-role-rate">
                        ${pricing.engineerHourly[r.level]}
                        {t("/hr", "/시간")}
                      </span>
                    </b>
                    <small>{t(r.en, r.ko)}</small>
                    <em>
                      {t("View capabilities", "역량 보기")}
                      <ArrowRight size={12} />
                    </em>
                  </span>
                </button>
              ))}
            </div>
            <p className="cp-note">
              {t(
                "Role categories. Assignment subject to confirmation.",
                "개인 프로필이 아닌 역할 분류입니다. 배정은 확인 후 확정됩니다.",
              )}
            </p>
          </section>
        </div>
      </main>
      <footer className="cp-contact">
        <div>
          <span className="cp-contact-icon">
            <Headset size={25} />
          </span>
          <span>
            <b>
              {t("Let’s talk about your project.", "프로젝트를 상담하세요.")}
            </b>
            <small>
              {t(
                "Local support starts with a conversation.",
                "현지 지원은 상담에서 시작됩니다.",
              )}
            </small>
          </span>
        </div>
        <a href="mailto:info@onsiteitdesk.com">
          <Mail size={18} />
          info@onsiteitdesk.com
        </a>
        {phone && <a href={`tel:${phone}`}>{phone}</a>}
        <span className="cp-location">
          <MapPin size={18} />
          {t("South Korea", "대한민국")}
        </span>
        <a className="cp-button cp-secondary" href={path("contact")}>
          {t("Contact Us", "문의하기")}
          <ArrowUpRight size={16} />
        </a>
        <div className="cp-legal">
          <span>© {new Date().getFullYear()} Onsite IT Support</span>
          <a href={path("privacy")}>{t("Privacy", "개인정보 처리방침")}</a>
          <a href={path("insights")}>{t("Resources", "자료실")}</a>
          <a href={path("industries")}>{t("Industries", "산업별 지원")}</a>
        </div>
      </footer>
      <dialog
        className="cp-dialog"
        ref={dialog}
        aria-labelledby="cp-detail-title"
        onCancel={() => opener.current?.focus()}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
            ),
          );
          const first = controls[0],
            last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <button
          className="cp-dialog-close"
          onClick={close}
          aria-label={t("Close details", "상세 정보 닫기")}
        >
          <X />
        </button>
        {detail && (
          <>
            <span className="cp-eyebrow">ONSITE IT SUPPORT · SOUTH KOREA</span>
            <h2 id="cp-detail-title">{detail.title}</h2>
            <div
              className="cp-detail-prices"
              aria-label={t("Approved hourly rates", "승인된 시간당 요금")}
            >
              {roles
                .filter((r) => !detail.level || r.level === detail.level)
                .map((r) => (
                  <div key={r.level}>
                    <Clock3 size={17} />
                    <span>{r.level}</span>
                    <strong>
                      ${pricing.engineerHourly[r.level]}
                      <small>{t("/hour", "/시간")}</small>
                    </strong>
                  </div>
                ))}
            </div>
            <div
              className="cp-detail-scroll"
              tabIndex={0}
              role="region"
              aria-label={t(
                "Capabilities and service details",
                "기술 역량 및 서비스 상세 정보",
              )}
            >
              <p>{detail.description}</p>
              <ul>
                {detail.skills.map((s) => (
                  <li key={s}>
                    <ShieldCheck size={17} />
                    {s}
                  </li>
                ))}
              </ul>
              <p className="cp-note">
                <CarFront size={16} className="cp-inline-icon" />{" "}
                {t(
                  `Applicable travel: up to $${pricing.travelMaximumPerSiteVisit} per site visit.`,
                  `해당 시 출장비: 현장 방문 1회당 최대 $${pricing.travelMaximumPerSiteVisit}.`,
                )}{" "}
                {t(
                  "Scope, rate, engineer assignment and availability require manual confirmation.",
                  "작업 범위, 요금, 엔지니어 배정 및 일정은 담당자 확인 후 확정됩니다.",
                )}
              </p>
            </div>
            <div className="cp-hero-actions">
              <a className="cp-button" href={detail.booking || booking}>
                {t("Request Engineer", "엔지니어 요청")}
                <ArrowUpRight size={16} />
              </a>
              <a
                className="cp-button cp-secondary"
                href={detail.booking ? quote : detail.href}
              >
                {detail.booking
                  ? t("Get a Quotation", "견적 요청")
                  : t("Full service details", "전체 서비스 정보")}
              </a>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
