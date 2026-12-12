"use client";
import {useState} from "react";
import {ArrowUpRight,ArrowRight,MapPin} from "lucide-react";
import {regions} from "@/lib/coverage";
import cities from "@/data/korea-cities.json";
import platformPoints from "@/data/platform-korea-points.json";
import type {Locale} from "@/types/site";
import {epPath} from "./platform-ui";
export {EngineerSection} from "./featured-engineers";
const points:Record<string,number[]>={...Object.fromEntries(Object.entries(cities).map(([k,v])=>[k,v.point])),Pyeongtaek:platformPoints.Pyeongtaek.point};
export function LandscapeCoverage({ locale }: { locale: Locale }) {
  const ko = locale === "ko",
    t = (a: string, b: string) => (ko ? b : a),
    [region, setRegion] = useState("Seoul");
  const name = regions.find((r) => r[0] === region)?.[ko ? 1 : 0] || region;
  const info =
    region === "Seoul"
      ? t(
          "Enterprise workplaces, network changes and remote-team field support.",
          "기업 업무 환경, 네트워크 변경 및 원격팀 현장 지원 요청.",
        )
      : region === "Incheon"
        ? t(
            "Rack installation, deployment and equipment handover enquiries.",
            "랙 설치, 장비 구축 및 인수인계 문의.",
          )
        : ["Gyeonggi-do", "Suwon", "Pyeongtaek"].includes(region)
          ? t(
              "Workplace, fiber connectivity and infrastructure project enquiries.",
              "업무 환경, 광 연결 및 인프라 프로젝트 문의.",
            )
          : ["Busan", "Ulsan", "Daegu"].includes(region)
            ? t(
                "Infrastructure, server and network support requests for regional sites.",
                "지역 현장의 인프라, 서버 및 네트워크 지원 요청.",
              )
            : t(
                "Scheduled onsite support and specialist coordination, reviewed per project.",
                "프로젝트별 확인을 통한 예정된 현장 지원 및 전문팀 협업.",
              );
  return (
    <section className="ep-section ep-coverage" id="coverage">
      <div className="ep-section-heading">
        <div>
          <span className="ep-kicker">
            {t(
              "ONE LOCAL CONNECTION. NATIONWIDE REQUESTS.",
              "하나의 현지 창구로 전국 프로젝트 협의",
            )}
          </span>
          <h2>{t("South Korea, connected.", "대한민국을 연결합니다.")}</h2>
        </div>
        <a className="ep-text-link" href={epPath(locale, "service-areas")}>
          {t("Check Coverage", "지원 지역 확인")}
          <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="ep-coverage-card">
        <div className="ep-landscape-map">
          <span>
            REPUBLIC OF KOREA <i>37° N · 127° E</i>
          </span>
          <svg
            viewBox="0 0 700 350"
            role="group"
            aria-label={t(
              "Interactive South Korea service regions",
              "대한민국 서비스 요청 지역 지도",
            )}
          >
            <defs>
              <pattern
                id="ep-map-grid"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M32 0H0V32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth=".4"
                />
              </pattern>
            </defs>
            <rect
              width="700"
              height="350"
              fill="url(#ep-map-grid)"
              opacity=".3"
            />
            <g transform="translate(170,-5) scale(.64)">
              <image href="/images/korea-coast.svg" width="520" height="600" />
              {Object.entries(points).map(([key, [x, y]]) => (
                <g
                  className={
                    region === key ||
                    (region === "Gyeonggi-do" && key === "Suwon")
                      ? "ep-map-marker is-selected"
                      : "ep-map-marker"
                  }
                  key={key}
                  tabIndex={0}
                  role="button"
                  aria-label={`${t("Select", "선택")}: ${regions.find((r) => r[0] === key)?.[ko ? 1 : 0] || key}`}
                  aria-pressed={
                    region === key ||
                    (region === "Gyeonggi-do" && key === "Suwon")
                  }
                  onClick={() => setRegion(key)}
                  onKeyDown={(e) => {
                    if (["Enter", " "].includes(e.key)) {
                      e.preventDefault();
                      setRegion(key);
                    }
                  }}
                >
                  <circle cx={x} cy={y} r="20" className="ep-map-hit" />
                  <circle cx={x} cy={y} r="12" className="ep-map-pulse" />
                  <circle cx={x} cy={y} r="5" className="ep-map-dot" />
                  <title>{key}</title>
                </g>
              ))}
            </g>
            <text x="200" y="85">
              Seoul
            </text>
            <text x="410" y="245">
              Busan
            </text>
            <text x="210" y="325">
              Jeju
            </text>
            <path
              d="M240 90L286 90M405 235L382 232M235 320L258 323"
              fill="none"
              stroke="currentColor"
              opacity=".5"
            />
          </svg>
          <small>
            {t(
              "Natural Earth geography · sourced city coordinates; provincial marker is representative.",
              "Natural Earth 지리 데이터 · 실제 도시 좌표 기반. 도 표시는 대표 위치입니다.",
            )}
          </small>
        </div>
        <div className="ep-coverage-details">
          <div
            className="ep-region-buttons"
            role="group"
            aria-label={t("Select a request region", "요청 지역 선택")}
          >
            {regions.slice(0, 12).map((r) => (
              <button
                key={r[0]}
                type="button"
                aria-pressed={region === r[0]}
                onClick={() => setRegion(r[0])}
              >
                {r[ko ? 1 : 0]}
              </button>
            ))}
          </div>
          <div className="ep-region-info" aria-live="polite" aria-atomic="true">
            <span className="ep-kicker">
              {t("SELECTED REQUEST REGION", "선택한 요청 지역")}
            </span>
            <h3>
              <MapPin size={22} />
              {name}
            </h3>
            <p>{info}</p>
            <a
              className="ep-button"
              href={`${epPath(locale, "book-engineer")}?city=${encodeURIComponent(region)}`}
            >
              {t(`Request support in ${name}`, `${name} 지원 요청`)}
              <ArrowRight size={17} />
            </a>
          </div>
          <p className="ep-fineprint">
            {t(
              "Coverage, access, travel and scheduling are confirmed for each request. Markers do not represent offices or guaranteed engineer availability.",
              "지원 가능 범위, 출입, 출장 및 일정은 요청별로 확인합니다. 표시는 사무소나 엔지니어 상주 또는 가용성 보장을 의미하지 않습니다.",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
