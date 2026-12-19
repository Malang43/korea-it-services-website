import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import { isEngineerLevel } from "./pricing";
import { roleTemplates } from "./platform-catalog";
import { publishedEngineers } from "./engineers";
export const requestServices = [
  "Network Smart Hands",
  "Rack & Stack",
  "Desktop Support",
  "Data Center Support",
  "Network Installation",
  "Hardware Replacement",
  "Server Support",
  "Structured Cabling",
  "Endpoint Management",
  "Other Enterprise IT Services",
  "AV & Workplace Technology",
  "IT Asset Decommissioning & Secure Disposal",
  "IT Equipment Supply & Fiber Optics",
] as const;
export const limits = {
  name: 120,
  company: 160,
  email: 254,
  phone: 30,
  whatsapp: 30,
  country: 80,
  city: 120,
  address: 300,
  date: 10,
  time: 5,
  timezone: 80,
  duration: 3,
  engineers: 2,
  level: 40,
  preferredEngineer: 80,
  requestedRole: 80,
  communication: 20,
  message: 4000,
  technical: 2000,
  access: 1500,
  notes: 1500,
} as const;
export type RequestData = Record<keyof typeof limits, string> & {
  requestMode?: "assisted-booking";
  enquiryType?: "partner" | "equipment" | "decommission";
  enquiryFields?: Record<string, string>;
  locale: "en" | "ko";
  kind: "booking" | "quotation";
  service: string;
  consent: boolean;
  whatsappConsent: boolean;
};
export function normalizePhone(value: string) {
  return (
    parsePhoneNumberFromString(value, { extract: false })?.number ||
    value.replace(/[ ()-]/g, "")
  );
}
export function validateRequest(
  raw: Record<string, unknown>,
  now = new Date(),
  allowedEngineerIds: readonly string[] = [],
) {
  const data = {} as RequestData;
  const errors: string[] = [];
  const shortBooking = raw.kind === "booking" && raw.requestMode === "assisted-booking";
  if (raw.requestMode !== undefined && !shortBooking) errors.push("requestMode");
  for (const [key, max] of Object.entries(limits)) {
    const value = raw[key];
    const text = typeof value === "string" ? value.trim().normalize("NFC") : "";
    if (
      (value !== undefined && typeof value !== "string") ||
      text.length > max ||
      /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(text) ||
      (!["message", "technical", "access", "notes"].includes(key) &&
        /[\r\n]/.test(text))
    )
      errors.push(key);
    data[key as keyof typeof limits] = text;
  }
  for (const key of [
    "name",
    "company",
    "email",
    "phone",
    "country",
    "city",
    "message",
  ] as const)
    if (!data[key] && !(shortBooking && ["company", "city"].includes(key))) errors.push(key);
  if (!/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(data.email))
    errors.push("email");
  for (const key of ["phone", "whatsapp"] as const) {
    data[key] = normalizePhone(data[key]);
    if (
      data[key] &&
      !parsePhoneNumberFromString(data[key], { extract: false })?.isValid()
    )
      errors.push(key);
  }
  if (
    !requestServices.includes(raw.service as (typeof requestServices)[number])
  )
    errors.push("service");
  if (
    !["en", "ko"].includes(String(raw.locale)) ||
    !["booking", "quotation"].includes(String(raw.kind))
  )
    errors.push("request");
  if (raw.consent !== true) errors.push("consent");
  if (data.date) {
    const date = new Date(`${data.date}T00:00:00Z`);
    const today = now.toLocaleDateString("en-CA", { timeZone: "Asia/Seoul" });
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
      !Number.isFinite(+date) ||
      date.toISOString().slice(0, 10) !== data.date ||
      data.date < today
    )
      errors.push("date");
  }
  if (raw.kind === "booking" && (!data.address || (!shortBooking && (!data.date || !data.time))))
    errors.push("schedule");
  if (data.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(data.time))
    errors.push("time");
  if (data.timezone !== "Asia/Seoul") errors.push("timezone");
  if (
    !(shortBooking && !data.duration) && (!/^\d+$/.test(data.duration) ||
    +data.duration < 1 ||
    +data.duration > 720)
  )
    errors.push("duration");
  if (
    !(shortBooking && !data.engineers) && (!/^\d+$/.test(data.engineers) ||
    +data.engineers < 1 ||
    +data.engineers > 50)
  )
    errors.push("engineers");
  // Legacy requests remain valid; no numeric rate is inferred for legacy levels.
  if (
    !["standard", "senior", "recommend"].includes(data.level) &&
    !isEngineerLevel(data.level)
  )
    errors.push("level");
  if (
    !["email", "phone", "whatsapp"].includes(data.communication) ||
    (data.communication === "whatsapp" &&
      (!data.whatsapp || raw.whatsappConsent !== true))
  )
    errors.push("communication");
  if (
    data.preferredEngineer &&
    !allowedEngineerIds.includes(data.preferredEngineer)
  )
    errors.push("preferredEngineer");
  if (data.requestedRole) {
    const role = roleTemplates.find((r) => r.id === data.requestedRole);
    if (!role || role.level !== data.level || data.preferredEngineer)
      errors.push("requestedRole");
  }
  const person = publishedEngineers.find(
    (e) => e.id === data.preferredEngineer,
  );
  if (person && person.level !== data.level) errors.push("level");
  return {
    data: {
      ...data,
      kind: raw.kind,
      locale: raw.locale,
      service: raw.service,
      consent: true,
      whatsappConsent: raw.whatsappConsent === true,
      ...(shortBooking ? {requestMode: "assisted-booking" as const} : {}),
    } as RequestData,
    errors: [...new Set(errors)],
  };
}
