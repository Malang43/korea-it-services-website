import { EnterpriseMotion, MotionToggle } from "./enterprise-motion";
import { Suspense } from "react";

import {HomeSupportCoverage} from './home-support-coverage';
import {HeroPhotographCarousel} from './hero-photograph-carousel';
import '@/app/infrastructure-photographs.css';
import {
  ArrowUpRight,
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
import { EngineerSection } from "./featured-engineers";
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
    <EnterpriseMotion>
      <a className="skip-link" href="#main">
        {t("Skip to content", "본문으로 이동")}
      </a>
      <PlatformHeader locale={locale} />
      <main id="main" className="ep-home-main" tabIndex={-1}>
        <section className="ep-hero ep-branded-hero">
          <div className="ep-hero-art">
            <Suspense><HeroPhotographCarousel locale={locale}/></Suspense>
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
              {t("Onsite IT Support.", "현장 IT 지원.")}
              <br />
              <em>
                {t("Smart Hands in South Korea.", "대한민국 스마트 핸즈.")}
              </em>
            </h1>
            <p>
              {t(
                "Local IT engineers for international MSPs and enterprise teams. Book Smart Hands, Remote Hands and field engineering with confirmed scope and availability.",
                "해외 MSP와 기업 IT팀을 위한 국내 현장 엔지니어. 스마트 핸즈, 리모트 핸즈와 현장 기술 지원은 작업 범위와 가능 일정을 확인한 후 확정합니다.",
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

          </div>
        </section>
        <div className="ep-content">
          <Suspense><ServiceSection locale={locale} /></Suspense>
          <HomeSupportCoverage locale={locale} />
          <Suspense><EngineerSection locale={locale} profiles={publicProfiles()} /></Suspense>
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
              <MotionToggle locale={locale} />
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
      </main>
      <PlatformFooter locale={locale} contacts={contacts} />
      <SupportConsole locale={locale} />
    </EnterpriseMotion>
  );
}
