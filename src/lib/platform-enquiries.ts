import { validateRequest, type RequestData } from "./request-validation";
export type EnquiryType = "partner" | "equipment" | "decommission";
export const enquiryTitles = {
  partner: { en: "Partnership application", ko: "파트너 협력 신청" },
  equipment: {
    en: "Equipment & fiber sourcing enquiry",
    ko: "장비 및 광 연결 공급 문의",
  },
  decommission: { en: "IT decommissioning enquiry", ko: "IT 자산 철거 문의" },
};
export const enquiryFieldDefinitions = {
  applicantType: { label: ["Applicant type", "신청자 유형"], max: 80 },
  websiteUrl: {
    label: [
      "Website or professional profile URL",
      "웹사이트 또는 전문 프로필 URL",
    ],
    max: 500,
  },
  specializations: {
    label: ["Technical specializations", "기술 전문 분야"],
    max: 1200,
  },
  experience: { label: ["Relevant experience", "관련 경험"], max: 2000 },
  interests: { label: ["Partnership interests", "협력 관심 분야"], max: 1200 },
  productCategory: { label: ["Product category", "제품 분류"], max: 80 },
  manufacturer: { label: ["Manufacturer", "제조사"], max: 120 },
  model: { label: ["Model / part number", "모델 / 부품 번호"], max: 160 },
  quantity: { label: ["Quantity", "수량"], max: 6 },
  deliveryLocation: {
    label: ["Delivery / collection location", "배송 / 수거 위치"],
    max: 300,
  },
  requiredDate: { label: ["Requested date", "희망 날짜"], max: 10 },
  assetDetails: {
    label: ["Equipment and retirement scope", "장비 및 철거 범위"],
    max: 2000,
  },
  disposalRequirements: {
    label: ["Disposal / data handling requirements", "폐기 / 데이터 취급 요건"],
    max: 1500,
  },
} as const;
export const applicantTypes = [
  "Independent IT engineer",
  "Local IT support company",
  "IT subcontractor",
  "International MSP",
  "System integrator",
  "Network installation partner",
  "Data center support partner",
  "Fiber optic specialist",
  "IT equipment supplier",
  "Qualified IT disposal provider",
];
export const applicantTypesKo = [
  "독립 IT 엔지니어",
  "현지 IT 지원 기업",
  "IT 협력업체",
  "해외 MSP",
  "시스템 통합업체",
  "네트워크 설치 협력사",
  "데이터센터 지원 협력사",
  "광 연결 전문 업체",
  "IT 장비 공급사",
  "자격을 갖춘 IT 폐기 전문 업체",
];
export const productCategories = [
  "Enterprise routers",
  "Network switches",
  "Server accessories",
  "Network cables",
  "Fiber optic patch cords",
  "Optical transceivers / SFP / SFP+",
  "Patch panels",
  "Rack accessories",
  "Enterprise IT peripherals",
  "Fiber connectivity assistance",
];
export const productCategoriesKo = [
  "기업용 라우터",
  "네트워크 스위치",
  "서버 부속품",
  "네트워크 케이블",
  "광 패치 코드",
  "광 트랜시버 / SFP / SFP+",
  "패치 패널",
  "랙 부속품",
  "기업용 IT 주변기기",
  "광 연결 지원",
];
export function validatePlatformEnquiry(
  raw: Record<string, unknown>,
  now = new Date(),
) {
  const errors: string[] = [];
  const type = raw.enquiryType as EnquiryType;
  if (!Object.keys(enquiryTitles).includes(type))
    return { data: undefined, errors: ["enquiryType"] };
  const fields: Record<string, string> = {};
  const fieldSource = raw.enquiryFields;
  if (
    !fieldSource ||
    typeof fieldSource !== "object" ||
    Array.isArray(fieldSource)
  )
    return { data: undefined, errors: ["enquiryFields"] };
  const source = fieldSource as Record<string, unknown>;
  const allowed =
    type === "partner"
      ? [
          "applicantType",
          "websiteUrl",
          "specializations",
          "experience",
          "interests",
        ]
      : type === "equipment"
        ? [
            "productCategory",
            "manufacturer",
            "model",
            "quantity",
            "deliveryLocation",
            "requiredDate",
          ]
        : [
            "assetDetails",
            "disposalRequirements",
            "deliveryLocation",
            "requiredDate",
          ];
  for (const key of Object.keys(source))
    if (!allowed.includes(key)) errors.push(key);
  for (const key of allowed) {
    const def =
      enquiryFieldDefinitions[key as keyof typeof enquiryFieldDefinitions];
    const v = source[key];
    const s = typeof v === "string" ? v.trim().normalize("NFC") : "";
    fields[key] = s;
    if (
      (v !== undefined && typeof v !== "string") ||
      s.length > def.max ||
      /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(s) ||
      (![
        "experience",
        "assetDetails",
        "disposalRequirements",
        "specializations",
        "interests",
      ].includes(key) &&
        /[\r\n]/.test(s))
    )
      errors.push(key);
  }
  const required =
    type === "partner"
      ? ["applicantType", "specializations", "experience", "interests"]
      : type === "equipment"
        ? ["productCategory", "quantity", "deliveryLocation", "requiredDate"]
        : ["assetDetails", "deliveryLocation"];
  for (const k of required) if (!fields[k]) errors.push(k);
  if (type === "partner" && !applicantTypes.includes(fields.applicantType))
    errors.push("applicantType");
  if (
    type === "equipment" &&
    (!productCategories.includes(fields.productCategory) ||
      !/^\d{1,6}$/.test(fields.quantity) ||
      +fields.quantity < 1 ||
      +fields.quantity > 100000)
  )
    errors.push("equipment");
  if (fields.websiteUrl)
    try {
      const u = new URL(fields.websiteUrl);
      if (
        u.protocol !== "https:" ||
        u.username ||
        u.password ||
        u.port ||
        u.hostname === "localhost" ||
        /^127\./.test(u.hostname)
      )
        errors.push("websiteUrl");
    } catch {
      errors.push("websiteUrl");
    }
  if (fields.requiredDate) {
    const d = new Date(fields.requiredDate + "T00:00:00Z");
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(fields.requiredDate) ||
      !Number.isFinite(+d) ||
      d.toISOString().slice(0, 10) !== fields.requiredDate ||
      fields.requiredDate <
        now.toLocaleDateString("en-CA", { timeZone: "Asia/Seoul" })
    )
      errors.push("requiredDate");
  }
  const base = validateRequest(
    {
      ...raw,
      kind: "quotation",
      service: "Other Enterprise IT Services",
      company: raw.company || raw.name,
      timezone: "Asia/Seoul",
      duration: "1",
      engineers: "1",
      level: "recommend",
      preferredEngineer: "",
      requestedRole: "",
      communication: "email",
      whatsappConsent: false,
    },
    now,
  );
  const data: RequestData = {
    ...base.data,
    enquiryType: type,
    enquiryFields: fields,
  };
  return { data, errors: [...new Set([...errors, ...base.errors])] };
}
