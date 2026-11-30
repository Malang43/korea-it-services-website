/** USD per engineer. Null means no approved rate, never a free service. */
export const pricing = {
  currency: "USD",
  onsite: { hourly: null, halfDay: null, fullDay: null, additionalHour: null },
  remote: { hourly: null, halfDay: null, fullDay: null, additionalHour: null },
  weekend: null,
  travel: null,
} satisfies { currency: string; onsite: RateSet; remote: RateSet; weekend: number | null; travel: number | null };

export type RateSet = Record<"hourly" | "halfDay" | "fullDay" | "additionalHour", number | null>;
export type EstimateInput = {
  mode: "onsite" | "remote";
  engagement: "hourly" | "halfDay" | "fullDay";
  engineers: number;
  days: number;
  hours: number;
  additionalHours: number;
  weekend: boolean;
  travel: boolean;
};
export function calculateEstimate(input: EstimateInput, config: { onsite: RateSet; remote: RateSet; weekend: number | null; travel: number | null } = pricing) {
  const valid = [input.engineers, input.days, input.hours].every(n => Number.isInteger(n) && n >= 1 && n <= 365)
    && input.engineers <= 50 && input.hours <= 24 && Number.isInteger(input.additionalHours) && input.additionalHours >= 0 && input.additionalHours <= 24
    && (input.engagement !== "hourly" || input.hours + input.additionalHours <= 24)
    && ["onsite", "remote"].includes(input.mode) && ["hourly", "halfDay", "fullDay"].includes(input.engagement);
  if (!valid) return { valid: false, base: null, additional: null, total: null };
  const rates = config[input.mode];
  const rate = rates[input.engagement];
  const safe = (n: number | null) => n !== null && Number.isFinite(n) && n >= 0;
  const base = safe(rate) ? rate! * input.engineers * input.days * (input.engagement === "hourly" ? input.hours : 1) : null;
  const additional = input.additionalHours === 0 ? 0 : safe(rates.additionalHour) ? rates.additionalHour! * input.additionalHours * input.days * input.engineers : null;
  // Travel and weekend policies have no approved charging basis; never infer one.
  const total = base === null || additional === null || input.weekend || (input.mode === "onsite" && input.travel) ? null : Math.round((base + additional) * 100) / 100;
  return { valid: true, base, additional, total };
}
