"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { InternationalPhone } from "./international-phone";
import {
  applicantTypes,
  applicantTypesKo,
  productCategories,
  productCategoriesKo,
  enquiryFieldDefinitions as definitions,
  enquiryTitles,
  validatePlatformEnquiry,
  type EnquiryType,
} from "@/lib/platform-enquiries";
import type { Locale } from "@/types/site";
type Key = keyof typeof definitions;
export function PlatformEnquiryForm({
  locale,
  type,
}: {
  locale: Locale;
  type: EnquiryType;
}) {
  const ko = locale === "ko";
  const t = useCallback((a: string, b: string) => (ko ? b : a), [ko]);
  const [data, setData] = useState<Record<string, string>>({
      country: "South Korea",
      city: "Seoul",
    }),
    [fields, setFields] = useState<Record<string, string>>(
      type === "partner"
        ? { applicantType: applicantTypes[0] }
        : type === "equipment"
          ? { productCategory: productCategories[0], quantity: "1" }
          : {},
    );
  const [consent, setConsent] = useState(false),
    [review, setReview] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [ready, setReady] = useState<boolean | null>(null),
    [result, setResult] = useState<{
      reference: string;
      partial: boolean;
    } | null>(null);
  const token = useRef(""),
    id = useRef(""),
    snapshot = useRef(""),
    stamp = useRef(""),
    locked = useRef(false),
    heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    id.current = crypto.randomUUID();
    const abort = new AbortController();
    fetch("/api/contact/", { signal: abort.signal })
      .then(async (r) => {
        if (!r.ok) throw Error(r.status === 429 ? "rate" : "connection");
        return r.json();
      })
      .then((v) => {
        token.current = v.token || "";
        setReady(v.enabled === true);
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setReady(false);
          setError(
            e.message === "rate"
              ? t(
                  "Too many requests. Please wait and reload.",
                  "요청이 많습니다. 잠시 후 다시 시도하세요.",
                )
              : t(
                  "Delivery status could not be checked. Reload or contact info@onsiteitdesk.com.",
                  "전송 상태를 확인할 수 없습니다. 새로고침하거나 info@onsiteitdesk.com으로 문의하세요.",
                ),
          );
        }
      });
    return () => abort.abort();
  }, [t]);
  const commonLabels: Record<string, string[]> = {
    name: ["Contact name", "담당자 성명"],
    company: ["Company / professional name", "회사 / 전문가명"],
    email: ["Business email", "업무 이메일"],
    country: ["Country", "국가"],
    city: ["Service region", "지원 지역"],
    message: ["Additional requirements / information", "추가 요구 사항 / 정보"],
  };
  const keys: Key[] =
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
  const required = new Set(
    type === "partner"
      ? ["applicantType", "specializations", "experience", "interests"]
      : type === "equipment"
        ? ["productCategory", "quantity", "deliveryLocation", "requiredDate"]
        : ["assetDetails", "deliveryLocation"],
  );
  const payload = () => ({
    ...data,
    locale,
    kind: "quotation",
    enquiryType: type,
    enquiryFields: fields,
    consent,
    website: data.website || "",
  });
  function validate() {
    const v = validatePlatformEnquiry(payload());
    if (v.errors.length) {
      setError(
        t("Please check: ", "다음 항목을 확인하세요: ") +
          v.errors
            .map(
              (k) =>
                commonLabels[k]?.[ko ? 1 : 0] ||
                definitions[k as Key]?.label[ko ? 1 : 0] ||
                k,
            )
            .join(", "),
      );
      return false;
    }
    setError("");
    return true;
  }
  function showReview() {
    if (validate()) {
      setReview(true);
      requestAnimationFrame(() => heading.current?.focus());
    }
  }
  async function submit() {
    if (locked.current || !validate()) return;
    locked.current = true;
    setBusy(true);
    setError("");
    try {
      const p = payload(),
        serialized = JSON.stringify(p);
      if (snapshot.current && snapshot.current !== serialized) {
        id.current = crypto.randomUUID();
        stamp.current = "";
      }
      snapshot.current = serialized;
      if (!stamp.current) stamp.current = new Date().toISOString();
      let issued = Number(token.current.split(".")[0]);
      if (!issued || Date.now() - issued > 25 * 60 * 1000) {
        const r = await fetch("/api/contact/");
        if (!r.ok) throw Error(r.status === 429 ? "rate" : "connection");
        const fresh = await r.json();
        if (!fresh.enabled || !fresh.token) throw Error("disabled");
        token.current = fresh.token;
        issued = Number(token.current.split(".")[0]);
      }
      if (Date.now() - issued < 2100)
        await new Promise((r) => setTimeout(r, 2100 - (Date.now() - issued)));
      const r = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...p,
          token: token.current,
          requestId: id.current,
          submittedAt: stamp.current,
        }),
      });
      let response;
      try {
        response = await r.json();
      } catch {
        throw Error(r.status === 429 ? "rate" : "connection");
      }
      if (!r.ok || response.accepted !== true)
        throw Error(r.status === 429 ? "rate" : response.code || "delivery");
      setResult({
        reference: response.reference,
        partial: response.partial === true,
      });
      requestAnimationFrame(() => heading.current?.focus());
    } catch (e) {
      setError(
        e instanceof Error && e.message === "rate"
          ? t(
              "Too many requests. Wait several minutes before retrying.",
              "요청이 많습니다. 잠시 후 다시 시도하세요.",
            )
          : t(
              "Your enquiry was not confirmed as sent. Your information is retained; retry or email info@onsiteitdesk.com.",
              "전송이 확인되지 않았습니다. 입력 정보는 유지됩니다. 다시 시도하거나 info@onsiteitdesk.com으로 문의하세요.",
            ),
      );
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }
  const notice =
    type === "partner"
      ? t(
          "Applications are reviewed manually. No guaranteed assignments, earnings or automatic acceptance.",
          "신청서는 수동 검토됩니다. 업무 배정, 수입 또는 자동 승인을 보장하지 않습니다.",
        )
      : type === "equipment"
        ? t(
            "A sourcing enquiry, not an order. Product availability, suitability, warranty, price and delivery require a confirmed quotation.",
            "주문이 아닌 공급 문의입니다. 재고, 적합성, 보증, 가격 및 배송 조건은 확인된 견적으로 협의합니다.",
          )
        : t(
            "Inventory, removal and handover are scoped individually. Disposal providers, data destruction requirements and any certification are confirmed during quotation; no certification is implied.",
            "목록 작성, 철거 및 인수인계 범위는 개별 협의합니다. 폐기 업체, 데이터 파기 요건 및 인증 여부는 견적 시 확인하며 인증을 의미하지 않습니다.",
          );
  return (
    <section className="ep-enquiry" id="enquiry">
      <h2 ref={heading} tabIndex={-1}>
        {result
          ? t("Your enquiry has been received.", "문의가 접수되었습니다.")
          : review
            ? t("Review your enquiry", "문의 내용 확인")
            : enquiryTitles[type][locale]}
      </h2>
      <p>{notice}</p>
      {result ? (
        <div className="ep-success" role="status">
          <strong>{result.reference}</strong>
          <p>
            {t(
              "Thank you. Our team will review the details and contact you. This is not a confirmation of service or acceptance.",
              "감사합니다. 담당자가 내용을 검토한 후 연락드립니다. 서비스 또는 신청 승인을 의미하지 않습니다.",
            )}
          </p>
          {result.partial && (
            <p>
              {t(
                "The business notification was accepted by our email provider, but your acknowledgement could not be sent. Keep this reference.",
                "사업자 알림은 이메일 제공업체가 접수했지만 고객 안내 메일은 전송되지 않았습니다. 참조 번호를 보관하세요.",
              )}
            </p>
          )}
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (review) void submit();
            else showReview();
          }}
        >
          {!review ? (
            <div className="ep-form-grid">
              {["name", "company", "email", "country", "city"].map((k) => (
                <label key={k}>
                  {commonLabels[k][ko ? 1 : 0]} *
                  <input
                    name={k}
                    required
                    value={data[k] || ""}
                    maxLength={
                      k === "email" ? 254 : k === "company" ? 160 : 120
                    }
                    type={k === "email" ? "email" : "text"}
                    autoComplete={
                      k === "email"
                        ? "email"
                        : k === "name"
                          ? "name"
                          : k === "company"
                            ? "organization"
                            : undefined
                    }
                    onChange={(e) =>
                      setData((d) => ({ ...d, [k]: e.target.value }))
                    }
                  />
                </label>
              ))}
              <div>
                <span>{t("International telephone *", "국제 전화번호 *")}</span>
                <InternationalPhone
                  name="phone"
                  value={data.phone || ""}
                  onChange={(v) => setData((d) => ({ ...d, phone: v }))}
                  locale={locale}
                  required
                />
              </div>
              {keys.map((k) => (
                <label
                  className={
                    [
                      "experience",
                      "specializations",
                      "interests",
                      "assetDetails",
                      "disposalRequirements",
                    ].includes(k)
                      ? "ep-field-wide"
                      : ""
                  }
                  key={k}
                >
                  {definitions[k].label[ko ? 1 : 0]}{" "}
                  {required.has(k) ? "*" : t("(optional)", "(선택)")}
                  {k === "applicantType" || k === "productCategory" ? (
                    <select
                      name={k}
                      value={fields[k] || ""}
                      onChange={(e) =>
                        setFields((f) => ({ ...f, [k]: e.target.value }))
                      }
                    >
                      {(k === "applicantType"
                        ? applicantTypes
                        : productCategories
                      ).map((v, i) => (
                        <option key={v} value={v}>
                          {ko
                            ? (k === "applicantType"
                                ? applicantTypesKo
                                : productCategoriesKo)[i]
                            : v}
                        </option>
                      ))}
                    </select>
                  ) : [
                      "experience",
                      "specializations",
                      "interests",
                      "assetDetails",
                      "disposalRequirements",
                    ].includes(k) ? (
                    <textarea
                      name={k}
                      required={required.has(k)}
                      rows={3}
                      maxLength={definitions[k].max}
                      value={fields[k] || ""}
                      onChange={(e) =>
                        setFields((f) => ({ ...f, [k]: e.target.value }))
                      }
                    />
                  ) : (
                    <input
                      name={k}
                      required={required.has(k)}
                      type={
                        k === "quantity"
                          ? "number"
                          : k === "requiredDate"
                            ? "date"
                            : k === "websiteUrl"
                              ? "url"
                              : "text"
                      }
                      min={k === "quantity" ? 1 : undefined}
                      max={k === "quantity" ? 100000 : undefined}
                      maxLength={definitions[k].max}
                      value={fields[k] || ""}
                      onChange={(e) =>
                        setFields((f) => ({ ...f, [k]: e.target.value }))
                      }
                    />
                  )}
                </label>
              ))}
              <label className="ep-field-wide">
                {commonLabels.message[ko ? 1 : 0]} *
                <textarea
                  name="message"
                  required
                  rows={4}
                  maxLength={4000}
                  value={data.message || ""}
                  onChange={(e) =>
                    setData((d) => ({ ...d, message: e.target.value }))
                  }
                />
              </label>
            </div>
          ) : (
            <dl className="ep-review">
              {[
                ...Object.entries(data).filter(([k]) => k !== "website"),
                ...Object.entries(fields),
              ]
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k}>
                    <dt>
                      {commonLabels[k]?.[ko ? 1 : 0] ||
                        definitions[k as Key]?.label[ko ? 1 : 0] ||
                        k}
                    </dt>
                    <dd>
                      {k === "applicantType" && ko
                        ? applicantTypesKo[applicantTypes.indexOf(v)]
                        : k === "productCategory" && ko
                          ? productCategoriesKo[productCategories.indexOf(v)]
                          : v}
                    </dd>
                  </div>
                ))}
            </dl>
          )}
          <div className="ep-honeypot" aria-hidden="true">
            <label>
              Website
              <input
                name="website"
                autoComplete="off"
                tabIndex={-1}
                value={data.website || ""}
                onChange={(e) =>
                  setData((d) => ({ ...d, website: e.target.value }))
                }
              />
            </label>
          </div>
          <label className="ep-consent">
            <input
              type="checkbox"
              name="consent"
              checked={consent}
              required
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>
              {t(
                "I consent to processing this business enquiry and receiving a response. Do not include identity documents, bank details or credentials.",
                "업무 문의 처리 및 답변을 위한 개인정보 이용에 동의합니다. 신분증, 은행 정보 또는 인증 정보를 포함하지 마세요.",
              )}{" "}
              <a href={`${ko ? "/ko" : ""}/privacy/`}>
                {t("Privacy policy", "개인정보 안내")}
              </a>
            </span>
          </label>
          {error && (
            <p role="alert" className="ep-error">
              {error}
            </p>
          )}
          {ready === false && !error && (
            <p className="ep-notice">
              {t(
                "Email sending is disabled in this local preview. Review the workflow here; contact info@onsiteitdesk.com for a real enquiry.",
                "로컬 미리보기에서는 이메일 전송이 비활성화되어 있습니다. 실제 문의는 info@onsiteitdesk.com으로 연락하세요.",
              )}
            </p>
          )}
          <div className="ep-actions">
            {review && (
              <button
                type="button"
                className="ep-button ep-button-light"
                disabled={busy}
                onClick={() => setReview(false)}
              >
                {t("Edit enquiry", "문의 수정")}
              </button>
            )}
            <button
              className="ep-button"
              disabled={busy || (review && ready !== true)}
              type="submit"
            >
              {busy
                ? t("Sending…", "전송 중…")
                : review
                  ? t("Submit for manual review", "담당자 검토 요청")
                  : t("Review enquiry", "문의 내용 확인")}{" "}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
