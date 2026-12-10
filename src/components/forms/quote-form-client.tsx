"use client";
import { InternationalPhone } from "./international-phone";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { fieldLimits, services, urgencies, validateEnquiry, type ContactErrors, type ContactField } from "@/lib/contact-validation";
import type { Locale } from "@/types/site";
import { enquiryDeliveryLocked } from "@/lib/review-mode";

const copy = {
  en: {
    form: "Quote request", required: "Fields marked * are required.",
    labels: { name: "Your name", company: "Company", email: "Work email", phone: "Phone or WhatsApp (optional)", service: "What do you need?", urgency: "Urgency", when: "When (date or window)", where: "Site address or data centre", reference: "Ticket / PO reference (optional)", message: "Details" },
    servicePrompt: "Select a service…", services: ["Onsite IT Field Engineering", "Network Infrastructure", "Server & Data Center", "Remote & Smart Hands", "Desktop & EUC", "Microsoft & Endpoint Support", "IT Asset Lifecycle", "Cabling & Migration", "AV & Workplace Technology", "Other"],
    urgencies: ["Emergency (availability pending)", "Next business day (subject to availability)", "Scheduled date or window", "Pricing only"],
    note: "Do not include passwords or sensitive credentials.", privacy: "Privacy notice", submit: "Send request", loading: "Sending…",
    disabled: "Enquiries cannot be submitted while delivery is unavailable. Your entries stay in this page; no enquiry has been sent.",
    ready: "Your details will be sent to the approved enquiry recipient. Read the privacy notice before sending.",
    checking: "Checking enquiry availability…", summary: "Please check the following fields.", requiredError: "This field is required.", invalid: "Enter a valid value.", tooLong: "This value is too long.",
    success: "The delivery service accepted your enquiry. This does not confirm inbox delivery or a booked job. Please wait for a reply before making arrangements.",
    failure: "We could not confirm acceptance of your enquiry. Your entries remain here. You may retry; do not assume the request was received.", rate: "Too many attempts. Please wait 15 minutes before trying again.", expired: "This form session could not be verified. Reload the page and try again. Your request was not accepted.", another: "Start another enquiry",
  },
  ko: {
    form: "견적 요청", required: "* 표시는 필수 항목입니다.",
    labels: { name: "성함", company: "회사명", email: "업무용 이메일", phone: "전화 또는 카카오톡 (선택)", service: "필요한 서비스", urgency: "긴급도", when: "희망 일정 (날짜 또는 기간)", where: "현장 위치 (도시 / 건물명)", reference: "티켓 / 발주 번호 (선택)", message: "상세 내용" },
    servicePrompt: "서비스를 선택해 주십시오", services: ["현장 IT 엔지니어링", "네트워크 인프라", "서버 및 데이터센터", "리모트 및 스마트 핸즈", "데스크톱 및 EUC", "Microsoft 및 엔드포인트", "IT 자산 수명주기", "배선 및 마이그레이션", "AV 및 업무 공간 기술", "기타"],
    urgencies: ["긴급 (출동 가능 여부 확인 필요)", "익영업일", "예약 일정", "요금 문의만"],
    note: "비밀번호나 민감한 인증 정보를 입력하지 마십시오.", privacy: "개인정보처리방침", submit: "요청 보내기", loading: "전송 중…",
    disabled: "전송 서비스를 사용할 수 없어 문의를 제출할 수 없습니다. 입력 내용은 이 화면에 남아 있으며 요청은 전송되지 않았습니다.",
    ready: "입력한 내용은 승인된 문의 수신자에게 전달됩니다. 전송 전에 개인정보처리방침을 확인해 주십시오.",
    checking: "문의 접수 가능 여부를 확인하고 있습니다…", summary: "다음 항목을 확인해 주십시오.", requiredError: "필수 항목입니다.", invalid: "올바른 값을 입력해 주십시오.", tooLong: "입력 가능한 길이를 초과했습니다.",
    success: "전송 서비스에서 문의를 수락했습니다. 수신함 도착이나 작업 예약이 확정된 것은 아닙니다. 회신을 받은 뒤 일정을 확정해 주십시오.",
    failure: "문의 수락 여부를 확인하지 못했습니다. 입력 내용은 이 화면에 남아 있습니다. 다시 시도할 수 있으며, 접수되었다고 간주하지 마십시오.", rate: "시도 횟수를 초과했습니다. 15분 후 다시 시도해 주십시오.", expired: "양식 세션을 확인하지 못했습니다. 페이지를 새로고침한 뒤 다시 시도해 주십시오. 요청은 접수되지 않았습니다.", another: "새 문의 작성",
  },
} as const;
type State = "idle" | "loading" | "success" | "failure";
export function QuoteFormClient({ locale }: { locale: Locale }) {
  const [phone,setPhone]=useState("");
  const t = copy[locale], [availability, setAvailability] = useState<"checking" | "ready" | "disabled">(enquiryDeliveryLocked ? "disabled" : "checking");
  const [token, setToken] = useState(""), [state, setState] = useState<State>("idle"), [errors, setErrors] = useState<ContactErrors>({}), [notice, setNotice] = useState("");
  const status = useRef<HTMLDivElement>(null), formRef = useRef<HTMLFormElement>(null), requestId = useRef<string>("");
  useEffect(() => {
    // Avoid a function invocation on every contact view while delivery is locked.
    if (enquiryDeliveryLocked) return;
    const controller = new AbortController();
    fetch("/api/contact/", { cache: "no-store", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]) }).then(async response => {
      const data = await response.json();
      if (response.ok && data.enabled === true && typeof data.token === "string") { setToken(data.token); setAvailability("ready"); }
      else setAvailability("disabled");
    }).catch(() => { if (!controller.signal.aborted) setAvailability("disabled"); });
    return () => controller.abort();
  }, []);
  function focusStatus() { requestAnimationFrame(() => status.current?.focus()); }
  const errorText = (field: ContactField) => errors[field] === "required" ? t.requiredError : errors[field] === "tooLong" ? t.tooLong : t.invalid;
  const attributes = (name: ContactField) => ({ id: `quote-${name}`, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `quote-${name}-error` : undefined });
  const error = (name: ContactField) => errors[name] && <span className="quote-field-error" id={`quote-${name}-error`}>{errorText(name)}</span>;
  function input(name: keyof typeof fieldLimits, required = false, type = "text", autoComplete?: string) {
    if(name === "phone") return <div className="ref-field"><span>{t.labels.phone}</span><InternationalPhone name="phone" value={phone} onChange={setPhone} locale={locale}/>{error(name)}</div>;
    return <label className="ref-field"><span>{t.labels[name]}{required && <> <span className="ref-required">*</span></>}</span><input {...attributes(name)} name={name} type={type} autoComplete={autoComplete} required={required} maxLength={fieldLimits[name]} />{error(name)}</label>;
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (state === "loading") return;
    if (availability !== "ready") { setNotice(t.disabled); setState("failure"); focusStatus(); return; }
    const raw = Object.fromEntries(new FormData(event.currentTarget));
    const checked = validateEnquiry({ ...raw, locale });
    setErrors(checked.errors);
    if (!checked.data) { setNotice(t.summary); setState("failure"); focusStatus(); return; }
    setState("loading"); setNotice("");
    requestId.current ||= crypto.randomUUID();
    try {
      const response = await fetch("/api/contact/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...checked.data, website: raw.website || "", token, requestId: requestId.current }), signal: AbortSignal.timeout(20000) });
      const data = await response.json();
      if (response.ok && data.accepted === true) { setState("success"); setNotice(t.success); requestId.current = ""; formRef.current?.reset(); setPhone(""); }
      else {
        setState("failure");
        if (response.status === 422 && data.fields) { const allowed: ContactErrors = {}; for (const field of [...Object.keys(fieldLimits), "service", "urgency"] as ContactField[]) if (["required", "invalid", "tooLong"].includes(data.fields[field])) allowed[field] = data.fields[field]; setErrors(allowed); }
        setNotice(data.code === "disabled" ? t.disabled : response.status === 429 ? t.rate : data.code === "spam" ? t.expired : t.failure);
      }
    } catch { setState("failure"); setNotice(t.failure); }
    focusStatus();
  }
  return <form ref={formRef} className="ref-form" noValidate onSubmit={submit} aria-label={t.form} aria-describedby="form-required form-delivery" aria-busy={state === "loading"}>
    <p className="ref-small" id="form-required">{t.required}</p>
    <div className="ref-form-fields"><div className="ref-field-pair">{input("name", true, "text", "name")}{input("company", false, "text", "organization")}</div>
      <div className="ref-field-pair">{input("email", true, "email", "email")}{input("phone", false, "tel", "tel")}</div>
      <label className="ref-field"><span>{t.labels.service} <span className="ref-required">*</span></span><select {...attributes("service")} name="service" required defaultValue=""><option value="" disabled>{t.servicePrompt}</option>{services.map((value, i) => <option key={value} value={value}>{t.services[i]}</option>)}</select>{error("service")}</label>
      <fieldset><legend>{t.labels.urgency}</legend><div className="ref-urgency">{urgencies.map((value, i) => <label key={value}><input name="urgency" type="radio" value={value} />{t.urgencies[i]}</label>)}</div>{error("urgency")}</fieldset>
      <div className="ref-field-pair">{input("when")}{input("where")}</div>{input("reference")}
      <label className="ref-field"><span>{t.labels.message} <span className="ref-required">*</span></span><textarea {...attributes("message")} name="message" required rows={5} maxLength={fieldLimits.message} />{error("message")}</label>
    </div><div className="quote-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <p className="ref-form-note">{t.note} <Link href={locale === "ko" ? "/ko/privacy/" : "/privacy/"}>{t.privacy}</Link></p>
    <button className="btn-primary" type="submit" disabled={availability !== "ready" || state === "loading" || state === "success"}>{state === "loading" ? t.loading : t.submit}</button>
    <p className="ref-form-note" id="form-delivery" aria-live="polite">{availability === "checking" ? t.checking : availability === "ready" ? t.ready : t.disabled}</p>
    {notice && <div className="ref-form-status" role={state === "success" ? "status" : "alert"} tabIndex={-1} ref={status}><p>{notice}</p>{Object.keys(errors).length > 0 && <ul>{(Object.keys(errors) as ContactField[]).map(field => <li key={field}><a href={`#quote-${field}`} onClick={e => { e.preventDefault(); document.getElementById(`quote-${field}`)?.focus(); }}>{t.labels[field]}: {errorText(field)}</a></li>)}</ul>}{state === "success" && <button type="button" className="btn-outline" onClick={() => { setState("idle"); setNotice(""); setErrors({}); document.getElementById("quote-name")?.focus(); }}>{t.another}</button>}</div>}
  </form>;
}
