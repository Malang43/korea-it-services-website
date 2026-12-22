import { ServiceCommercialSections } from "./service-commercial-sections";
import {CustomerQuestions} from './customer-questions';
import {EngineeringGuidance} from './engineering-guidance';
import {ServicePhotographs} from './service-photographs';
import {InfrastructurePicture} from './infrastructure-picture';
import {infrastructurePhotographs,servicePhotographIds} from '@/content/infrastructure-photographs';
import '@/app/infrastructure-photographs.css';
import {serviceCommercialDetail} from '@/content/service-commercial-detail';
import { RelatedArticles } from "./related-articles";
import { CommercialScope } from "./commercial-scope";
import { PlatformFooter } from "./platform-footer";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Handshake, ClipboardCheck } from "lucide-react";
import type { Locale } from "@/types/site";
import { platformServices, bookingServiceFor } from "@/lib/platform-catalog";
import { pricing } from "@/lib/pricing";
import { publishedEngineers } from "@/lib/engineers";
import { localizedPath as epPath } from "@/lib/routes";
import { platformSeo } from "@/content/platform-seo";
import { services } from "@/content/koreatech";
import { applicantTypes, applicantTypesKo } from "@/lib/platform-enquiries";
import {
  PlatformHeader,
  SupportConsole,
  type PlatformContacts,
} from "./platform-ui";
import { PlatformEnquiryForm } from "./page-interactions";
export function PlatformPage({
  locale,
  slug,
  graph,
  contacts,
}: {
  locale: Locale;
  slug: string;
  graph: object;
  contacts: PlatformContacts;
}) {
  const ko = locale === "ko",
    t = (a: string, b: string) => (ko ? b : a),
    partner = slug === "become-a-partner";
  const service = platformServices.find((s) => slug === `services/${s.slug}`),
    data = services.find((s) => slug === `services/${s.slug}`),
    seo = platformSeo[slug.replace("services/", "")];
  const isSupply = service?.id === "supply",
    isRetirement = service?.id === "retirement";
  const bookingHref=epPath(locale,'book-engineer')+'?'+new URLSearchParams({service:bookingServiceFor(service?.id||'hands'),technical:service?.title[locale]||''});
  const rateSummary=(['L1','L2','L3'] as const).map(level=>`${level} $${pricing.engineerHourly[level]}`).join(' · ');
  const pricePolicy=t(`${isSupply?'Equipment prices are quoted individually after a sourcing review. ':''}Standard labour: ${rateSummary} per hour per engineer. Applicable travel is capped at $${pricing.travelMaximumPerSiteVisit} per site visit. Specialist fees, unknown charges, scope and final totals require manual confirmation.`,`${isSupply?'장비 가격은 공급 검토 후 개별 견적합니다. ':''}표준 인건비: 엔지니어 1명당 시간당 ${rateSummary}. 해당 출장비는 현장 방문당 최대 $${pricing.travelMaximumPerSiteVisit}입니다. 전문 업체 비용, 미확정 비용, 범위 및 최종 금액은 수동 확인이 필요합니다.`);
  const title = partner
    ? t(
        "Become Our IT Service Partner in South Korea",
        "한국 IT 서비스 파트너가 되어 주세요",
      )
    : isRetirement
      ? t(
          "IT Asset Decommissioning & Disposal Coordination",
          "IT 자산 철거 및 폐기 협의",
        )
      : isSupply
        ? t(
            "IT Equipment Supply & Fiber Optic Enquiries",
            "IT 장비 공급 및 광 연결 문의",
          )
        : service?.slug === "remote-smart-hands"
          ? t("Smart Hands and Remote Hands Support in South Korea", "한국 스마트 핸즈 및 리모트 핸즈 지원")
        : service?.slug === "server-data-center"
          ? t(
              "Rack & Stack. Server & Data Center Support.",
              "랙 설치, 서버 및 데이터센터 지원.",
            )
          : service?.title[locale] || "";
  const caps = isRetirement
    ? ko
      ? [
          "IT 장비 목록 및 자산 식별",
          "서버 및 네트워크 장비 사용 종료 준비",
          "랙 장비 철거 및 라벨 확인",
          "장비 수거 일정 조율",
          "철거 기록 및 자산 인수인계",
          "자격을 갖춘 폐기 업체와의 협의",
        ]
      : [
          "IT equipment inventory and asset identification",
          "Server and network equipment retirement",
          "Rack removal and equipment labeling",
          "Equipment collection coordination",
          "Decommissioning records and asset handover",
          "Coordination with qualified disposal providers",
        ]
    : data?.capabilities[locale].split("|") || [];
  if (service?.id === "desktop")
    caps.push(
      ...(ko
        ? [
            "Microsoft Intune 및 Windows Autopilot 담당자 협업",
            "Active Directory 및 Microsoft 365 지원",
          ]
        : [
            "Microsoft Intune and Windows Autopilot coordination",
            "Active Directory and Microsoft 365 support",
          ]),
    );
  return (
    <div className="ep-site">
      <a href="#main" className="skip-link">
        {t("Skip to content", "본문으로 이동")}
      </a>
      <PlatformHeader locale={locale} slug={slug} />
      <main id="main" tabIndex={-1}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
          }}
        />
        <div className="ep-content">
          <header className="ep-interior-hero">
            <span className="ep-kicker">
              {partner
                ? t("COLLABORATION IN SOUTH KOREA", "한국 현장 기술 협력")
                : t(
                    "ENTERPRISE IT SERVICES · SOUTH KOREA",
                    "기업 IT 서비스 · 대한민국",
                  )}
            </span>
            <h1>{title}</h1>
            <p>
              {partner
                ? t(
                    "Join our growing service network and explore opportunities for enterprise IT field support, infrastructure projects and technical collaboration.",
                    "기업 IT 현장 지원, 인프라 프로젝트 및 기술 협력을 위한 서비스 네트워크에 참여를 신청하세요.",
                  )
                : seo?.description[locale]}
            </p>
            <div className="ep-actions">
              <a
                className="ep-button"
                href={
                  partner
                    ? "#enquiry"
                    : isRetirement
                      ? "#enquiry"
                      : isSupply
                        ? "#enquiry"
                  : bookingHref
                }
              >
                {partner
                  ? t("Apply for Partnership", "파트너 신청하기")
                  : isSupply
                    ? t("Request Equipment Quotation", "장비 견적 요청")
                    : isRetirement
                      ? t(
                          "Request Decommissioning Support",
                          "IT 자산 철거 지원 요청",
                        )
                      : t("Book an Engineer", "엔지니어 예약")}
                <ArrowUpRight size={17} />
              </a>
              {!partner && (
                <a
                  className="ep-button ep-button-light"
                  href={
                    isRetirement || isSupply
                      ? "#enquiry"
                      : epPath(locale, "get-quotation")
                  }
                >
                  {t("Get a Quotation", "견적 요청")}
                  <ArrowRight size={17} />
                </a>
              )}
            </div>
          </header>
          {partner ? (
            <>
              <section className="ep-section">
                <h2>
                  {t(
                    "A stronger network, built together.",
                    "협력으로 더 단단해지는 네트워크.",
                  )}
                </h2>
                <p className="ep-fineprint">
                  {t(
                    "We welcome business enquiries from these technical communities. Applications do not guarantee work, earnings or automatic acceptance.",
                    "다음 기술 분야의 협력 문의를 환영합니다. 신청만으로 업무, 수입 또는 자동 승인을 보장하지 않습니다.",
                  )}
                </p>
                <div className="ep-partner-types">
                  {applicantTypes.map((n, i) => (
                    <div key={n}>
                      <Handshake size={19} />
                      {ko ? applicantTypesKo[i] : n}
                    </div>
                  ))}
                </div>
                <div className="ep-information-grid">
                  <section>
                    <h2>
                      {t(
                        "Tell us where you can help",
                        "협력 가능 분야를 알려 주세요",
                      )}
                    </h2>
                    <p>
                      {t(
                        "Share your service regions, technical specializations and relevant experience. Company websites or professional profile links are optional. We do not request identity documents, banking details or account credentials at this stage.",
                        "지원 지역, 기술 전문 분야와 관련 경험을 알려 주세요. 회사 웹사이트나 전문 프로필 링크는 선택 사항입니다. 초기 신청에서는 신분증, 은행 정보 또는 계정 인증 정보를 요청하지 않습니다.",
                      )}
                    </p>
                  </section>
                  <section>
                    <h2>{t("A considered review", "신중한 검토 절차")}</h2>
                    <p>
                      {t(
                        "Our team reviews the application, discusses technical scope and commercial fit, and confirms any next steps directly. This form does not create a partner account or imply an existing contract.",
                        "담당자가 신청서, 기술 범위 및 협력 적합성을 검토하고 후속 절차를 직접 협의합니다. 양식 제출로 파트너 계정이나 계약이 생성되지 않습니다.",
                      )}
                    </p>
                  </section>
                </div>
              </section>
              <PlatformEnquiryForm locale={locale} type="partner" />
            </>
          ) : (
            <section className="ep-service-interior">
              <div className="ep-service-intro">
                <div>
                  <span className="ep-kicker">
                    {t(
                      "PRACTICAL SUPPORT. CLEAR BOUNDARIES.",
                      "실무 지원과 명확한 범위",
                    )}
                  </span>
                  <h2>{data?.short[locale] || service?.description[locale]}</h2>
                  <p>{data?.description[locale]}</p>
                  <p>
                    {t(
                      "For enterprise IT teams, international MSPs, system integrators and organizations coordinating work at South Korean sites.",
                      "한국 현장 작업을 조율하는 기업 IT팀, 해외 MSP, 시스템 통합업체 및 관련 조직을 위한 지원입니다.",
                    )}
                  </p>
                </div>
                {service&&servicePhotographIds[service.id]?<InfrastructurePicture photo={infrastructurePhotographs[servicePhotographIds[service.id]]} locale={locale}/>:<Image
                  src={`/images/compact/${service?.image}.webp`}
                  width={640}
                  height={426}
                  sizes="(max-width:760px) 100vw, 45vw"
                  alt={t(
                    "Illustrative service photograph; not evidence of a company project",
                    "회사 프로젝트 증빙이 아닌 서비스 설명용 이미지",
                  )}
                />}
              </div>
              <div className="ep-information-grid">
                <section
                  id={
                    data?.slug === "server-data-center"
                      ? "rack-and-stack"
                      : undefined
                  }
                >
                  <h2>
                    {t(
                      "Supported services & capabilities",
                      "지원 서비스 및 기술 범위",
                    )}
                  </h2>
                  <ul>
                    {caps.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  {service&&<ServiceCommercialSections slug={service.slug} locale={locale} part="capabilities" embedded/>}
                  {isSupply && (
                    <p>
                      {t(
                        "These are enquiry categories only. Confirmed sourcing capability is established for each specification during quotation. No stock, reseller status or warranty is represented.",
                        "위 항목은 문의 분류입니다. 확인된 공급 가능성은 사양별 견적 과정에서 정해집니다. 재고, 공식 판매 권한 또는 보증을 의미하지 않습니다.",
                      )}
                    </p>
                  )}
                  {isRetirement && (
                    <p>
                      {t(
                        "Data destruction, disposal providers and any required evidence or certification must be confirmed before collection. No certified destruction or environmental accreditation is claimed.",
                        "수거 전 데이터 파기, 폐기 업체 및 필요한 증빙이나 인증을 확인해야 합니다. 인증된 파기 또는 환경 인증을 주장하지 않습니다.",
                      )}
                    </p>
                  )}
                </section>
                <section>
                  <h2>{t("Where & how we work", "지원 지역 및 진행 절차")}</h2>
                  {platformServices.filter(item=>item.slug===service?.slug).map(item=><p key={item.id}>{serviceCommercialDetail[item.id]?.coverage[locale]}</p>)}
                  <ol>
                    <li>
                      {t(
                        "Share the equipment, site and desired outcome.",
                        "장비, 현장 및 요청 결과를 알려 주세요.",
                      )}
                    </li>
                    <li>
                      {t(
                        "Agree authorization, access, scope and quotation.",
                        "승인 권한, 출입, 범위 및 견적을 협의합니다.",
                      )}
                    </li>
                    <li>
                      {t(
                        "Confirm the schedule and handover requirements manually.",
                        "일정 및 인수인계 요건을 담당자와 확인합니다.",
                      )}
                    </li>
                  </ol>
                  <a
                    className="ep-text-link"
                    href={`${epPath(locale)}#coverage`}
                  >
                    {t("Explore South Korea coverage", "한국 지원 지역 확인")}
                    <ArrowUpRight size={16} />
                  </a>
                </section>
              </div>
              <div className="ep-service-faq">
                <h2>
                  {t("Before you request support", "지원 요청 전 확인 사항")}
                </h2>
                <ul className="cv-preparation">{platformServices.filter(item=>item.slug===service?.slug).flatMap(item=>serviceCommercialDetail[item.id]?.preparation||[]).map(item=><li key={item.en}><ClipboardCheck size={18} aria-hidden="true"/> {item[locale]}</li>)}</ul>
                <details>
                  <summary>
                    {t(
                      "How is pricing confirmed?",
                      "요금은 어떻게 확정되나요?",
                    )}
                  </summary>
                  <p>
                    {pricePolicy}
                  </p>
                </details>
              </div>
              {(isSupply || isRetirement) && (
                <PlatformEnquiryForm
                  locale={locale}
                  type={isSupply ? "equipment" : "decommission"}
                />
              )}
              <nav
                className="ep-related-services"
                aria-label={t("Related IT services", "관련 IT 서비스")}
              >
                {platformServices
                  .filter((s) => s.slug !== service?.slug)
                  .slice(0, 5)
                  .map((s) => (
                    <a href={epPath(locale, `services/${s.slug}`)} key={s.id}>
                      {s.title[locale]}
                    </a>
                  ))}
                <a href={`${epPath(locale)}#engineers`}>
                  {t("Engineer roles & pricing", "엔지니어 역할 및 요금")}
                </a>
              </nav>
              {service && <section><h2>{t("Relevant engineer profiles", "관련 엔지니어 프로필")}</h2><ul>{publishedEngineers.filter(engineer => engineer.services.some(id => platformServices.some(s => s.id === id && s.slug === service.slug))).map(engineer => <li key={engineer.id}><a href={epPath(locale, `engineers/${engineer.id}`)}>{engineer.displayName} · {ko ? engineer.titleKo || engineer.title : engineer.title}</a></li>)}</ul><p><a href={epPath(locale, "engineers")}>{t("Meet our engineers", "전체 공개 프로필 보기")}</a> · <a href={epPath(locale, "blog")}>{t("Technical resources and booking guides", "기술 자료 및 예약 가이드")}</a></p></section>}
            </section>
          )}
        </div>
        {service&&<ServiceCommercialSections slug={service.slug} locale={locale} part="planning"/>}
        <CommercialScope slug={slug} locale={locale}/>{slug.startsWith("services/")&&<RelatedArticles locale={locale} service={slug.slice(9)}/>}
        <ServicePhotographs slug={slug} locale={locale}/>
        <EngineeringGuidance slug={slug} locale={locale}/>
        <CustomerQuestions slug={slug} locale={locale}/>
      </main>
      <PlatformFooter locale={locale} contacts={contacts} />
      <SupportConsole locale={locale} />
    </div>
  );
}
