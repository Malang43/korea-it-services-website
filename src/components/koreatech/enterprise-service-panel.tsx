"use client";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { platformServices } from "@/lib/platform-catalog";
import { services } from "@/content/koreatech";
import {serviceCommercialDetail} from '@/content/service-commercial-detail';
import type { Locale } from "@/types/site";
import {infrastructurePhotographs,servicePhotographIds} from '@/content/infrastructure-photographs';
import {InfrastructurePicture} from './infrastructure-picture';
import { PlatformDialog, epPath } from "./platform-ui";
export default function ServicePanel({
  service,
  locale,
  onClose,
}: {
  service: (typeof platformServices)[number];
  locale: Locale;
  onClose: () => void;
}) {
  const ko = locale === "ko",
    t = (a: string, b: string) => (ko ? b : a),
    actual = services.find((s) => s.slug === service.slug);
  return (
    <PlatformDialog
      title={service.title[locale]}
      locale={locale}
      onClose={onClose}
    >
      {servicePhotographIds[service.id]?<InfrastructurePicture className="ep-detail-photo" photo={infrastructurePhotographs[servicePhotographIds[service.id]]} locale={locale}/>:<Image
        className="ep-detail-photo"
        src={`/images/compact/${service.image}.webp`}
        alt={`${service.title[locale]} — ${locale==='ko'?'한국 현장 IT 지원':'onsite IT support in South Korea'}`}
        width={640}
        height={426}
      />}
      <p>{service.description[locale]}</p>
      <h3>{t("Technical capabilities", "지원 기술 범위")}</h3>
      <ul className="ep-detail-skills">
        {(actual ? actual.capabilities[locale].split("|") : service.skills).map(
          (s) => (
            <li key={s}>
              <BadgeCheck size={16} />
              {s}
            </li>
          ),
        )}
      </ul>
      {serviceCommercialDetail[service.id]&&<div className="ep-service-popup-detail">{serviceCommercialDetail[service.id].sections.slice(0,2).map(section=><section key={section.heading.en}><h3>{section.heading[locale]}</h3><p>{section.body[locale]}</p></section>)}<h3>{t('Before You Request a Service','서비스 요청 전 준비')}</h3><ul>{serviceCommercialDetail[service.id].preparation.map(p=><li key={p.en}>{p[locale]}</li>)}</ul>{serviceCommercialDetail[service.id].faq.map(f=><details key={f.q.en}><summary>{f.q[locale]}</summary><p>{f.a[locale]}</p></details>)}</div>}
      <p>
        {t(
          "Scope, region, access and scheduling require confirmation. Imagery is illustrative.",
          "범위, 지역, 출입 및 일정은 확인이 필요합니다. 이미지는 설명용입니다.",
        )}
      </p>
      <div className="ep-actions">
        <a
          className="ep-button"
          href={epPath(locale, `services/${service.slug}`)}
        >
          {t("Full service information", "전체 서비스 안내")}
          <ArrowRight size={16} />
        </a>
        <a
          className="ep-button ep-button-light"
          href={
            epPath(
              locale,
              service.id === "supply"
                ? "services/it-equipment-supply-fiber-optics"
                : service.id === "retirement"
                  ? "services/it-asset-lifecycle"
                  : "get-quotation",
            ) +
            (service.id === "supply" || service.id === "retirement"
              ? "#enquiry"
              : "")
          }
        >
          {t("Request a Quotation", "견적 요청")}
          <ArrowUpRight size={16} />
        </a>
      </div>
    </PlatformDialog>
  );
}
