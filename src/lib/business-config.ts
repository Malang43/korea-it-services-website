import { approvedAssets } from "@/content/approved-assets";

export type Localized<T = string> = Readonly<{ en: T; ko: T }>;
export type OptionalText = Localized<string | undefined>;
export interface BusinessConfig {
  readonly name: string; readonly nameKo: string; readonly origin: string;
  readonly legalName?: string; readonly registration?: string; readonly email?: string; readonly phone?: string;
  readonly generalInquiryEmail?: string; readonly salesEmail?: string; readonly technicalSupportEmail?: string; readonly partnershipEmail?: string;
  readonly whatsappNumber?: string; readonly whatsappUrl?: string; readonly linkedinUrl?: string; readonly facebookUrl?: string; readonly legalNameKo?: string;
  readonly address: OptionalText; readonly hours: OptionalText; readonly descriptions: Localized;
  readonly coverage: OptionalText; readonly paymentTerms: OptionalText; readonly businessType: OptionalText;
  readonly founded: OptionalText; readonly representative: OptionalText; readonly biography: OptionalText;
  readonly languages: OptionalText; readonly credentials: OptionalText;
  readonly commitments: Readonly<Record<"scheduled" | "nextDay" | "emergency" | "contract" | "reporting" | "quoteReply" | "start", OptionalText>>;
  readonly statistics: Readonly<Record<"engineers" | "response" | "contract" | "quote", OptionalText>>;
  readonly logoPath?: string; readonly faviconPath?: string; readonly qrPath?: string; readonly brochurePath?: string;
  readonly capabilityPath: OptionalText;
  readonly photos: Readonly<Record<"cabling" | "switch" | "equipment" | "servers" | "rack" | "staging" | "units" | "ups" | "rear" | "founder", string | undefined>>;
}
type Environment = Readonly<Record<string, string | undefined>>;
const clean = (value: string | undefined) => value?.trim() || undefined;
export function publicAsset(value: string | undefined) {
  const path = clean(value); if (!path) return undefined;
  if (!path.startsWith("/") || path.startsWith("//") || /[\\%?#\x00-\x20]/.test(path) || path.includes("..")) throw new Error("Asset configuration must be a local public path without traversal, query or fragment.");
  return path;
}
export function configuredEmail(value: string | undefined) {
  const email = clean(value); if (!email) return undefined;
  if (email.length > 254 || /[\s\x00-\x1f\x7f]/.test(email) || !/^[^<>@]+@[^<>@]+\.[^<>@]+$/.test(email)) throw new Error("Invalid configured email address.");
  return email;
}
function phoneNumber(value: string | undefined) {
  const raw = clean(value); if (!raw) return undefined;
  if (!/^\+[1-9][\d ()-]{6,24}$/.test(raw)) throw new Error("Configured phone numbers must include the international + country code.");
  const normalized = raw.replace(/[ ()-]/g, "");
  if (!/^\+[1-9]\d{6,14}$/.test(normalized)) throw new Error("Invalid configured international phone number.");
  return normalized;
}
function approvedLink(value: string | undefined, hosts: readonly string[]) {
  const raw = clean(value); if (!raw) return undefined;
  const url = new URL(raw);
  if (url.protocol !== "https:" || url.username || url.password || !hosts.includes(url.hostname) || url.port) throw new Error("Configured contact URL must use HTTPS on the expected provider host.");
  return url.href;
}
export function buildBusinessConfig(env: Environment): BusinessConfig {
  const pair = (key: string): OptionalText => ({ en: clean(env[`${key}_EN`]), ko: clean(env[`${key}_KO`]) });
  const url = new URL(env.NEXT_PUBLIC_SITE_URL || "https://onsiteitdesk.com");
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== "/") throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without credentials, path, query or fragment.");
  if ((env.NODE_ENV === "production" || env.VERCEL === "1" || env.VERCEL_ENV || env.NETLIFY === "true") && (!env.NEXT_PUBLIC_SITE_URL || url.protocol !== "https:" || /^(localhost|127\.|\[::1\])/.test(url.hostname))) {
    throw new Error("Hosted builds require an explicit approved HTTPS NEXT_PUBLIC_SITE_URL; localhost metadata is only permitted for local review.");
  }
  const whatsappNumber = phoneNumber(env.BUSINESS_WHATSAPP_NUMBER || '+821064920015');

  return {
    name: "Onsite IT Desk", nameKo: "온사이트 IT 데스크", origin: url.origin,
    legalName: "Onsite IT Support", legalNameKo: "온사이트 아이티 서포트", registration: "477-76-00656",
    email: configuredEmail(env.CONTACT_EMAIL || "info@onsiteitdesk.com"), phone: phoneNumber(env.CONTACT_PHONE || '+821064920015'), whatsappNumber,
    generalInquiryEmail: configuredEmail(env.CONTACT_GENERAL_EMAIL), salesEmail: configuredEmail(env.CONTACT_SALES_EMAIL),
    technicalSupportEmail: configuredEmail(env.CONTACT_SUPPORT_EMAIL), partnershipEmail: configuredEmail(env.CONTACT_PARTNERSHIP_EMAIL),
    whatsappUrl: whatsappNumber ? `https://wa.me/${whatsappNumber.slice(1)}` : undefined,
    linkedinUrl: clean(env.CONTACT_LINKEDIN_URL) ? (env.CONTACT_LINKEDIN_VERIFIED === "true" ? approvedLink(env.CONTACT_LINKEDIN_URL, ["linkedin.com", "www.linkedin.com"]) : undefined) : "https://www.linkedin.com/company/onsiteitdesk/",
    facebookUrl: clean(env.CONTACT_FACEBOOK_URL) ? (env.CONTACT_FACEBOOK_VERIFIED === "true" ? approvedLink(env.CONTACT_FACEBOOK_URL, ["facebook.com", "www.facebook.com"]) : undefined) : "https://www.facebook.com/people/Onsite-It-Desk/61597081510828/",
    address: pair("BUSINESS_ADDRESS"), hours: pair("BUSINESS_HOURS"),
    descriptions: {
      en: clean(env.BUSINESS_DESCRIPTION_EN) || "On-site technical support for international teams working in Korea. Field deployment, smart hands, office IT, data-centre installations and equipment retirement, with local coordination and clearly defined project handovers.",
      ko: clean(env.BUSINESS_DESCRIPTION_KO) || "한국 현장 작업이 필요한 글로벌 팀을 위한 기술지원, 스마트핸즈, 데이터센터 구축과 장비 철거. 작업 범위와 일정, 인수인계 기준을 사전에 협의합니다. 사업자 정보와 계약 조건은 확인 중입니다.",
    },
    coverage: pair("BUSINESS_COVERAGE"), paymentTerms: pair("BUSINESS_PAYMENT_TERMS"), businessType: pair("BUSINESS_TYPE"), founded: pair("BUSINESS_FOUNDED"),
    representative: pair("BUSINESS_REPRESENTATIVE"), biography: pair("BUSINESS_BIOGRAPHY"), languages: pair("BUSINESS_LANGUAGES"), credentials: pair("BUSINESS_CREDENTIALS"),
    commitments: { scheduled: pair("RESPONSE_SCHEDULED"), nextDay: pair("RESPONSE_NEXT_DAY"), emergency: pair("RESPONSE_EMERGENCY"), contract: pair("RESPONSE_CONTRACT"), reporting: pair("RESPONSE_REPORTING"), quoteReply: pair("RESPONSE_QUOTE_REPLY"), start: pair("RESPONSE_START") },
    statistics: { engineers: pair("STAT_ENGINEERS"), response: pair("STAT_RESPONSE"), contract: pair("STAT_CONTRACT"), quote: pair("STAT_QUOTE") },
    logoPath: publicAsset(env.BRAND_LOGO_PATH) || approvedAssets.logo, faviconPath: publicAsset(env.BRAND_FAVICON_PATH) || approvedAssets.favicon, qrPath: publicAsset(env.CONTACT_QR_PATH), brochurePath: publicAsset(env.BROCHURE_PDF_PATH),
    capabilityPath: { en: publicAsset(env.CAPABILITY_PDF_EN_PATH), ko: publicAsset(env.CAPABILITY_PDF_KO_PATH) },
    photos: { cabling: publicAsset(env.HOME_CABLING_PHOTO_PATH) || approvedAssets.photos.cabling, switch: publicAsset(env.HOME_SWITCH_PHOTO_PATH) || approvedAssets.photos.switch, equipment: publicAsset(env.HOME_EQUIPMENT_PHOTO_PATH) || approvedAssets.photos.equipment, servers: publicAsset(env.PHOTO_RACK_SERVERS_PATH) || approvedAssets.photos.servers, rack: publicAsset(env.PHOTO_SERVER_RACK_PATH) || approvedAssets.photos.rack, staging: publicAsset(env.PHOTO_STAGED_PARTS_PATH) || approvedAssets.photos.staging, units: publicAsset(env.PHOTO_SWITCH_UNITS_PATH) || approvedAssets.photos.units, ups: publicAsset(env.PHOTO_UPS_NETWORK_PATH) || approvedAssets.photos.ups, rear: publicAsset(env.PHOTO_STACK_REAR_PATH) || approvedAssets.photos.rear, founder: publicAsset(env.FOUNDER_PORTRAIT_PATH) || approvedAssets.photos.founder },
  };
}
