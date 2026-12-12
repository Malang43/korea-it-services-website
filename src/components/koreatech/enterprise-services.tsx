"use client";
import Image from "next/image";
import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { platformServices } from "@/lib/platform-catalog";
import type { Locale } from "@/types/site";
import { epPath, serviceIcons } from "./platform-ui";
const ServicePanel = dynamic(() => import("./enterprise-service-panel"));
export function ServiceSection({ locale, directory=false }: { locale: Locale; directory?:boolean }) {
  const ko = locale === "ko",
    t = (a: string, b: string) => (ko ? b : a);
  const [service, setService] = useState<
    (typeof platformServices)[number] | null
  >(null);
  return (
    <>
      {" "}
      <section className={`ep-services ep-section${directory?" ep-services-directory":""}`} id="services">
        <div className="ep-section-heading">
          <div>
            <span className="ep-kicker">
              {t("BUILT AROUND YOUR INFRASTRUCTURE", "고객 인프라를 중심으로")}
            </span>
            <h2>
              {t(
                directory ? "All IT Services" : "Our Services",
                directory ? "전체 IT 서비스" : "주요 서비스",
              )}
            </h2>
          </div>
          {!directory && <a className="ep-text-link" href={epPath(locale, "services")}>
            {t("View All Services", "전체 서비스 보기")}
            <ArrowUpRight size={17} />
          </a>}
        </div>
        <div className="ep-service-grid">
          {(directory?platformServices:platformServices.slice(0,6)).map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <article className="ep-service-card" key={s.id}>
                <button
                  type="button"
                  className="ep-service-photo"
                  aria-label={t(
                    `0${i + 1} Explore ${s.title.en}`,
                    `0${i + 1} ${s.title.ko} 상세 보기`,
                  )}
                  onClick={() => setService(s)}
                >
                  <Image
                    src={`/images/compact/${s.image}.webp`}
                    alt=""
                    fill
                    sizes="(max-width: 760px) 46vw, 24vw"
                  />
                  <span className="ep-service-icon">
                    <Icon size={21} />
                  </span>
                  <span className="ep-service-number" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="ep-service-expand">
                    <ArrowUpRight size={20} />
                  </span>
                </button>
                <div className="ep-service-copy">
                  <h3>
                    <a
                      href={
                        epPath(locale, `services/${s.slug}`) +
                        (s.id === "rack" ? "#rack-and-stack" : "")
                      }
                    >
                      {s.title[locale]}
                    </a>
                  </h3>
                  <p>{s.description[locale]}</p>
                  <a
                    className="ep-service-link"
                    href={
                      epPath(locale, `services/${s.slug}`) +
                      (s.id === "rack" ? "#rack-and-stack" : "")
                    }
                  >
                    {t("Service details", "서비스 상세 안내")}
                    <ArrowRight size={17} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      {service && (
        <ServicePanel
          service={service}
          locale={locale}
          onClose={() => setService(null)}
        />
      )}
    </>
  );
}
