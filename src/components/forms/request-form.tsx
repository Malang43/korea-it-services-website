"use client";
import {engineerClassification} from '@/lib/engineer-classification';
import type { CountryCode } from "libphonenumber-js";
import { InternationalPhone } from "./international-phone";
import { useEffect, useRef, useState } from "react";
import {
  requestServices,
  limits,
  validateRequest,
} from "@/lib/request-validation";
import type { Engineer } from "@/lib/engineers";
import {EngineerLanguage} from '@/components/koreatech/engineer-cv-sections';
import { roleTemplates, bookingServiceFor, localizedSkill } from "@/lib/platform-catalog";
import Image from "next/image";
import type { Locale } from "@/types/site";
import {
  engineerLevels,
  isEngineerLevel,
  pricing,
  requestPricing,
} from "@/lib/pricing";
const koreanServices = [
  "네트워크 스마트 핸즈",
  "랙 설치",
  "데스크톱 지원",
  "데이터센터 지원",
  "네트워크 설치",
  "하드웨어 교체",
  "서버 지원",
  "구조화 배선",
  "엔드포인트 관리",
  "기타 기업 IT 서비스",
  "AV 및 업무 공간 기술",
  "IT 자산 철거 및 안전한 폐기 협의",
  "IT 장비 공급 및 광 연결 문의",
];
const noEngineers: readonly Engineer[] = [];
const labels: Record<string, [string, string]> = {
  name: ["Full name", "성명"],
  company: ["Company", "회사명"],
  email: ["Business email", "업무 이메일"],
  phone: ["Contact phone", "국가 코드 포함 전화번호 (+82…)"],
  whatsapp: ["WhatsApp", "WhatsApp (국가 코드 포함)"],
  country: ["Country", "국가"],
  city: ["City / region", "도시 / 지역"],
  address: ["Site address / general location", "현장 주소 / 위치"],
  date: ["Preferred date", "희망 날짜"],
  time: ["Preferred start time", "희망 시작 시간"],
  duration: ["Duration (hours, 1–720)", "작업 시간 (1–720시간)"],
  engineers: ["Number of engineers (1–50)", "엔지니어 수 (1–50명)"],
  message: ["Detailed work description", "상세 작업 설명"],
  technical: ["Technical requirements", "기술 요구 사항"],
  access: ["Site access requirements", "현장 출입 요건"],
  notes: ["Additional instructions", "추가 안내"],
};
export function RequestForm({
  locale,
  kind,
  whatsappUrl,
  approvedEngineers = noEngineers,
}: {
  locale: Locale;
  kind: "booking" | "quotation";
  whatsappUrl?: string;
  approvedEngineers?: readonly Engineer[];
}) {
  const ko = locale === "ko",
    t = (en: string, kr: string) => (ko ? kr : en);
  const [stage, setStage] = useState(0),
    [sameWhatsapp, setSameWhatsapp] = useState(false),
    [phoneCountries, setPhoneCountries] = useState<Record<string, CountryCode>>(
      { phone: "KR", whatsapp: "KR" },
    ),
    [data, setData] = useState<Record<string, string>>({
      country: "South Korea",
      timezone: "Asia/Seoul",
      duration: kind === "booking" ? "" : "4",
      engineers: kind === "booking" ? "" : "1",
      level: "recommend",
      preferredEngineer: "",
      communication: "email",
      service: kind === "booking" ? "Other Enterprise IT Services" : requestServices[0],
    }),
    [consent, setConsent] = useState(false),
    [whatsappConsent, setWhatsappConsent] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [result, setResult] = useState<{
      reference: string;
      partial: boolean;
    } | null>(null),
    [enabled, setEnabled] = useState<boolean | null>(null),
    [availabilityError, setAvailabilityError] = useState(""),
    [filter, setFilter] = useState("");
  const token = useRef(""),
    requestId = useRef(""),
    heading = useRef<HTMLHeadingElement>(null),
    snapshot = useRef(""),
    submittedAt = useRef("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    Promise.resolve().then(() =>
      setData((d) => {
        const next = { ...d };
        const requestedLevel = q.get("level");
        if (requestedLevel && isEngineerLevel(requestedLevel))
          next.level = requestedLevel;
        const role = roleTemplates.find((r) => r.id === q.get("requestedRole"));
        const person = approvedEngineers.find(
          (e) => e.id === q.get("preferredEngineer"),
        );
        if (role) {
          next.requestedRole = role.id;
          next.level = role.level;
          next.city = role.region;
        }
        if (person) {
          next.preferredEngineer = person.id;
          next.level = person.level;
          if(kind === "quotation")next.city = person.regions[0] || next.city;
          if(kind === "quotation")next.technical = person.skills.join(", ");
          next.service = bookingServiceFor(person.services[0] || "hands");
          next.requestedRole = "";
        }
        for (const key of [
          "technical",
          "city",
          "service",
          "date",
          "time",
          "duration",
          "engineers",
          "notes",
        ]) {
          const value = q.get(key);
          if (value) next[key] = value;
        }
        return next;
      }),
    );
    fetch("/api/contact/")
      .then(async (r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((v) => {
        setEnabled(v.enabled === true);
        token.current = v.token || "";
      })
      .catch((reason) => {
        setEnabled(false);
        setAvailabilityError(
          reason instanceof Error && reason.message === "429"
            ? "rate"
            : "unavailable",
        );
      });
    requestId.current = crypto.randomUUID();
  }, [approvedEngineers,kind]);
  useEffect(() => {
    if (stage > 0) heading.current?.focus();
  }, [stage]);
  useEffect(() => {
    window.history.replaceState(
      { ...window.history.state, bookingStep: 0 },
      "",
    );
    const back = (event: PopStateEvent) => {
      setStage(
        Number.isInteger(event.state?.bookingStep)
          ? event.state.bookingStep
          : 0,
      );
      setError("");
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  function navigate(next: number) {
    setError("");
    setStage(next);
    window.history.pushState(
      { ...window.history.state, bookingStep: next },
      "",
    );
  }
  const update = (key: string, value: string) => {
    setData((d) => ({
      ...d,
      [key]: value,
      ...(key === "level" ? { requestedRole: "", preferredEngineer: "" } : {}),
      ...(key === "preferredEngineer"
        ? {
            requestedRole: "",
            ...(approvedEngineers.find((e) => e.id === value)
              ? { level: approvedEngineers.find((e) => e.id === value)!.level,
                  city: kind === "quotation" ? approvedEngineers.find((e) => e.id === value)!.regions[0] || d.city : d.city,
                  technical: kind === "quotation" ? approvedEngineers.find((e) => e.id === value)!.skills.join(", ") : d.technical,
                  service: bookingServiceFor(approvedEngineers.find((e) => e.id === value)!.services[0] || "hands") }
              : {level:"recommend",technical:""}),
          }
        : {}),
      ...(key === "phone" && sameWhatsapp ? { whatsapp: value } : {}),
    }));
    setError("");
  };
  const costs = requestPricing(data, locale);
  const field = (key: keyof typeof labels, required = false, type = "text") =>
    key === "phone" || key === "whatsapp" ? (
      <div key={key}>
        <span>
          {labels[key][ko ? 1 : 0]} {required ? "*" : t("(optional)", "(선택)")}
        </span>
        <InternationalPhone
          initialCountry={phoneCountries[key]}
          onCountryChange={(country) =>
            setPhoneCountries((previous) => ({ ...previous, [key]: country }))
          }
          name={key}
          value={data[key] || ""}
          locale={locale}
          required={required}
          disabled={key === "whatsapp" && sameWhatsapp}
          onChange={(value) => update(key, value)}
        />
      </div>
    ) : (
      <label key={key}>
        {labels[key][ko ? 1 : 0]} {required ? "*" : t("(optional)", "(선택)")}
        {["message", "technical", "access", "notes"].includes(key) ? (
          <textarea
            name={key}
            value={data[key] || ""}
            required={required}
            maxLength={limits[key as keyof typeof limits]}
            onChange={(e) => update(key, e.target.value)}
            rows={4}
          />
        ) : (
          <input
            name={key}
            value={data[key] || ""}
            required={required}
            type={type}
            maxLength={limits[key as keyof typeof limits]}
            min={
              key === "duration" ? "1" : key === "engineers" ? "1" : undefined
            }
            max={
              key === "duration"
                ? "720"
                : key === "engineers"
                  ? "50"
                  : undefined
            }
            onChange={(e) => update(key, e.target.value)}
          />
        )}
      </label>
    );
  async function submit() {
    if (busy) return;
    if (!submittedAt.current) submittedAt.current = new Date().toISOString();
    const payload = {
      ...data,
      locale,
      kind,
      ...(kind === "booking" ? {requestMode: "assisted-booking"} : {}),
      consent,
      whatsappConsent,
      submittedAt: submittedAt.current,
      website: data.website || "",
    };
    const validation = validateRequest(
      payload,
      new Date(),
      approvedEngineers.map((e) => e.id),
    );
    if (validation.errors.length) {
      setError(
        t("Please check: ", "다음 항목을 확인하세요: ") +
          validation.errors.map((k) => labels[k]?.[ko ? 1 : 0] || k).join(", "),
      );
      return;
    }
    const serialized = JSON.stringify(payload);
    if (snapshot.current && snapshot.current !== serialized)
      requestId.current = crypto.randomUUID();
    snapshot.current = serialized;
    setBusy(true);
    setError("");
    try {
      // Renew an expired challenge without losing the request or its retry ID.
      const issuedAt = Number(token.current.split(".")[0]);
      if (!issuedAt || Date.now() - issuedAt > 25 * 60 * 1000) {
        const challenge = await fetch("/api/contact/");
        if (!challenge.ok)
          throw new Error(challenge.status === 429 ? "rate" : "unavailable");
        const fresh = await challenge.json();
        if (!fresh.enabled || !fresh.token) throw new Error("disabled");
        token.current = fresh.token;
        await new Promise((resolve) => setTimeout(resolve, 2100));
      }
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          token: token.current,
          requestId: requestId.current,
        }),
      });
      if (response.status === 429) throw new Error("rate");
      const value = await response.json();
      if (value.code === "disabled") throw new Error("disabled");
      if (!response.ok || !value.accepted) throw new Error();
      setResult(value);
    } catch (reason) {
      setError(
        reason instanceof Error && reason.message === "rate"
          ? t(
              "Too many requests. Wait several minutes, then retry this same request. Your details remain here.",
              "요청이 너무 많습니다. 입력 내용은 유지됩니다. 몇 분 후 같은 요청을 다시 시도해 주세요.",
            )
          : reason instanceof Error && reason.message === "disabled"
            ? t(
                "Online delivery is currently disabled. Your request has not been submitted. Contact info@onsiteitdesk.com.",
                "온라인 전송이 비활성화되어 요청이 제출되지 않았습니다. 이메일로 문의해 주세요.",
              )
            : t(
                "We could not confirm receipt. Your details remain here. Retry this same request, or email info@onsiteitdesk.com.",
                "접수를 확인하지 못했습니다. 입력 내용은 유지됩니다. 다시 시도하거나 info@onsiteitdesk.com으로 문의해 주세요.",
              ),
      );
    } finally {
      setBusy(false);
    }
  }
  if (result)
    return (
      <section className="oit-request" role="status">
        <h2>
          {t("Your request has been received.", "요청이 접수되었습니다.")}
        </h2>
        <p>{result.reference}</p>
        <p>
          {t(
            "Availability, scope, travel expenses, pricing and final scheduling require manual confirmation.",
            "가용성, 작업 범위, 출장비, 가격 및 최종 일정은 담당자의 확인이 필요합니다.",
          )}
        </p>
        <p>
          {result.partial
            ? t(
                "Your request was accepted by our email provider. We could not confirm your acknowledgement email. Please keep your reference.",
                "이메일 제공업체가 요청을 접수했으나 확인 이메일 전송 여부는 확인하지 못했습니다. 참조 번호를 보관하세요.",
              )
            : t(
                "Our email provider accepted the owner notification and your acknowledgement. Inbox delivery is not guaranteed.",
                "이메일 제공업체가 담당자 알림과 고객 확인 이메일을 접수했습니다.",
              )}
        </p>
        {whatsappUrl && (
          <a
            className="kt-button"
            href={`${whatsappUrl}?text=${encodeURIComponent(result.reference)}`}
          >
            {t("Continue on WhatsApp", "WhatsApp으로 계속하기")}
          </a>
        )}
      </section>
    );
  if (kind === "booking") return <section className="oit-request oit-short-booking">
    <h2>{t("Request an Engineer", "엔지니어 요청")}</h2>
    <p>{t("Tell us what you need. We confirm the engineer, scope, schedule and price before any booking.", "필요한 지원 내용을 알려 주세요. 엔지니어, 작업 범위, 일정과 비용은 예약 확정 전에 안내합니다.")}</p>
    <form onSubmit={event=>{event.preventDefault();void submit();}}>
      <div className="oit-form-grid">
        <label className="booking-wide">{t("Selected engineer", "희망 엔지니어")}
          <select name="preferredEngineer" value={data.preferredEngineer||""} onChange={event=>update("preferredEngineer",event.target.value)}>
            <option value="">{t("Help me choose an engineer", "적합한 엔지니어 추천 요청")}</option>
            {approvedEngineers.map(engineer=><option key={engineer.id} value={engineer.id}>{engineer.displayName} · {engineer.level} · ${pricing.engineerHourly[engineer.level as keyof typeof pricing.engineerHourly]}{t("/hour", "/시간")}</option>)}
          </select>
        </label>
        {field("name",true)}{field("email",true,"email")}
        {field("phone",true,"tel")}{field("company")}
        {field("address",true)}{field("date",false,"date")}
        <div className="booking-wide">{field("message",true)}</div>
      </div>
      <p className="booking-rate">{data.preferredEngineer?costs.rateLabel:t(`Hourly rates: L1 $${pricing.engineerHourly.L1} · L2 $${pricing.engineerHourly.L2} · L3 $${pricing.engineerHourly.L3}. We will help you choose the appropriate level.`, `시간당 요금: L1 $${pricing.engineerHourly.L1} · L2 $${pricing.engineerHourly.L2} · L3 $${pricing.engineerHourly.L3}. 작업에 적합한 등급을 안내합니다.`)}</p>
      <p>{t("Hours, travel and final availability are confirmed after review. Your phone number can also be your WhatsApp contact; we will not send WhatsApp messages without your consent.", "작업 시간, 출장비와 최종 가능 일정은 검토 후 확인합니다. WhatsApp 연락처와 같은 전화번호를 입력할 수 있으며, 동의 없이 WhatsApp 메시지를 보내지 않습니다.")}</p>
      <label className="oit-check"><input type="checkbox" required checked={consent} onChange={event=>setConsent(event.target.checked)}/><span>{t("I agree to processing my information for this request.", "이 요청 처리를 위한 개인정보 이용에 동의합니다.")} <a href={`${ko?"/ko":""}/privacy/`}>{t("Privacy notice", "개인정보 처리방침")}</a></span></label>
      <div className="oit-honey" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={data.website||""} onChange={event=>update("website",event.target.value)}/></label></div>
      {error&&<p role="alert" className="oit-notice">{error}</p>}
      {enabled===false&&<p role="status">{t("Online delivery is currently unavailable. Please email info@onsiteitdesk.com.", "현재 온라인 접수를 이용할 수 없습니다. info@onsiteitdesk.com으로 문의해 주세요.")}</p>}
      <button className="kt-button" disabled={busy||enabled!==true}>{busy?t("Submitting…", "전송 중…"):t("Request an Engineer", "엔지니어 요청")}</button>
    </form>
  </section>;
  const stages = [
    t("Requirements", "요구 사항"),
    t("Engineer options", "엔지니어 옵션"),
    t("Contact details", "연락처"),
    t("Review & submit", "검토 및 제출"),
  ];
  return (
    <section className="oit-request">
      <ol className="oit-steps">
        {stages.map((s, i) => (
          <li
            className={i < stage ? "is-complete" : ""}
            key={s}
            aria-current={stage === i ? "step" : undefined}
          >
            {i < stage ? "✓" : i + 1}. {s}
          </li>
        ))}
      </ol>
      <h2 ref={heading} tabIndex={-1}>
        {stages[stage]}
      </h2>
      <p>
        {t(
          "No account needed. Approved hourly rates are shown below. All requests require manual confirmation.",
          "계정이 필요하지 않습니다. 승인된 시간당 요금은 아래에서 확인하세요. 모든 요청은 담당자 확인 후 확정됩니다.",
        )}
      </p>
      <aside
        className="oit-approved-pricing"
        aria-label={t("Approved engineer pricing", "승인된 엔지니어 요금")}
      >
        {data.requestedRole && (
          <p>
            <strong>
              {
                roleTemplates.find((r) => r.id === data.requestedRole)?.title[
                  locale
                ]
              }
            </strong>
            <br />
            {t(
              "Your preferred expertise. Engineer assignment is confirmed after review.",
              "희망 전문 분야입니다. 담당 엔지니어는 검토 후 확정됩니다.",
            )}
          </p>
        )}
        <div>
          {engineerLevels.map((level) => (
            <span
              key={level}
              className={data.level === level ? "is-selected" : ""}
            >
              {level}{" "}
              <strong>
                ${pricing.engineerHourly[level]}
                <small>{t("/hour", "/시간")}</small>
              </strong>
            </span>
          ))}
        </div>
        <p>{costs.rateLabel}</p>
        <p>
          <b>
            {t("Hourly labour estimate", "시간제 인건비 예상 금액")}:{" "}
            {costs.labourLabel}
          </b>
        </p>
        <p>{costs.travelLabel}</p>
        <small>{costs.confirmationLabel}</small>
      </aside>
      {enabled === false && (
        <p className="oit-notice">
          {availabilityError === "rate"
            ? t(
                "Too many requests. Wait several minutes, then reload this page before completing your request.",
                "요청이 너무 많습니다. 몇 분 후 페이지를 새로 고침해 주세요.",
              )
            : availabilityError
              ? t(
                  "Online submission is temporarily unavailable. Please reload later or email info@onsiteitdesk.com.",
                  "온라인 접수를 일시적으로 사용할 수 없습니다. 나중에 다시 시도하거나 이메일로 문의해 주세요.",
                )
              : t(
                  "Online delivery is currently disabled. You can prepare your request below or email info@onsiteitdesk.com.",
                  "온라인 접수가 현재 비활성화되어 있습니다. 아래에서 요청을 준비하거나 info@onsiteitdesk.com으로 이메일을 보내세요.",
                )}
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (stage < 3) {
            const checks = validateRequest(
              { ...data, kind, locale, consent: true, whatsappConsent },
              new Date(),
              approvedEngineers.map((e) => e.id),
            );
            const relevant =
              stage === 0
                ? [
                    "country",
                    "city",
                    "address",
                    "date",
                    "time",
                    "schedule",
                    "duration",
                    "engineers",
                    "service",
                    "timezone",
                  ]
                : stage === 2
                  ? [
                      "name",
                      "company",
                      "email",
                      "phone",
                      "whatsapp",
                      "message",
                      "communication",
                    ]
                  : ["preferredEngineer", "level"];
            const invalid = checks.errors.filter((k) => relevant.includes(k));
            if (invalid.length) {
              setError(
                t("Please check: ", "확인해 주세요: ") +
                  invalid.map((k) => labels[k]?.[ko ? 1 : 0] || k).join(", "),
              );
              return;
            }
            navigate(stage + 1);
          } else void submit();
        }}
      >
        <div className="oit-fields">
          {stage === 0 && (
            <>
              <label>
                {t("Service *", "서비스 *")}
                <select
                  value={data.service}
                  onChange={(e) => update("service", e.target.value)}
                >
                  {requestServices.map((s, i) => (
                    <option key={s} value={s}>
                      {ko ? koreanServices[i] : s}
                    </option>
                  ))}
                </select>
              </label>
              {field("country", true)}
              {field("city", true)}
              {field("address")}
              {field("date", false, "date")}
              {field("time", false, "time")}
              <label>
                {t("Time zone", "시간대")}
                <input readOnly value="Asia/Seoul (UTC+09:00)" />
              </label>
              {field("duration", true, "number")}
              {field("engineers", true, "number")}
              <label>
                {t("Technical level", "기술 수준")}
                <select
                  name="level"
                  value={data.level}
                  onChange={(e) => update("level", e.target.value)}
                >
                  <option value="recommend">
                    {t("Please recommend", "추천 요청")}
                  </option>
                  {engineerLevels.map((level) => (
                    <option key={level} value={level}>
                      {level} — ${pricing.engineerHourly[level]}
                      {t("/hour per engineer", "/시간 · 1명 기준")}
                    </option>
                  ))}
                  {["standard", "senior"].includes(data.level) && (
                    <option value={data.level}>{data.level}</option>
                  )}
                </select>
              </label>
            </>
          )}
          {stage === 1 && (
            <div className="oit-wide">
              <label>
                {t(
                  "Preferred expertise",
                  "희망 전문 분야",
                )}
                <select
                  name="requestedRole"
                  value={data.requestedRole || ""}
                  onChange={(e) => {
                    const role = roleTemplates.find(
                      (r) => r.id === e.target.value,
                    );
                    setData((d) => ({
                      ...d,
                      requestedRole: role?.id || "",
                      preferredEngineer: "",
                      ...(role
                        ? {
                            level: role.level,
                            city: role.region,
                            technical: role.skills.join(", "),
                          }
                        : {}),
                    }));
                  }}
                >
                  <option value="">
                    {t("No role preference", "역할 지정 없음")}
                  </option>
                  {roleTemplates.map((r) => (
                    <option value={r.id} key={r.id}>
                      {r.title[locale]} · {r.level} · ${r.hourly}/hr
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t(
                  "Filter published profiles by city, service, skill, level or language",
                  "공개 프로필 검색: 도시, 서비스, 기술, 수준 또는 언어",
                )}
                <input
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                />
              </label>
              <label className="oit-engineer">
                <input
                  type="radio"
                  name="engineer"
                  checked={!data.preferredEngineer}
                  onChange={() => update("preferredEngineer", "")}
                />
                {t(
                  "Request a suitable engineer — let Onsite IT Desk recommend",
                  "적합한 엔지니어 추천 요청",
                )}
              </label>
              {approvedEngineers
                .filter((e) =>
                  [
                    ...e.regions,
                    ...e.services,
                    ...e.skills,
                    e.level,
                    ...e.languages,
                  ]
                    .join(" ")
                    .toLowerCase()
                    .includes(filter.toLowerCase()),
                )
                .map((e) => (
                  <article className="oit-engineer" key={e.id}>
                    {e.photo && e.photoPublicationApproved && (
                      <Image
                        src={e.photo}
                        alt={e.displayName}
                        width={80}
                        height={80}
                      />
                    )}
                    <h3>{e.displayName}</h3>
                    <p>
                      {ko ? e.titleKo || e.title : e.title} · {e.level}
                      {e.experienceVerified && e.yearsExperience > 0 && <> · {e.yearsExperience} {t("years experience", "년 경력")}</>}
                    </p>
                    <p className="pro-classification">{engineerClassification(e.level,locale)}</p><p>{e.regions.join(", ")}</p>
                    <EngineerLanguage engineer={e} locale={locale} compact/>
                    <p>{e.skills.map(s=>localizedSkill(s,locale)).join(", ")}</p>
                    <p>
                      {e.credentialsVerified ? e.certifications.join(", ") : ""}
                    </p>
                    <p>
                      {t(
                        "Rates and availability upon confirmation",
                        "요금 및 가용성은 확인 후 안내",
                      )}
                    </p>
                    <p>
                      {requestPricing({preferredEngineer:e.id,level:e.level,duration:"1",engineers:"1"},locale).rateLabel}
                    </p>
                    <label>
                      <input
                        type="radio"
                        name="engineer"
                        checked={data.preferredEngineer === e.id}
                        onChange={() => update("preferredEngineer", e.id)}
                      />
                      {t("Request This Engineer", "이 엔지니어 요청")}
                    </label>
                  </article>
                ))}
              <p>
                {t(
                  "Engineer preferences are subject to manual confirmation. No live availability is shown.",
                  "희망 엔지니어는 수동 확인이 필요합니다. 실시간 가용성을 표시하지 않습니다.",
                )}
              </p>
            </div>
          )}
          {stage === 2 && (
            <>
              {field("name", true)}
              {field("company", true)}
              {field("email", true, "email")}
              {field("phone", true, "tel")}
              <label className="oit-wide oit-check">
                <input
                  type="checkbox"
                  checked={sameWhatsapp}
                  onChange={(e) => {
                    setSameWhatsapp(e.target.checked);
                    if (e.target.checked) update("whatsapp", data.phone || "");
                  }}
                />
                {t(
                  "My WhatsApp number is the same as my contact number.",
                  "WhatsApp 번호가 연락처와 같습니다.",
                )}
              </label>
              {field("whatsapp", false, "tel")}
              <label>
                {t("Preferred communication", "희망 연락 방법")}
                <select
                  value={data.communication}
                  onChange={(e) => update("communication", e.target.value)}
                >
                  <option value="email">{t("Email", "이메일")}</option>
                  <option value="phone">{t("Phone", "전화")}</option>
                  <option value="whatsapp">WhatsApp</option>
                </select>
              </label>
              {field("message", true)}
              {field("technical")}
              {field("access")}
              {field("notes")}
              <p className="oit-wide">
                {t(
                  "Do not include passwords, credentials or confidential network configurations.",
                  "비밀번호, 인증 정보 또는 기밀 네트워크 설정을 입력하지 마세요.",
                )}
              </p>
              <label className="oit-wide oit-check">
                <input
                  type="checkbox"
                  checked={whatsappConsent}
                  onChange={(e) => setWhatsappConsent(e.target.checked)}
                />
                {t(
                  "I agree to manual WhatsApp communication about this request (optional).",
                  "이 요청에 대한 수동 WhatsApp 연락에 동의합니다 (선택).",
                )}
              </label>
            </>
          )}
          {stage === 3 && (
            <div className="oit-wide">
              <div className="oit-actions">
                {stages.slice(0, 3).map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    className="kt-button kt-button-secondary"
                    onClick={() => {
                      navigate(i);
                    }}
                  >
                    {t("Edit ", "수정: ")}
                    {label}
                  </button>
                ))}
              </div>
              <dl className="oit-summary">
                {Object.entries(data)
                  .filter(([k, v]) => v && k !== "website")
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt>
                        {labels[k]?.[ko ? 1 : 0] ||
                          {
                            service: t("Service", "서비스"),
                            timezone: t("Time zone", "시간대"),
                            level: t("Level", "수준"),
                            communication: t("Communication", "연락 방법"),
                            preferredEngineer: t(
                              "Preferred engineer",
                              "희망 엔지니어",
                            ),
                            requestedRole: t(
                              "Requested service role",
                              "요청 서비스 역할",
                            ),
                          }[k] ||
                          k}
                      </dt>
                      <dd>{k === "preferredEngineer" ? approvedEngineers.find(e=>e.id===v)?.displayName || t("Request a suitable engineer", "적합한 엔지니어 요청") : k === "requestedRole" ? roleTemplates.find(r=>r.id===v)?.title[locale] || "" : v}</dd>
                    </div>
                  ))}
                <div>
                  <dt>{t("Engineer", "엔지니어")}</dt>
                  <dd>
                    {approvedEngineers.find(
                      (e) => e.id === data.preferredEngineer,
                    )?.displayName ||
                      t("Request a suitable engineer", "적합한 엔지니어 요청")}
                  </dd>
                </div>
                <div>
                  <dt>{t("Pricing", "가격")}</dt>
                  <dd>
                    {costs.rateLabel}
                    <br />
                    {costs.labourLabel}
                    <br />
                    {costs.travelLabel}
                    <br />
                    {costs.confirmationLabel}
                  </dd>
                </div>
              </dl>
              <label className="oit-check">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  {t(
                    "I have read the privacy notice and agree to processing for this request. This request is not a confirmed booking or binding quotation.",
                    "개인정보 처리방침을 읽었으며 이 요청 처리를 위한 정보 이용에 동의합니다. 이 요청은 예약 확정 또는 구속력 있는 견적이 아닙니다.",
                  )}{" "}
                  <a href={`${ko ? "/ko" : ""}/privacy/`}>
                    {t("Privacy notice", "개인정보 처리방침")}
                  </a>
                </span>
              </label>
            </div>
          )}
        </div>
        <div className="oit-honey" aria-hidden="true">
          <label>
            Website
            <input
              tabIndex={-1}
              autoComplete="off"
              value={data.website || ""}
              onChange={(e) => update("website", e.target.value)}
            />
          </label>
        </div>
        {error && (
          <p role="alert" className="oit-notice">
            {error}
          </p>
        )}
        <div className="oit-actions">
          {stage > 0 && (
            <button
              type="button"
              className="kt-button kt-button-secondary"
              disabled={busy}
              onClick={() => {
                navigate(stage - 1);
              }}
            >
              {t("Previous", "이전")}
            </button>
          )}
          <button
            className="kt-button"
            disabled={busy || (stage === 3 && !enabled)}
          >
            {busy
              ? t("Submitting…", "전송 중…")
              : stage === 3
                ? t("Submit Quotation Request", "견적 요청 제출")
                : t("Next", "다음")}
          </button>
        </div>
      </form>
    </section>
  );
}
