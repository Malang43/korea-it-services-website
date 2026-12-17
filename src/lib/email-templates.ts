import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import type { RequestData } from "./request-validation";
import { publishedEngineers } from "./engineers";
import { requestPricing, pricing, engineerLevels } from "./pricing";
import { enquiryTitles, enquiryFieldDefinitions } from "./platform-enquiries";
import { roleTemplates } from "./platform-catalog";
import {approvedAssets} from '@/content/approved-assets';
const SITE = "https://onsiteitdesk.com";
const EMAIL = "info@onsiteitdesk.com";
const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
const lines = (value: string) => escape(value).replace(/\r?\n/g, "<br>");
type Row = readonly [string, string | undefined];

/** Lossless 128-bit encoding, never a truncated UUID or a separate tracking ID. */
export function displayReference(reference: string) {
  const match =
    /^OIT-(BKG|QTE|PRT|EQP|DEC)-([\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12})$/i.exec(
      reference,
    );
  if (!match) return reference;
  const alphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  let value = BigInt("0x" + match[2].replaceAll("-", "")),
    encoded = "";
  for (let i = 0; i < 26; i++) {
    encoded = alphabet[Number(value & BigInt(31))] + encoded;
    value >>= BigInt(5);
  }
  return `${match[1].toUpperCase()}-${encoded}`;
}
function dateLabel(value: string, locale: string) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(+date)
    ? new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "short",
        timeZone: "UTC",
      }).format(date)
    : value;
}
function timeLabel(value: string, locale: string) {
  if (!value) return "";
  const date = new Date(`2000-01-01T${value}:00Z`);
  return Number.isFinite(+date)
    ? new Intl.DateTimeFormat(locale, {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "UTC",
      }).format(date)
    : value;
}
export function emailTemplates(
  data: RequestData,
  reference: string,
  submittedAt = "",
) {
  if (data.enquiryType) {
    const ko = data.locale === "ko",
      t = (en: string, kr: string) => (ko ? kr : en);
    const title = enquiryTitles[data.enquiryType][data.locale];
    const manual = t(
      "Your enquiry will be reviewed manually. No partnership, order, service scope, disposal arrangement or schedule is confirmed by this acknowledgement.",
      "담당자가 문의를 수동으로 검토합니다. 이 안내만으로 파트너 승인, 주문, 서비스 범위, 폐기 절차 또는 일정이 확정되지 않습니다.",
    );
    const rows: Row[] = [
      [t("Reference", "참조 번호"), reference],
      [t("Name", "성명"), data.name],
      [t("Company / professional name", "회사 / 전문가명"), data.company],
      [t("Business email", "업무 이메일"), data.email],
      [t("Telephone", "전화번호"), data.phone],
      [t("Country", "국가"), data.country],
      [t("Service region", "지원 지역"), data.city],
      ...Object.entries(data.enquiryFields || {}).map(
        ([k, v]) =>
          [
            enquiryFieldDefinitions[k as keyof typeof enquiryFieldDefinitions]
              ?.label[ko ? 1 : 0] || k,
            v,
          ] as Row,
      ),
      [t("Additional information", "추가 정보"), data.message],
      [t("Privacy consent", "개인정보 동의"), t("Provided", "동의함")],
    ];
    const text = rows
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    const html = `<!doctype html><html lang="${data.locale}"><body style="background:#f4f7fc;font:16px Arial,sans-serif;color:#14283f"><main style="max-width:640px;margin:24px auto;background:white;padding:28px"><p>ONSITE IT DESK</p><h1>${escape(title)}</h1><p>${escape(manual)}</p><table style="border-collapse:collapse;width:100%">${rows
      .filter(([, v]) => v)
      .map(
        ([k, v]) =>
          `<tr><th style="text-align:left;padding:10px;border-bottom:1px solid #ddd">${escape(k)}</th><td style="padding:10px;border-bottom:1px solid #ddd">${lines(v || "")}</td></tr>`,
      )
      .join(
        "",
      )}</table><p><a href="mailto:${EMAIL}">${EMAIL}</a></p><p>Onsite IT Desk · Registered business: Onsite IT Support<br>온사이트 아이티 서포트 · 477-76-00656<br>Seoul, Republic of Korea</p></main></body></html>`;
    return {
      owner: {
        subject: `${t("New enquiry", "새 문의")} · ${title} | ${reference}`,
        html,
        text: `${title}\n${manual}\n${text}`,
      },
      customer: {
        subject: `${title} · ${t("Received", "접수 완료")} | ${reference}`,
        html,
        text: `${title}\n${manual}\n${text}`,
      },
    };
  }
  const ko = data.locale === "ko",
    booking = data.kind === "booking";
  const t = (en: string, kr: string) => (ko ? kr : en);
  // Prices are recomputed from the trusted server configuration, never client totals.
  const costs = requestPricing(data, data.locale);
  const priceRows: readonly Row[] = [
    [
      t("Preferred expertise", "희망 전문 분야"),
      data.requestedRole
        ? `${roleTemplates.find((r) => r.id === data.requestedRole)?.title[data.locale] || ""} · ${data.level}`
        : "",
    ],
    [
      t("Selected engineer", "선택한 엔지니어"),
      data.preferredEngineer ? `${publishedEngineers.find(e=>e.id===data.preferredEngineer)?.displayName || data.preferredEngineer} · ${data.level}` : "",
    ],
    [
      t(
        "Approved hourly rates (USD per engineer)",
        "승인된 시간당 요금 (USD · 1명 기준)",
      ),
      engineerLevels
        .map(
          (level) =>
            `${level}: $${pricing.engineerHourly[level]}${ko ? "/시간" : "/hour"}`,
        )
        .join(" · "),
    ],
    [t("Selected engineer rate", "선택한 엔지니어 요금"), costs.rateLabel],
    [t("Hourly labour estimate", "시간제 인건비 예상 금액"), costs.labourLabel],
    [t("Applicable travel", "해당 출장비"), costs.travelLabel],
    [t("Final confirmation", "최종 확인"), costs.confirmationLabel],
  ];
  const language = ko ? "ko-KR" : "en-GB";
  const zone = data.timezone || "Asia/Seoul";
  const zoneLabel =
    zone === "Asia/Seoul"
      ? t(
          "Korea Standard Time (KST · UTC+09:00)",
          "한국 표준시 (KST · UTC+09:00)",
        )
      : zone;
  let timestamp = "";
  if (submittedAt && Number.isFinite(Date.parse(submittedAt))) {
    timestamp = new Intl.DateTimeFormat(language, {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: zone,
      timeZoneName: "short",
    }).format(new Date(submittedAt));
  }
  const shortReference = displayReference(reference);
  const title = booking
    ? t("Booking Request Received", "엔지니어 예약 요청 접수")
    : t("Quotation Request Received", "견적 요청 접수");
  const ownerTitle = booking
    ? t("New Engineer Booking Request", "새 엔지니어 예약 요청")
    : t("New Quotation Request", "새 견적 요청");
  const status = t(
    "Awaiting availability & service confirmation",
    "엔지니어 가용성 및 서비스 확인 대기",
  );
  const pending = t("Pending Manual Confirmation", "담당자 확인 대기");
  const duration = data.duration
    ? `${data.duration} ${t(Number(data.duration) === 1 ? "hour" : "hours", "시간")}`
    : "";
  const location = [data.city, data.country].filter(Boolean).join(", ");
  const date = dateLabel(data.date, language),
    time = timeLabel(data.time, language);
  const koreanServices: Record<string, string> = {
    "Network Smart Hands": "네트워크 스마트 핸즈",
    "Rack & Stack": "랙 설치",
    "Desktop Support": "데스크톱 지원",
    "Data Center Support": "데이터센터 지원",
    "Network Installation": "네트워크 설치",
    "Hardware Replacement": "하드웨어 교체",
    "Server Support": "서버 지원",
    "Structured Cabling": "구조화 배선",
    "Endpoint Management": "엔드포인트 관리",
    "Other Enterprise IT Services": "기타 기업 IT 서비스",
    "AV & Workplace Technology": "AV 및 업무 공간 기술",
    "IT Asset Decommissioning & Secure Disposal": "IT 자산 철거 및 안전한 폐기 협의",
    "IT Equipment Supply & Fiber Optics": "IT 장비 공급 및 광 연결 문의",
  };
  const service = ko
    ? koreanServices[data.service] || data.service
    : data.service;
  const level =
    (
      {
        recommend: t("Please recommend", "추천 요청"),
        standard: t("Standard", "일반"),
        senior: t("Senior", "고급"),
      } as Record<string, string>
    )[data.level] || data.level;
  const communication =
    (
      {
        email: t("Email", "이메일"),
        phone: t("Phone", "전화"),
        whatsapp: "WhatsApp",
      } as Record<string, string>
    )[data.communication] || data.communication;
  const engineer = data.preferredEngineer
    ? publishedEngineers.find((e) => e.id === data.preferredEngineer)
        ?.displayName || data.preferredEngineer
    : t("Request a suitable engineer", "적합한 엔지니어 추천 요청");
  const whatsappNumber = (data.whatsapp || "").replace(/[ ()-]/g, "");
  const whatsapp =
    data.whatsappConsent &&
    parsePhoneNumberFromString(whatsappNumber, { extract: false })?.isValid()
      ? `https://wa.me/${whatsappNumber.slice(1)}?text=${encodeURIComponent(`Onsite IT Desk | ${reference}`)}`
      : "";
  const reply = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(`Re: ${reference}`)}`;
  const contact = `mailto:${EMAIL}?subject=${encodeURIComponent(`Re: ${reference}`)}`;
  const cleanRows = (rows: readonly Row[]) => rows.filter(([, v]) => v?.trim());
  const section = (heading: string, rows: readonly Row[]) => {
    const visible = cleanRows(rows);
    if (!visible.length) return "";
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;margin:0 0 26px"><tr><td colspan="2" style="padding:0 0 10px;border-bottom:2px solid #dce8f3;font-size:14px;font-weight:bold;line-height:22px;color:#1158ad">${escape(heading)}</td></tr>${visible.map(([label, value]) => `<tr><td width="36%" valign="top" style="padding:10px 12px 10px 0;border-bottom:1px solid #edf1f6;font-size:13px;line-height:21px;color:#56667a">${escape(label)}</td><td width="64%" valign="top" style="padding:10px 0;border-bottom:1px solid #edf1f6;font-size:14px;line-height:22px;color:#14253d;overflow-wrap:anywhere;word-break:break-word">${lines(value!)}</td></tr>`).join("")}</table>`;
  };
  const paragraph = (text: string) =>
    `<p style="margin:0 0 18px;font-size:15px;line-height:25px;color:#34465e">${lines(text)}</p>`;
  const button = (label: string, href: string, primary = true) =>
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;margin:0 0 12px"><tr><td bgcolor="${primary ? "#155ed2" : "#edf4fc"}" style="border:1px solid ${primary ? "#155ed2" : "#cddff2"};border-radius:6px;text-align:center;mso-padding-alt:14px 22px"><a href="${escape(href)}" style="display:inline-block;padding:14px 22px;font-family:Arial,'Malgun Gothic',sans-serif;font-size:14px;line-height:20px;font-weight:bold;text-decoration:none;color:${primary ? "#ffffff" : "#124d91"}">${escape(label)}</a></td></tr></table>`;
  const referencePanel = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eff6ff" style="width:100%;border:1px solid #cddff4;border-left:4px solid #06b6d4;margin:0 0 28px"><tr><td style="padding:20px"><p style="margin:0 0 8px;font-size:11px;line-height:17px;letter-spacing:1px;text-transform:uppercase;color:#426184">${t("Your request reference", "요청 참조 번호")}</p><p style="margin:0 0 12px;font-family:Consolas,'Courier New',monospace;font-size:18px;line-height:28px;font-weight:bold;word-break:break-all;color:#0b1426">${escape(shortReference)}</p><span style="font-size:12px;line-height:20px;font-weight:bold;color:#7b4e00;background:#fff1cb;padding:5px 9px">${status}</span></td></tr></table>`;
  const terms = t(
    "This is a request acknowledgement, not a confirmed booking or binding quotation. Engineer availability, service scope, scheduling, travel expenses and final pricing require manual confirmation.",
    "이 이메일은 요청 접수 안내이며 예약 확정 또는 구속력 있는 견적이 아닙니다. 엔지니어 가용성, 작업 범위, 일정, 출장비 및 최종 가격은 담당자의 확인이 필요합니다.",
  );
  function shell(heading: string, content: string, owner: boolean) {
    const footer = t(
      "Professional onsite IT support in South Korea",
      "대한민국 현장 IT 전문 지원",
    );
    return `<!doctype html><html lang="${data.locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="format-detection" content="telephone=no"><title>${escape(heading)} | Onsite IT Desk</title></head><body style="margin:0;padding:0;background-color:#eef2f7;font-family:Arial,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;-webkit-text-size-adjust:100%"><div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all">${escape(heading)} — ${escape(shortReference)} — ${escape(status)}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef2f7"><tr><td align="center" style="padding:24px 8px"><!--[if mso]><table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]--><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:640px;border-collapse:collapse"><tr><td bgcolor="#0b1426" style="padding:30px 24px 28px;border-bottom:4px solid #06b6d4"><a href="${SITE}" style="text-decoration:none"><img src="${SITE}${approvedAssets.logo}" width="64" height="64" alt="Onsite IT Desk" border="0" style="display:block;width:64px;height:64px;max-width:100%;color:#ffffff;font-size:20px;font-weight:bold"></a><p style="margin:27px 0 9px;font-size:11px;line-height:18px;letter-spacing:2px;text-transform:uppercase;color:#67d6e7">${owner ? t("REQUEST DESK · INTERNAL NOTIFICATION", "요청 데스크 · 내부 알림") : t("ONSITE ENGINEERING · SOUTH KOREA", "현장 엔지니어링 · 대한민국")}</p><h1 style="margin:0;font-size:27px;line-height:36px;letter-spacing:-0.4px;font-weight:bold;color:#ffffff">${escape(heading)}</h1></td></tr><tr><td style="padding:28px 24px 10px">${content}</td></tr><tr><td bgcolor="#f6f8fc" style="padding:24px;border-top:1px solid #e1e8f1"><p style="margin:0 0 6px;font-size:15px;font-weight:bold;color:#0b1426">Onsite IT Desk</p><p style="margin:0 0 12px;font-size:12px;line-height:20px;color:#52657e">${footer}</p><p style="margin:0;font-size:13px;line-height:22px"><a href="mailto:${EMAIL}" style="color:#155ed2;text-decoration:underline">${EMAIL}</a><br><a href="${SITE}" style="color:#155ed2;text-decoration:underline">onsiteitdesk.com</a></p><p style="margin:18px 0 0;font-size:10px;line-height:17px;word-break:break-all;color:#65758b">${t("Full tracking reference", "전체 추적 참조 번호")}: ${escape(reference)}</p></td></tr></table><!--[if mso]></td></tr></table><![endif]--></td></tr></table></body></html>`;
  }
  const ownerSections: readonly [string, readonly Row[]][] = [
    [
      t("Request details", "요청 정보"),
      [
        [t("Request reference", "요청 참조 번호"), shortReference],
        [t("Submission status", "접수 상태"), pending],
        [t("Submitted", "접수 일시"), timestamp],
      ],
    ],
    [
      t("Customer information", "고객 정보"),
      [[t("Full name", "성명"), data.name]],
    ],
    [
      t("Company information", "회사 정보"),
      [[t("Company name", "회사명"), data.company]],
    ],
    [
      t("Contact information", "연락처 정보"),
      [
        [t("Business email", "업무 이메일"), data.email],
        [t("Telephone", "전화번호"), data.phone],
        [t("WhatsApp number", "WhatsApp 번호"), data.whatsapp],
        [t("Preferred contact method", "희망 연락 방법"), communication],
      ],
    ],
    [
      t("Service requirements", "서비스 요구 사항"),
      [[t("Required service", "요청 서비스"), service]],
    ],
    [
      t("Location and site", "위치 및 현장 정보"),
      [
        [t("City / region", "도시 / 지역"), data.city],
        [t("Country", "국가"), data.country],
        [t("Site address / location", "현장 주소 / 위치"), data.address],
        [t("Site access requirements", "현장 출입 요건"), data.access],
      ],
    ],
    [
      t("Requested schedule", "희망 일정"),
      [
        [t("Preferred date", "희망 날짜"), date],
        [t("Preferred start time", "희망 시작 시간"), time],
        [t("Time zone", "시간대"), zoneLabel],
        [t("Duration", "작업 시간"), duration],
      ],
    ],
    [
      t("Engineer requirements", "엔지니어 요구 사항"),
      [
        [t("Number of engineers", "엔지니어 수"), data.engineers],
        [t("Technical level", "기술 수준"), level],
        [t("Preferred Engineer", "희망 엔지니어"), engineer],
      ],
    ],
    [
      t("Work description", "작업 설명"),
      [[t("Requested work", "요청 작업"), data.message]],
    ],
    [
      t("Technical requirements", "기술 요구 사항"),
      [[t("Requirements", "요구 사항"), data.technical]],
    ],
    [t("Pricing information", "가격 정보"), priceRows],
    [
      t("Additional instructions", "추가 안내"),
      [[t("Instructions / notes", "안내 / 참고 사항"), data.notes]],
    ],
  ];
  const consentRows: readonly Row[] = [
    [
      t("Request processing consent", "요청 처리 동의"),
      data.consent
        ? t("Provided", "동의함")
        : t("Not provided", "동의하지 않음"),
    ],
    [
      t("WhatsApp Contact Consent", "WhatsApp 연락 동의"),
      data.whatsappConsent
        ? t("Provided", "동의함")
        : t(
            "Not provided — do not contact via WhatsApp",
            "동의하지 않음 — WhatsApp으로 연락하지 마세요",
          ),
    ],
  ];
  const ownerHtml = shell(
    ownerTitle,
    paragraph(
      t(
        "A new request is ready for review. Confirm the scope and engineer availability with the customer before scheduling any work.",
        "새 요청이 접수되었습니다. 작업을 예약하기 전에 고객과 범위 및 엔지니어 가용성을 확인해 주세요.",
      ),
    ) +
      referencePanel +
      ownerSections.map(([h, r]) => section(h, r)).join("") +
      button(t("Reply to Customer", "고객에게 회신"), reply) +
      (whatsapp
        ? button(t("Contact on WhatsApp", "WhatsApp으로 연락"), whatsapp, false)
        : "") +
      section(t("Internal consent record", "내부 동의 기록"), consentRows),
    true,
  );
  const summaryRows: readonly Row[] = [
    [t("Service", "서비스"), service],
    [t("Requested location", "요청 위치"), location],
    [t("Site location", "현장 위치"), data.address],
    [t("Preferred date", "희망 날짜"), date],
    [t("Preferred start time", "희망 시작 시간"), time],
    [t("Time zone", "시간대"), date || time ? zoneLabel : ""],
    [t("Duration", "작업 시간"), duration],
    [t("Engineers requested", "요청 엔지니어 수"), data.engineers],
    [t("Engineer preference", "희망 엔지니어"), engineer],
    ...priceRows,
  ];
  const nextSteps = [
    [
      t("We review your request", "요청 검토"),
      t(
        "Our team reviews your service requirements and site details.",
        "담당자가 서비스 요구 사항과 현장 정보를 검토합니다.",
      ),
    ],
    [
      t("We contact you", "고객 연락"),
      t(
        "We discuss scope, engineer availability, scheduling and any travel requirements with you.",
        "작업 범위, 엔지니어 가용성, 일정 및 출장 요건을 고객과 확인합니다.",
      ),
    ],
    [
      t("You receive confirmation", "확인 안내"),
      t(
        "Final pricing and arrangements are agreed with you before work is scheduled.",
        "작업 일정 확정 전에 최종 가격과 준비 사항을 고객과 협의합니다.",
      ),
    ],
  ];
  const nextHtml = `<h2 style="margin:0 0 16px;font-size:18px;line-height:26px;color:#0b1426">${t("What happens next", "다음 단계")}</h2><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-bottom:24px">${nextSteps.map(([heading, body], i) => `<tr><td width="38" valign="top" style="padding:3px 10px 18px 0;font-size:18px;line-height:26px;font-weight:bold;color:#155ed2">0${i + 1}</td><td valign="top" style="padding:0 0 18px"><p style="margin:0 0 4px;font-size:14px;line-height:23px;font-weight:bold;color:#14253d">${heading}</p><p style="margin:0;font-size:13px;line-height:22px;color:#52657e">${body}</p></td></tr>`).join("")}</table>`;
  const greeting = ko ? `${data.name} 님, 안녕하세요.` : `Dear ${data.name},`;
  const acknowledgement = t(
    "Thank you for contacting Onsite IT Desk. We have received your request and will contact you to confirm the requirements and engineer availability.",
    "Onsite IT Desk에 문의해 주셔서 감사합니다. 요청을 접수했으며 담당자가 요구 사항과 엔지니어 가용성을 확인하기 위해 연락드립니다.",
  );
  const customerHtml = shell(
    title,
    paragraph(greeting) +
      paragraph(acknowledgement) +
      referencePanel +
      section(t("Your request at a glance", "요청 요약"), summaryRows) +
      nextHtml +
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f6f8fc" style="margin:0 0 24px;border-left:3px solid #06b6d4"><tr><td style="padding:16px;font-size:13px;line-height:22px;color:#34465e">${terms}</td></tr></table>` +
      button(t("Contact Our Team", "담당 팀에 문의"), contact) +
      button(t("Visit Our Website", "웹사이트 방문"), SITE, false) +
      paragraph(
        t(
          "You can also reply directly to this email. Please include your request reference when contacting us.",
          "이 이메일에 직접 회신하셔도 됩니다. 문의 시 요청 참조 번호를 함께 알려주세요.",
        ),
      ),
    false,
  );
  const textSection = (heading: string, rows: readonly Row[]) => {
    const visible = cleanRows(rows);
    return visible.length
      ? `${heading}\n${visible.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n`
      : "";
  };
  const footer = `Onsite IT Desk\n${EMAIL}\n${SITE}\n${t("Full tracking reference", "전체 추적 참조 번호")}: ${reference}`;
  const ownerText = `${ownerTitle}\n\n${ownerSections.map(([h, r]) => textSection(h, r)).join("")}${t("Reply to Customer", "고객에게 회신")}: ${reply}\n${whatsapp ? `WhatsApp: ${whatsapp}\n` : ""}\n${textSection(t("Internal consent record", "내부 동의 기록"), consentRows)}${footer}`;
  const customerText = `${title}\n\n${greeting}\n\n${acknowledgement}\n\n${t("Request reference", "요청 참조 번호")}: ${shortReference}\n${t("Status", "상태")}: ${status}\n\n${textSection(t("Your request at a glance", "요청 요약"), summaryRows)}${t("What happens next", "다음 단계")}\n${nextSteps.map(([h, b], i) => `${i + 1}. ${h}\n${b}`).join("\n\n")}\n\n${terms}\n\n${t("Contact Our Team", "담당 팀에 문의")}: ${contact}\n${t("Visit Our Website", "웹사이트 방문")}: ${SITE}\n\n${footer}`;
  return {
    owner: {
      subject: `${ownerTitle} | ${reference}`,
      text: ownerText,
      html: ownerHtml,
    },
    customer: {
      subject: `${title} | ${reference}`,
      text: customerText,
      html: customerHtml,
    },
  };
}
