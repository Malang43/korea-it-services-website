import { CommercialScope } from "./commercial-scope";
import {EmergencySupport} from './emergency-support';
import Image from "next/image";
import {
  ArrowUpRight,
  ShieldCheck,
  Clock3,
  MapPin,
  Search,
  UserRound,
  ClipboardCheck,
  CalendarDays,
} from "lucide-react";
import type { Locale } from "@/types/site";
import { localizedPath as epPath } from "@/lib/routes";
import { publicProfiles } from "@/lib/platform-catalog";
import {
  PlatformHeader,
  SupportConsole,
  type PlatformContacts,
} from "./platform-ui";
import { PlatformFooter } from "./platform-footer";
import {
  EngineerSection,
  LandscapeCoverage,
} from "./enterprise-home-interactions";
import { ServiceSection } from "./enterprise-services";
const technologies = [
  "Cisco",
  "Cisco Meraki",
  "Juniper",
  "Fortinet",
  "Microsoft",
  "Microsoft Intune",
  "Windows",
  "Active Directory",
  "Microsoft 365",
  "Windows Autopilot",
];
export function EnterpriseHome({
  locale,
  contacts,
}: {
  locale: Locale;
  contacts: PlatformContacts;
}) {
  const ko = locale === "ko",
    t = (a: string, b: string) => (ko ? b : a);
  return (
    <div className="ep-site">
      <a className="skip-link" href="#main">
        {t("Skip to content", "본문으로 이동")}
      </a>
      <PlatformHeader locale={locale} />
      <main id="main" tabIndex={-1}>
        <section className="ep-hero ep-branded-hero">
          <div className="ep-hero-art">
            <Image
              className="ep-branded-engineer"
              src="/images/compact/branded-engineer-1440.webp"
              alt={t(
                "AI-generated illustrative Onsite IT Desk engineer in navy reflective workwear; not an actual employee",
                "실제 직원이 아닌 AI 설명용 이미지: 반사띠 작업복을 입은 Onsite IT Desk 엔지니어",
              )}
              fill
              sizes="(max-width: 760px) 100vw, (max-width: 1100px) 70vw, 50vw"
              loading="eager"
              fetchPriority="high"
            />
            <div className="ep-hero-grid" />
          </div>
          <div className="ep-hero-content">
            <span className="ep-kicker">
              <i />
              {t(
                "YOUR IT FIELD SERVICE PARTNER IN KOREA",
                "한국 현장 IT 서비스 파트너",
              )}
            </span>
            <h1>
              {t("Enterprise IT Support.", "기업 IT 지원.")}
              <br />
              <em>
                {t("On Demand in South Korea.", "대한민국에서, 필요한 순간.")}
              </em>
            </h1>
            <p>
              {t(
                "Local Engineers. Global IT Support.",
                "현지 엔지니어. 글로벌 IT 지원.",
              )}
            </p>
            <div className="ep-actions">
              <a className="ep-button" href={epPath(locale, "book-engineer")}>
                <CalendarDays size={19}/>{t("Book an Engineer", "엔지니어 예약")}<ArrowUpRight size={18}/>
              </a>
              <a
                className="ep-button ep-button-outline"
                href={epPath(locale, "get-quotation")}
              >
                {t("Get a Quotation", "견적 요청")}
                <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="ep-hero-assurances">
              <span>
                <ShieldCheck size={17} />
                {t("Clear scope", "명확한 작업 범위")}
              </span>
              <span>
                <Clock3 size={17} />
                {t("Manual confirmation", "담당자 최종 확인")}
              </span>
              <span>
                <MapPin size={17} />
                {t("Nationwide requests", "전국 프로젝트 문의")}
              </span>
            </div>
          </div>
          <div className="ep-hero-caption">
            <small>
              {t("Illustrative image", "설명용 이미지")}
            </small>
          </div>
        </section>
        <div className="ep-content">
          <ServiceSection locale={locale} />
          <LandscapeCoverage locale={locale} />
          <EngineerSection locale={locale} profiles={publicProfiles()} />
          <section className="ep-how ep-section" aria-labelledby="ep-how-title">
            <div>
              <span className="ep-kicker">
                {t("STRAIGHTFORWARD, FROM THE START", "처음부터 명확한 절차")}
              </span>
              <h2 id="ep-how-title">{t("How It Works", "이용 절차")}</h2>
              <p>
                {t(
                  "Your request starts a conversation. Every booking is manually confirmed.",
                  "요청 후 담당자와 협의합니다. 모든 예약은 수동 확인 후 확정됩니다.",
                )}
              </p>
              <a className="ep-button" href={epPath(locale,'book-engineer')}>{t('Book an Engineer','엔지니어 예약')}<ArrowUpRight size={18}/></a>
            </div>
            <ol>
              {[
                [Search, t("Select Your Service", "서비스 선택"), t('Tell us what needs attention, where and when.','필요한 지원과 현장 위치, 희망 일정을 알려 주세요.')],
                [UserRound, t("Choose Your Engineer", "엔지니어 선택"), t('Review technical skills, working languages and rates.','기술 역량, 업무 언어 및 요금을 확인하세요.')],
                [ClipboardCheck, t("Request Booking", "예약 요청"), t('Submit your request. We confirm scope and availability.','요청을 보내 주시면 업무 범위와 가능 일정을 확인합니다.')],
              ].map(([I, label, description], i) => {
                const Icon = I as typeof Search;
                return (
                  <li key={i}>
                    <span>0{i + 1}</span>
                    <Icon size={23} />
                    <strong>{label as string}</strong>
                    <p>{description as string}</p>
                  </li>
                );
              })}
            </ol>
          </section>
          <section
            className="ep-tech ep-section"
            aria-labelledby="ep-tech-title"
          >
            <div className="ep-tech-heading">
              <div>
                <h2 id="ep-tech-title">
                  {t("Technology we work with", "다루는 기술 환경")}
                </h2>
                <p>
                  {t(
                    "Practical technical experience. Manufacturer partnerships are not implied.",
                    "실무 기술 경험이며 제조사 공식 파트너 관계를 의미하지 않습니다.",
                  )}
                </p>
              </div>
            </div>
            <div className="ep-tech-window" tabIndex={0} role="region" aria-label={t('Technology overview','지원 기술 개요')}>
              <div className="ep-tech-track">
                <div>
                  {technologies.map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </div>
                <div aria-hidden="true">
                  {technologies.map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

        </div>
        <CommercialScope slug="" locale={locale}/>
        <EmergencySupport locale={locale}/>
      </main>
      <PlatformFooter locale={locale} contacts={contacts} />
      <SupportConsole locale={locale} />
    </div>
  );
}
