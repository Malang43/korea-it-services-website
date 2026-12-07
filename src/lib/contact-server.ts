import { publishedEngineers } from "./engineers";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { validateRequest, type RequestData } from "./request-validation";
import { configuredEmail } from "./business-config";
type Env = Record<string, string | undefined>;
const json = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const sign = (text: string, secret: string) =>
  createHmac("sha256", secret).update(text).digest("hex");
export function contactSettings(env: Env) {
  let from: string | undefined, to: string | undefined;
  try {
    from = configuredEmail(
      env.CONTACT_FROM_EMAIL || "bookings@notify.onsiteitdesk.com",
    );
    to = configuredEmail(env.CONTACT_TO_EMAIL || "info@onsiteitdesk.com");
  } catch {
    /* Invalid configuration fails closed. */
  }
  return {
    from,
    to,
    enabled:
      !!from &&
      from.endsWith("@notify.onsiteitdesk.com") &&
      !!to &&
      [
        "CONTACT_DELIVERY_ENABLED",
        "CONTACT_PRIVACY_APPROVED",
        "CONTACT_E2E_APPROVED",
        "CONTACT_RATE_LIMIT_VERIFIED",
      ].every((k) => env[k] === "true") &&
      env.CONTACT_PRODUCTION_BUILD === "true" &&
      (!env.CONTEXT || env.CONTEXT === "production") &&
      !!env.RESEND_API_KEY &&
      (env.CONTACT_TOKEN_SECRET?.length || 0) >= 32 &&
      env.NEXT_PUBLIC_SITE_URL === "https://onsiteitdesk.com",
    secret: env.CONTACT_TOKEN_SECRET || "",
  };
}
const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
export function emailTemplates(
  data: RequestData,
  reference: string,
  submittedAt = "Not supplied",
) {
  const type =
    data.kind === "booking" ? "Engineer Booking Request" : "Quotation Request";
  const summary = Object.entries(data)
    .map(([k, v]) => `${k}: ${v || "(not provided)"}`)
    .join("\n");
  const owner = `${type} | ${reference}\nSubmitted (UTC): ${submittedAt}\nStatus: Pending Manual Confirmation\nPricing upon confirmation\n\n${summary}`;
  const acknowledgement =
    data.locale === "ko"
      ? `${data.name} 님,\nOnsite IT Support에 문의해 주셔서 감사합니다. 요청을 접수했습니다.\n참조 번호: ${reference}\n담당자가 요구 사항을 검토하고 빠른 시일 내에 엔지니어 가용성, 작업 범위, 일정 및 가격을 확인하기 위해 연락드립니다. 이 이메일은 예약 확정을 의미하지 않습니다. 추가 정보는 이 이메일에 회신해 주세요.`
      : `Dear ${data.name},\nThank you for contacting Onsite IT Support. We have received your ${type.toLowerCase()}.\nReference: ${reference}\nOur team will review your requirements and contact you shortly to confirm engineer availability, scope, scheduling, travel expenses and pricing. This acknowledgement does not represent a confirmed booking or binding quotation. Reply to this email with any additional information.`;
  const html = (text: string) =>
    `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#0b1426"><h1 style="border-bottom:3px solid #06b6d4">Onsite IT Support</h1><div style="white-space:pre-wrap;line-height:1.7">${escape(text)}</div></div>`;
  const whatsapp =
    data.whatsapp && data.whatsappConsent
      ? `https://wa.me/${data.whatsapp.slice(1)}?text=${encodeURIComponent(`Onsite IT Support | ${reference}`)}`
      : "";
  const customer =
    acknowledgement +
    "\n\nOnsite IT Support\ninfo@onsiteitdesk.com\nhttps://onsiteitdesk.com";
  return {
    owner: {
      subject: `New ${type} | ${reference}`,
      text: owner + (whatsapp ? `\nWhatsApp: ${whatsapp}` : ""),
      html:
        html(owner) +
        (whatsapp ? `<p><a href="${escape(whatsapp)}">WhatsApp</a></p>` : ""),
    },
    customer: {
      subject: `${data.locale === "ko" ? "요청이 접수되었습니다" : "Your Request Has Been Received"} | ${reference}`,
      text: customer,
      html: html(customer),
    },
  };
}
export function createContactHandlers(
  env: Env,
  transport: typeof fetch = fetch,
  now = Date.now,
) {
  const allowed = (req: Request) =>
    req.headers.get("origin") === env.NEXT_PUBLIC_SITE_URL;
  async function send(body: object, key: string) {
    try {
      const res = await transport("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "Idempotency-Key": key,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(10000),
      });
      const result = await res.json();
      const accepted =
        res.ok && typeof result.id === "string" && result.id.length > 0;
      if (!accepted) {
        // Never log provider messages/bodies: they can contain customer data.
        const knownErrors = [
          "validation_error",
          "missing_api_key",
          "restricted_api_key",
          "invalid_permission",
          "rate_limit_exceeded",
          "daily_quota_exceeded",
          "monthly_quota_exceeded",
          "invalid_idempotent_request",
          "concurrent_idempotent_requests",
        ];
        console.warn("contact.email.failure", {
          status: res.status,
          code: knownErrors.includes(result.name)
            ? result.name
            : "provider-rejected",
          audience: key.endsWith("/owner") ? "owner" : "customer",
        });
      }
      return accepted;
    } catch {
      console.warn("contact.email.failure", {
        code: "network-timeout-or-invalid-response",
        audience: key.endsWith("/owner") ? "owner" : "customer",
      });
      return false;
    }
  }
  return {
    async GET(req: Request) {
      if (req.headers.has("origin") && !allowed(req))
        return json(403, { code: "origin" });
      const settings = contactSettings(env);
      if (!settings.enabled) return json(200, { enabled: false });
      const value = `${now()}.${randomUUID()}`;
      return json(200, {
        enabled: true,
        token: `${value}.${sign(value, settings.secret)}`,
      });
    },
    async POST(req: Request) {
      if (!allowed(req)) return json(403, { code: "origin" });
      if (!contactSettings(env).enabled) return json(503, { code: "disabled" });
      if (!req.headers.get("content-type")?.startsWith("application/json"))
        return json(415, { code: "format" });
      if (Number(req.headers.get("content-length")) > 24000)
        return json(413, { code: "size" });
      let raw: Record<string, unknown>;
      try {
        const reader = req.body?.getReader();
        if (!reader) return json(400, { code: "format" });
        const chunks: Uint8Array[] = [];
        let size = 0;
        try {
          while (true) {
            const item = await reader.read();
            if (item.done) break;
            size += item.value.length;
            if (size > 24000) {
              await reader.cancel();
              return json(413, { code: "size" });
            }
            chunks.push(item.value);
          }
        } finally {
          reader.releaseLock();
        }
        raw = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (!raw || Array.isArray(raw) || typeof raw !== "object")
          return json(400, { code: "format" });
      } catch {
        return json(400, { code: "format" });
      }
      const token = typeof raw.token === "string" ? raw.token : "";
      const [time, nonce, signature] = token.split(".");
      const expected = sign(`${time}.${nonce}`, contactSettings(env).secret);
      if (
        raw.website !== "" ||
        !/^\d{13}\.[\da-f-]{36}\.[\da-f]{64}$/.test(token) ||
        now() - Number(time) < 2000 ||
        now() - Number(time) > 1800000 ||
        signature.length !== expected.length ||
        !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
      )
        return json(400, { code: "spam" });
      if (
        typeof raw.requestId !== "string" ||
        !/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(
          raw.requestId,
        )
      )
        return json(422, { code: "validation" });
      const { data, errors } = validateRequest(
        raw,
        new Date(now()),
        publishedEngineers.map((e) => e.id),
      );
      if (errors.length)
        return json(422, { code: "validation", fields: errors });
      const reference = `OIT-${data.kind === "booking" ? "BKG" : "QTE"}-${raw.requestId.toUpperCase()}`;
      if (
        typeof raw.submittedAt !== "string" ||
        !/^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(raw.submittedAt) ||
        !Number.isFinite(Date.parse(raw.submittedAt)) ||
        Math.abs(now() - Date.parse(raw.submittedAt)) > 86400000
      )
        return json(422, { code: "validation" });
      const settings = contactSettings(env);
      const payload = emailTemplates(data, reference, raw.submittedAt);
      const base = { from: `Onsite IT Support <${settings.from}>` };
      if (
        !(await send(
          {
            ...base,
            to: [settings.to],
            reply_to: data.email,
            ...payload.owner,
          },
          `${reference}/owner`,
        ))
      )
        return json(502, { accepted: false, code: "delivery" });
      const customer = await send(
        {
          ...base,
          to: [data.email],
          reply_to: "info@onsiteitdesk.com",
          ...payload.customer,
        },
        `${reference}/customer`,
      );
      return json(200, {
        accepted: true,
        reference,
        ownerNotification: "provider-accepted",
        acknowledgement: customer ? "provider-accepted" : "failed",
        partial: !customer,
      });
    },
  };
}
