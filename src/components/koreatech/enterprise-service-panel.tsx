"use client";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { platformServices } from "@/lib/platform-catalog";
import { services } from "@/content/koreatech";
import type { Locale } from "@/types/site";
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
      <Image
        className="ep-detail-photo"
        src={`/images/compact/${service.image}.webp`}
        alt=""
        width={640}
        height={426}
      />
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
