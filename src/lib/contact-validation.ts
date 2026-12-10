import { parsePhoneNumberFromString } from "libphonenumber-js/max";
export const services = ["onsite-it-field-engineering", "network-infrastructure", "server-data-center", "remote-smart-hands", "desktop-euc-support", "microsoft-endpoint-support", "it-asset-lifecycle", "structured-cabling-migration", "av-workplace-technology", "other"] as const;
export const urgencies = ["emergency", "next-business-day", "scheduled", "pricing-only"] as const;
export const fieldLimits = { name: 200, company: 200, email: 254, phone: 60, when: 200, where: 300, reference: 200, message: 5000 } as const;
export type ContactField = keyof typeof fieldLimits | "service" | "urgency";
export type ContactErrors = Partial<Record<ContactField, "required" | "invalid" | "tooLong">>;
export type Enquiry = Record<keyof typeof fieldLimits, string> & { locale: "en" | "ko"; service: typeof services[number]; urgency: typeof urgencies[number] | "" };
export function validateEnquiry(input: unknown): { data?: Enquiry; errors: ContactErrors } {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { errors: { name: "required", email: "required", service: "required", message: "required" } };
  const raw = input as Record<string, unknown>, values: Record<string, string> = {}, errors: ContactErrors = {};
  for (const [key, max] of Object.entries(fieldLimits)) {
    const value = raw[key];
    if (typeof value !== "string" && value !== undefined) { errors[key as ContactField] = "invalid"; continue; }
    const text = typeof value === "string" ? value.trim().normalize("NFC") : "";
    values[key] = text;
    if (text.length > max) errors[key as ContactField] = "tooLong";
    // Keep message line breaks, but reject control characters and header injection elsewhere.
    if (key === "message" ? /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(text) : /[\x00-\x1f\x7f]/.test(text)) errors[key as ContactField] = "invalid";
  }
  for (const key of ["name", "email", "message"] as const) if (!values[key]) errors[key] = "required";
  if (values.email && !/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(values.email)) errors.email = "invalid";
  if(values.phone){const phone=parsePhoneNumberFromString(values.phone,{extract:false});if(!phone?.isValid()) errors.phone="invalid";else values.phone=phone.number;}
  if (!services.includes(raw.service as typeof services[number])) errors.service = raw.service ? "invalid" : "required";
  if (raw.urgency && !urgencies.includes(raw.urgency as typeof urgencies[number])) errors.urgency = "invalid";
  if (raw.locale !== "en" && raw.locale !== "ko") errors.name = "invalid";
  return Object.keys(errors).length ? { errors } : { data: { ...values, service: raw.service, urgency: raw.urgency || "", locale: raw.locale } as Enquiry, errors };
}
