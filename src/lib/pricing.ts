import { publishedEngineers } from "./engineers";
/** USD per engineer. Null means no approved rate, never a free service. */
export const pricing = {
  currency: "USD",
  // Owner-requested hourly reduction; travel and fixed charges are unchanged.
  engineerHourly: { L1: 39, L2: 49, L3: 69 },
  travelMaximumPerSiteVisit: 79,
  // Proposal for nonbinding estimates; final business approval is still pending.
  packageHours: { halfDay: 4, fullDay: 8 },
  packageHoursApproved: false,
  onsite: { hourly: null, halfDay: null, fullDay: null, additionalHour: null },
  remote: { hourly: null, halfDay: null, fullDay: null, additionalHour: null },
  weekend: null,
  travel: null,
} satisfies {
  currency: string;
  engineerHourly: Record<EngineerLevel, number>;
  travelMaximumPerSiteVisit: number;
  packageHours: { halfDay: number; fullDay: number };
  packageHoursApproved: boolean;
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
function labourCost(rate: number, hours: number, engineers: number, days = 1) {
  return Math.round(rate * hours * engineers * days * 100) / 100;
}
function approvedHourlyRate(level?: string, preferredEngineer?: string, standardRates: Record<EngineerLevel,number> | null = pricing.engineerHourly) {
  const selected = publishedEngineers.find(e=>e.id===preferredEngineer&&e.level===level);
  if (selected?.individualRateApproved && selected.rates.hourly !== null && Number.isFinite(selected.rates.hourly) && selected.rates.hourly >= 0) return selected.rates.hourly;
  return level && isEngineerLevel(level) && standardRates ? standardRates[level] : null;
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
  const rate = approvedHourlyRate(input.level, input.preferredEngineer);
  const hours = Number(input.duration),
    quantity = Number(input.engineers);
  const valid =
    Number.isInteger(hours) &&
    hours >= 1 &&
    hours <= 720 &&
    Number.isInteger(quantity) &&
    quantity >= 1 &&
    quantity <= 50;
  const labour = rate !== null && valid ? labourCost(rate, hours, quantity) : null;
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
  preferredEngineer?: string;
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
    packageHours?: { halfDay: number; fullDay: number };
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
    input.additionalHours <= 720 &&
    ["onsite", "remote"].includes(input.mode) &&
    ["hourly", "halfDay", "fullDay"].includes(input.engagement) &&
    (input.level === undefined || isEngineerLevel(input.level));
  if (!valid)
    return { valid: false, base: null, additional: null, labourSubtotal: null, billableHours: null, total: null };
  const rates = config[input.mode];
  const hourlyRate = approvedHourlyRate(input.level,input.preferredEngineer,config.engineerHourly ?? null);
  const packageHours = input.engagement === "hourly" ? input.hours : config.packageHours?.[input.engagement];
  const useHourly = hourlyRate !== null && packageHours !== undefined;
  const rate = useHourly ? hourlyRate : rates[input.engagement];
  const hoursPerDay = packageHours ?? (input.engagement === "hourly" ? input.hours : 1);
  if (!Number.isInteger(hoursPerDay) || hoursPerDay < 1 || hoursPerDay > 24 || hoursPerDay * input.days + input.additionalHours > 24 * input.days)
    return { valid: false, base: null, additional: null, labourSubtotal: null, billableHours: null, total: null };
  const safe = (n: number | null) => n !== null && Number.isFinite(n) && n >= 0;
  const base = safe(rate)
    ? labourCost(rate!, useHourly || input.engagement === "hourly" ? hoursPerDay : 1, input.engineers, input.days)
    : null;
  const additional =
    input.additionalHours === 0
      ? 0
      : safe(useHourly ? hourlyRate : rates.additionalHour)
        ? labourCost(useHourly ? hourlyRate! : rates.additionalHour!, input.additionalHours, input.engineers)
        : null;
  const labourSubtotal = base === null || additional === null ? null : Math.round((base + additional) * 100) / 100;
  // A travel ceiling is not an actual fee. Do not add it, infer visit counts,
  // or invent weekend/overtime charges when producing a total.
  const total =
    base === null ||
    additional === null ||
    input.weekend ||
    (input.mode === "onsite" && input.travel)
      ? null
      : Math.round((base + additional) * 100) / 100;
  return { valid: true, base, additional, labourSubtotal, billableHours: hoursPerDay * input.days + input.additionalHours, total };
}
