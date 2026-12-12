import { publishedEngineers } from "./engineers";
/** USD per engineer. Null means no approved rate, never a free service. */
export const pricing = {
  currency: "USD",
  // Approved by the owner in the compact homepage review, 11 December 2026.
  engineerHourly: { L1: 39, L2: 59, L3: 79 },
  travelMaximumPerSiteVisit: 79,
  onsite: { hourly: null, halfDay: null, fullDay: null, additionalHour: null },
  remote: { hourly: null, halfDay: null, fullDay: null, additionalHour: null },
  weekend: null,
  travel: null,
} satisfies {
  currency: string;
  engineerHourly: Record<EngineerLevel, number>;
  travelMaximumPerSiteVisit: number;
  onsite: RateSet;
  remote: RateSet;
  weekend: number | null;
  travel: number | null;
};

export type EngineerLevel = "L1" | "L2" | "L3";
export const engineerLevels: readonly EngineerLevel[] = ["L1", "L2", "L3"];
export function isEngineerLevel(value: string): value is EngineerLevel {
  return engineerLevels.includes(value as EngineerLevel);
}
export function requestPricing(
  input: {
    level?: string;
    duration?: string;
    engineers?: string;
    preferredEngineer?: string;
  },
  locale: "en" | "ko",
) {
  const ko = locale === "ko";
  const selected = publishedEngineers.find(
    (e) => e.id === input.preferredEngineer && e.level === input.level,
  );
  const standardRate =
    input.level && isEngineerLevel(input.level)
      ? pricing.engineerHourly[input.level]
      : null;
  const rate =
    selected?.individualRateApproved &&
    selected.rates.hourly !== null &&
    Number.isFinite(selected.rates.hourly) &&
    selected.rates.hourly >= 0
      ? selected.rates.hourly
      : standardRate;
  const hours = Number(input.duration),
    quantity = Number(input.engineers);
  const valid =
    Number.isInteger(hours) &&
    hours >= 1 &&
    hours <= 720 &&
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= 50;
  const labour = rate !== null && valid ? rate * hours * quantity : null;
  const format = (amount: number) =>
    new Intl.NumberFormat(ko ? "ko-KR" : "en-US", {
      style: "currency",
      currency: pricing.currency,
      maximumFractionDigits: 0,
    }).format(amount);
  return {
    rate,
    labour,
    rateLabel:
      rate === null
        ? ko
          ? "등급 선택 후 시간당 요금 안내"
          : "Select L1, L2 or L3 for an hourly rate"
        : `${input.level} · ${format(rate)}${ko ? "/시간 · 1명 기준" : "/hour per engineer"}`,
    labourLabel:
      labour === null
        ? ko
          ? "등급, 시간 및 인원 확인 필요"
          : "Confirm level, hours and engineer quantity"
        : `${format(labour)} (${format(rate!)} × ${hours}${ko ? "시간" : " hours"} × ${quantity}${ko ? "명" : " engineer(s)"})`,
    travelLabel: ko
      ? `해당 시 현장 방문 1회당 최대 $${pricing.travelMaximumPerSiteVisit} (USD). 실제 출장비는 확인 후 확정됩니다.`
      : `Where applicable, travel is capped at $${pricing.travelMaximumPerSiteVisit} USD per site visit. Actual travel charges require confirmation.`,
    confirmationLabel: ko
      ? "인건비 예상 금액이며 출장비, 세금 및 별도 합의 사항은 포함되지 않습니다. 최종 금액과 모든 요청은 담당자 확인 후 확정됩니다."
      : "Labour estimate excludes travel, taxes and separately agreed charges. Final totals and all requests require manual confirmation.",
  };
}

export type RateSet = Record<
  "hourly" | "halfDay" | "fullDay" | "additionalHour",
  number | null
>;
export type EstimateInput = {
  level?: EngineerLevel;
  mode: "onsite" | "remote";
  engagement: "hourly" | "halfDay" | "fullDay";
  engineers: number;
  days: number;
  hours: number;
  additionalHours: number;
  weekend: boolean;
  travel: boolean;
};
export function calculateEstimate(
  input: EstimateInput,
  config: {
    onsite: RateSet;
    remote: RateSet;
    weekend: number | null;
    travel: number | null;
    engineerHourly?: Record<EngineerLevel, number>;
  } = pricing,
) {
  const valid =
    [input.engineers, input.days, input.hours].every(
      (n) => Number.isInteger(n) && n >= 1 && n <= 365,
    ) &&
    input.engineers <= 50 &&
    input.hours <= 24 &&
    Number.isInteger(input.additionalHours) &&
    input.additionalHours >= 0 &&
    input.additionalHours <= 24 &&
    (input.engagement !== "hourly" ||
      input.hours + input.additionalHours <= 24) &&
    ["onsite", "remote"].includes(input.mode) &&
    ["hourly", "halfDay", "fullDay"].includes(input.engagement) &&
    (input.level === undefined || isEngineerLevel(input.level));
  if (!valid)
    return { valid: false, base: null, additional: null, total: null };
  const rates = config[input.mode];
  const rate =
    input.engagement === "hourly" && input.level && config.engineerHourly
      ? config.engineerHourly[input.level]
      : rates[input.engagement];
  const safe = (n: number | null) => n !== null && Number.isFinite(n) && n >= 0;
  const base = safe(rate)
    ? rate! *
      input.engineers *
      input.days *
      (input.engagement === "hourly" ? input.hours : 1)
    : null;
  const additional =
    input.additionalHours === 0
      ? 0
      : safe(rates.additionalHour)
        ? rates.additionalHour! *
          input.additionalHours *
          input.days *
          input.engineers
        : null;
  // A travel ceiling is not an actual fee. Do not add it, infer visit counts,
  // or invent weekend/overtime charges when producing a total.
  const total =
    base === null ||
    additional === null ||
    input.weekend ||
    (input.mode === "onsite" && input.travel)
      ? null
      : Math.round((base + additional) * 100) / 100;
  return { valid: true, base, additional, total };
}
