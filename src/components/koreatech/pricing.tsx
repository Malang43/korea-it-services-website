"use client";

import { useState } from "react";
import type { Locale } from "@/types/site";
import {
  calculateEstimate,
  pricing,
  engineerLevels,
  requestPricing,
  type EstimateInput,
  type EngineerLevel,
} from "@/lib/pricing";
import { Monitor, Network, Server, CarFront } from "lucide-react";
import { KoreaCoverage } from "./korea-coverage";
import { regions } from "@/lib/coverage";

export function PricingPage({
  locale,
  serviceOptions: services,
}: {
  locale: Locale;
  serviceOptions: { slug: string; title: string }[];
}) {
  const ko = locale === "ko";
  const t = (en: string, kr: string) => (ko ? kr : en);
  const [input, setInput] = useState<EstimateInput>({
    mode: "onsite",
    engagement: "hourly",
    level: "L1",
    engineers: 1,
    days: 1,
    hours: 1,
    additionalHours: 0,
    weekend: false,
    travel: false,
  });
  const [service, setService] = useState(services[0].slug);
  const [region, setRegion] = useState<string>(regions[0][0]);
  const [notice, setNotice] = useState("");
  const result = calculateEstimate(input);
  const policy = requestPricing({}, locale);
  const requestHours = result.billableHours ?? 0;
  const quotationPath = `${ko ? "/ko" : ""}/get-quotation/`;
  // Carry total labour hours; the server recomputes the estimate from trusted rates.
  // Scheduling detail stays in notes rather than being inferred from a client total.
  const requested = (value: boolean) => value ? t("Requested", "요청") : t("Not requested", "미요청");
  const scopeNotes = `${engagementLabel(input.engagement, ko)}; ${input.days} ${ko ? "일" : "day(s)"}; ${input.additionalHours} ${ko ? "총 추가 시간/명" : "total additional hours/engineer"}; ${ko ? "주말/공휴일" : "weekend/holiday"}: ${requested(input.weekend)}; ${ko ? "출장" : "travel"}: ${requested(input.travel)}. ${input.engagement !== "hourly" && !pricing.packageHoursApproved ? (ko ? "반일 4시간/종일 8시간 기준은 승인 전 제안입니다." : "Four/eight-hour package durations are proposals pending approval.") : ""}`;
  const quotationHref =
    result.valid && requestHours >= 1 && requestHours <= 720
      ? `${quotationPath}?${new URLSearchParams({level:input.level!,engineers:String(input.engineers),duration:String(requestHours),city:region,notes:scopeNotes})}`
      : quotationPath;
  const quote = t("Quotation required", "견적 확인 필요");
  const money = (n: number | null) =>
    n === null
      ? quote
      : new Intl.NumberFormat(ko ? "ko-KR" : "en-US", {
          style: "currency",
          currency: pricing.currency,
        }).format(n);
  const engagements = {
    hourly: t("Hourly", "시간제"),
    halfDay: t("Half-day", "반일"),
    fullDay: t("Full-day engineering", "종일 엔지니어링"),
  };
  const summary = [
    t(
      "Onsite IT Support — nonbinding estimate request",
      "온사이트 IT 지원 — 확정 전 견적 요청",
    ),
    `${t("Service", "서비스")}: ${services.find((s) => s.slug === service)?.title}`,
    `${t("Support", "지원")}: ${input.mode === "onsite" ? t("Onsite", "현장") : t("Remote", "원격")}`,
    `${t("Region", "지역")}: ${regions.find((r) => r[0] === region)?.[ko ? 1 : 0]}`,
    `${input.level}: $${pricing.engineerHourly[input.level!]}${t("/hour per engineer", "/시간 · 1명 기준")}`,
    policy.travelLabel,
    `${engagements[input.engagement]} · ${input.engineers} ${t("engineer(s)", "명")} × ${input.days} ${t("day(s)", "일")}${input.engagement === "hourly" ? ` × ${input.hours} ${t("hours/day", "시간/일")}` : ""}`,
    `${t("Total additional hours per engineer", "엔지니어 1명당 총 추가 시간")}: ${input.additionalHours}`,
    `${t("Weekend / holiday", "주말 / 공휴일")}: ${input.weekend ? t("Requested", "요청") : t("Not requested", "요청 없음")}`,
    `${t("Travel", "출장")}: ${input.mode === "remote" ? t("Not applicable", "해당 없음") : input.travel ? t("Requested", "요청") : t("Confirm with project", "프로젝트별 확인")}`,
    `${t("Base cost", "기본 비용")}: ${money(result.base)}`,
    `${t("Additional hours cost", "추가 시간 비용")}: ${money(result.additional)}`,
    `${t("Estimated labour subtotal", "예상 인건비 소계")}: ${money(result.labourSubtotal)}`,
    `${t("Estimated total (USD)", "예상 합계 (USD)")}: ${result.valid ? money(result.total) : t("Check inputs", "입력 확인")}`,
    t(
      "Rates, duration, taxes, travel, inclusions and exclusions require a written quotation. No booking or email is sent.",
      "요금, 작업 시간, 세금, 출장비, 포함 및 제외 항목은 서면 견적 확인이 필요합니다. 예약이나 이메일은 전송되지 않습니다.",
    ),
  ].join("\n");
  function download() {
    const url = URL.createObjectURL(
      new Blob([summary], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `koreatech-estimate-${locale}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }
  const numeric = (
    key: "engineers" | "days" | "hours" | "additionalHours",
    label: string,
    min: number,
    max: number,
  ) => (
    <label>
      {label}
      <input
        type="number"
        min={min}
        max={max}
        step="1"
        required
        value={Number.isNaN(input[key]) ? "" : input[key]}
        onChange={(e) =>
          setInput({
            ...input,
            [key]: e.target.value === "" ? NaN : Number(e.target.value),
          })
        }
      />
    </label>
  );
  return (
    <>
      <section className="kt-section">
        <div className="kt-container">
          <span className="kt-eyebrow">
            {t(
              "CLEAR SCOPE. CONFIRMED QUOTATION.",
              "명확한 범위. 확인된 견적.",
            )}
          </span>
          <h2>
            {t("Support shaped around your project", "프로젝트에 맞춘 지원")}
          </h2>
          <p>
            {t(
              `Approved engineer rates: L1 $${pricing.engineerHourly.L1}/hour, L2 $${pricing.engineerHourly.L2}/hour and L3 $${pricing.engineerHourly.L3}/hour. Applicable travel is capped at $${pricing.travelMaximumPerSiteVisit} per site visit. Final scope, totals and scheduling require manual confirmation.`,
              `승인된 엔지니어 요금: L1 $${pricing.engineerHourly.L1}/시간, L2 $${pricing.engineerHourly.L2}/시간, L3 $${pricing.engineerHourly.L3}/시간. 해당 시 출장비는 현장 방문 1회당 최대 $${pricing.travelMaximumPerSiteVisit}입니다. 최종 범위, 총액 및 일정은 담당자 확인 후 확정됩니다.`,
            )}
          </p>
          <div className="kt-pricing-cards">
            {engineerLevels.map((level, index) => (
              <article
                key={level}
                className={input.level === level ? "is-selected" : ""}
              >
                <span className="kt-pricing-unit">
                  {index === 0 ? (
                    <Monitor />
                  ) : index === 1 ? (
                    <Network />
                  ) : (
                    <Server />
                  )}
                  {t("ENGINEER CATEGORY", "엔지니어 유형")}
                </span>
                <h3>
                  {level} {t("Engineer", "엔지니어")}
                </h3>
                <strong>
                  {money(pricing.engineerHourly[level])}
                  <small>{t("/hour", "/시간")}</small>
                </strong>
                <p>
                  {index === 0
                    ? t(
                        "General IT troubleshooting, desktop and hardware support.",
                        "일반 IT 문제 해결, 데스크톱 및 하드웨어 지원.",
                      )
                    : index === 1
                      ? t(
                          "Routers, switches, network troubleshooting and Smart Hands.",
                          "라우터, 스위치, 네트워크 문제 해결 및 스마트 핸즈.",
                        )
                      : t(
                          "Advanced enterprise networking, servers and data center infrastructure.",
                          "고급 기업 네트워킹, 서버 및 데이터센터 인프라.",
                        )}
                </p>
                <button
                  type="button"
                  aria-pressed={input.level === level}
                  onClick={() =>
                    setInput({ ...input, level, engagement: "hourly" })
                  }
                >
                  {input.level === level
                    ? t("Selected", "선택됨")
                    : t("Select engagement", "작업 단위 선택")}
                </button>
              </article>
            ))}
          </div>
          <p className="kt-travel-approved">
            <CarFront size={20} />
            {policy.travelLabel}
          </p>
          <div className="kt-pricing-policies">
            <h3>
              {t("Options to include in your quotation", "견적에 포함할 옵션")}
            </h3>
            <ul>
              <li>
                {t(
                  "Labour uses the selected engineer hourly rate. Proposed half-day and full-day estimates use four and eight billable hours, subject to final business approval. Additional hours use the same hourly rate; special surcharges require confirmation.",
                  "선택한 엔지니어 시간당 요금으로 인건비를 계산합니다. 반일 4시간 및 종일 8시간 기준은 최종 사업자 승인 전 제안입니다. 추가 시간에는 동일한 시간당 요금을 적용하며 별도 할증은 확인이 필요합니다.",
                )}
              </li>
              <li>
                {t(
                  "Multiple engineers, multiple working days and long-term projects: confirm staffing, schedule and commercial terms.",
                  "여러 엔지니어, 다일 작업 및 장기 프로젝트: 인원, 일정, 계약 조건 확인 필요.",
                )}
              </li>
              <li>
                {t(
                  "Weekend, holiday and travel requirements: availability and charges confirmed per project.",
                  "주말, 공휴일 및 출장: 프로젝트별 가능 여부와 비용 확인 필요.",
                )}
              </li>
              <li>
                {t(
                  `All estimates use USD per engineer. Labour estimates exclude taxes, travel, equipment and consumables. Applicable travel is capped at $${pricing.travelMaximumPerSiteVisit} per site visit; the cap is not an automatic fee.`,
                  `견적은 엔지니어 1명당 USD 기준입니다. 인건비 예상 금액에는 세금, 출장비, 장비 및 소모품이 포함되지 않습니다. 해당 출장비는 현장 방문 1회당 최대 $${pricing.travelMaximumPerSiteVisit}이며 자동 청구 금액이 아닙니다.`,
                )}
              </li>
            </ul>
          </div>
          <div className="kt-estimate-layout" id="estimate-builder">
            <form
              className="kt-estimate-fields"
              onSubmit={(e) => e.preventDefault()}
              aria-labelledby="estimate-title"
            >
              <h2 id="estimate-title">
                {t("Build your estimate request", "견적 요청 준비")}
              </h2>
              <h3 className="kt-form-group-title">
                {t("Service & location", "서비스 및 지역")}
              </h3>
              <label>
                {t("Engineer category", "엔지니어 유형")}
                <select
                  value={input.level}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      level: e.target.value as EngineerLevel,
                    })
                  }
                >
                  {engineerLevels.map((level) => (
                    <option key={level} value={level}>
                      {level} — ${pricing.engineerHourly[level]}
                      {t("/hour", "/시간")}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Service category", "서비스 분류")}
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Support mode", "지원 방식")}
                <select
                  value={input.mode}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      mode: e.target.value as EstimateInput["mode"],
                      travel: false,
                    })
                  }
                >
                  <option value="onsite">{t("Onsite", "현장")}</option>
                  <option value="remote">{t("Remote", "원격")}</option>
                </select>
              </label>
              <label>
                {t("City or region", "도시 또는 지역")}
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                >
                  {regions.map((r) => (
                    <option key={r[0]} value={r[0]}>
                      {r[ko ? 1 : 0]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Engagement", "작업 단위")}
                <select
                  value={input.engagement}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      engagement: e.target.value as EstimateInput["engagement"],
                    })
                  }
                >
                  {Object.entries(engagements).map(([key, label]) => (
                    <option value={key} key={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <h3 className="kt-form-group-title">
                {t("People & schedule", "인원 및 일정")}
              </h3>
              {numeric(
                "engineers",
                t("Number of engineers", "엔지니어 수"),
                1,
                50,
              )}
              {numeric("days", t("Working days", "작업 일수"), 1, 365)}
              {input.engagement === "hourly" &&
                numeric(
                  "hours",
                  t(
                    "Base hours per engineer per day",
                    "엔지니어 1명당 일일 기본 시간",
                  ),
                  1,
                  24,
                )}
              {numeric(
                "additionalHours",
                t(
                  "Total additional hours per engineer",
                  "엔지니어 1명당 총 추가 시간",
                ),
                0,
                720,
              )}
              <label className="kt-check">
                <input
                  type="checkbox"
                  checked={input.weekend}
                  onChange={(e) =>
                    setInput({ ...input, weekend: e.target.checked })
                  }
                />
                {t(
                  "Weekend or public holiday requested",
                  "주말 또는 공휴일 요청",
                )}
              </label>
              <label className="kt-check">
                <input
                  type="checkbox"
                  checked={input.travel}
                  disabled={input.mode === "remote"}
                  onChange={(e) =>
                    setInput({ ...input, travel: e.target.checked })
                  }
                />
                {t(
                  "Travel required (onsite only)",
                  "출장 필요 (현장 지원만 해당)",
                )}
              </label>
            </form>
            <aside
              className="kt-estimate-summary"
              aria-labelledby="estimate-summary-title"
            >
              <span className="kt-eyebrow">
                {t("PROJECT ESTIMATE · USD", "프로젝트 예상 견적 · USD")}
              </span>
              <h2 id="estimate-summary-title">
                {t("Your estimate", "예상 견적")}
              </h2>
              <p className="kt-estimate-context">
                {services.find((s) => s.slug === service)?.title}
                <br />
                {regions.find((r) => r[0] === region)?.[ko ? 1 : 0]} ·{" "}
                {input.mode === "onsite"
                  ? t("Onsite", "현장")
                  : t("Remote", "원격")}
              </p>
              <div aria-live="polite" aria-atomic="true">
                {!result.valid && (
                  <p role="alert">
                    {t(
                      "Enter whole numbers: engineers 1–50, days 1–365, base hours 1–24 per day, total additional hours 0–720. Total billable hours cannot exceed 24 × service days.",
                      "정수로 입력하세요: 엔지니어 1–50명, 작업 1–365일, 기본 시간은 일일 1–24시간, 총 추가 시간은 0–720시간입니다. 총 청구 시간은 작업 일수 × 24시간 이하여야 합니다.",
                    )}
                  </p>
                )}
                <dl>
                  <dt>{t("Engineer hourly rate", "엔지니어 시간당 요금")}</dt>
                  <dd>
                    {input.level} ·{" "}
                    {money(pricing.engineerHourly[input.level!])}
                    {t("/hour", "/시간")}
                  </dd>
                  <dt>{t("Base service cost", "기본 서비스 비용")}</dt>
                  <dd>{money(result.base)}</dd>
                  <dt>{t("Engineer quantity", "엔지니어 수")}</dt>
                  <dd>
                    {Number.isFinite(input.engineers) ? input.engineers : "—"}
                  </dd>
                  <dt>{t("Duration", "작업 기간")}</dt>
                  <dd>
                    {engagements[input.engagement]} ×{" "}
                    {Number.isFinite(input.days) ? input.days : "—"}{" "}
                    {t("days", "일")}
                    {input.engagement === "hourly"
                      ? ` × ${Number.isFinite(input.hours) ? input.hours : "—"} ${t("hours/day", "시간/일")}`
                      : ""}
                  </dd>
                  <dt>{t("Billable hours per engineer", "엔지니어 1명당 청구 시간")}</dt>
                  <dd>{result.billableHours ?? "—"}</dd>
                  <dt>{t("Additional hours cost", "추가 시간 비용")}</dt>
                  <dd>{money(result.additional)}</dd>
                  <dt>
                    {t("Weekend / holiday charges", "주말 / 공휴일 비용")}
                  </dt>
                  <dd>
                    {input.weekend ? quote : t("Not requested", "요청 없음")}
                  </dd>
                  <dt>{t("Travel charges", "출장비")}</dt>
                  <dd>
                    {input.mode === "remote"
                      ? t("Not applicable", "해당 없음")
                      : policy.travelLabel}
                  </dd>
                  <dt>{t("Estimated labour subtotal (USD)", "예상 인건비 소계 (USD)")}</dt>
                  <dd className="kt-estimate-total">
                    {result.valid ? money(result.labourSubtotal) : "—"}
                  </dd>
                  <dt>{t("Estimated total excluding taxes and equipment", "세금 및 장비 제외 예상 합계")}</dt>
                  <dd>{result.total === null ? t("Labour shown above; travel or surcharges pending confirmation", "위 인건비는 계산되었으며 출장비 또는 할증 확인이 필요합니다") : money(result.total)}</dd>
                </dl>
              </div>
              <p>
                {t(
                  "Nonbinding until confirmed. Unknown rates and charges are not treated as zero. Half-day and full-day working hours require agreement.",
                  "확인 전 견적은 구속력이 없습니다. 미확정 요금과 비용을 0으로 계산하지 않습니다. 반일 및 종일의 근무 시간은 협의가 필요합니다.",
                )}
              </p>
              <a className="kt-button" href={quotationHref}>
                {t("Request a Quote", "견적 요청")}
              </a>
              <p>
                {t(
                  "Download or copy this estimate for your project discussion, then submit your requirements through Get a Quotation. Scope, rates and availability require manual confirmation.",
                  "견적을 다운로드하거나 복사한 후 견적 요청 양식으로 요구사항을 보내 주세요. 작업 범위, 요금과 가용 일정은 담당자 확인 후 확정합니다.",
                )}
              </p>
              <div className="kt-estimate-actions">
                <button
                  type="button"
                  disabled={!result.valid}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(summary);
                      setNotice(t("Estimate copied.", "견적을 복사했습니다."));
                    } catch {
                      setNotice(
                        t(
                          "Copy unavailable. Please download the estimate.",
                          "복사할 수 없습니다. 견적을 다운로드하세요.",
                        ),
                      );
                    }
                  }}
                >
                  {t("Copy estimate", "견적 복사")}
                </button>
                <button
                  type="button"
                  disabled={!result.valid}
                  onClick={download}
                >
                  {t("Download estimate", "견적 다운로드")}
                </button>
              </div>
              <p role="status">{notice}</p>
            </aside>
          </div>
        </div>
      </section>
      <KoreaCoverage locale={locale} />
    </>
  );
}

function engagementLabel(value: EstimateInput["engagement"], ko: boolean) {
  return ({hourly:ko?"시간제":"Hourly",halfDay:ko?"반일":"Half-day",fullDay:ko?"종일":"Full-day"})[value];
}
