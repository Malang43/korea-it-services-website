import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import { configuredEmail } from "@/lib/business-config";
import { validateEnquiry, type Enquiry } from "@/lib/contact-validation";
type Env = Readonly<Record<string, string | undefined>>;
type Transport = typeof fetch;
export function contactSettings(env: Env) {
  const secret = env.CONTACT_TOKEN_SECRET || "";
  let from: string | undefined, to: string | undefined, redis: URL | undefined;
  try { from = configuredEmail(env.CONTACT_FROM_EMAIL); to = configuredEmail(env.CONTACT_TO_EMAIL); redis = env.UPSTASH_REDIS_REST_URL ? new URL(env.UPSTASH_REDIS_REST_URL) : undefined; } catch { /* Fail closed; never return configuration or secrets to the browser. */ }
  const redisReady = !!redis && redis.protocol === "https:" && redis.hostname.endsWith(".upstash.io") && !redis.username && !redis.password && redis.pathname === "/" && !redis.search && !redis.hash && !!env.UPSTASH_REDIS_REST_TOKEN;
  const enabled = env.CONTACT_DELIVERY_ENABLED === "true" && env.CONTACT_PRIVACY_APPROVED === "true" && env.CONTACT_PROVIDER === "resend" && !!env.RESEND_API_KEY && !!from && !!to && secret.length >= 32 && redisReady;
  return { enabled, secret, from, to, redis: redisReady ? redis!.origin : undefined };
}
const WINDOW = 900, MAX_BYTES = 24000;
const json = (status: number, body: object, headers?: Record<string, string>) => Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers } });
function originAllowed(req: Request, env: Env) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const configured = new URL(env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").origin;
    if (origin === configured) return true;
    const url = new URL(req.url);
    return env.NODE_ENV !== "production" && env.VERCEL !== "1" && env.NETLIFY !== "true" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) && origin === url.origin;
  } catch { return false; }
}
function sign(value: string, secret: string) { return createHmac("sha256", secret).update(value).digest("base64url"); }
function validToken(token: unknown, secret: string, now: number) {
  if (typeof token !== "string" || token.length > 200) return false;
  const [time, nonce, signature, extra] = token.split(".");
  if (extra || !/^\d{13}$/.test(time || "") || !/^[\da-f-]{36}$/.test(nonce || "") || !/^[\w-]{43}$/.test(signature || "")) return false;
  const expected = Buffer.from(sign(`${time}.${nonce}`, secret)), actual = Buffer.from(signature);
  const age = now - Number(time);
  return age >= 2000 && age < 1800000 && expected.length === actual.length && timingSafeEqual(expected, actual);
}
async function limitedJSON(req: Request) {
  const reader = req.body?.getReader();
  if (!reader) throw new Error("empty");
  const chunks: Uint8Array[] = []; let size = 0;
  try { while (true) { const { value, done } = await reader.read(); if (done) break; size += value.length; if (size > MAX_BYTES) { await reader.cancel(); throw new Error("large"); } chunks.push(value); } }
  finally { reader.releaseLock(); }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
async function rateLimit(req: Request, env: Env, transport: Transport, kind: "challenge" | "send") {
  const settings = contactSettings(env);
  // Trust only the active platform header; unknown hosted environments fail closed.
  const rawIP = env.NETLIFY === "true" ? req.headers.get("x-nf-client-connection-ip")?.trim() : env.VERCEL === "1" ? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() : env.NODE_ENV !== "production" ? "127.0.0.1" : undefined;
  if (!rawIP || !isIP(rawIP)) throw new Error("client-ip");
  const key = `contact:${kind}:${sign(rawIP, settings.secret)}`;
  const script = "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n";
  const response = await transport(settings.redis!, { method: "POST", headers: { Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`, "Content-Type": "application/json" }, body: JSON.stringify(["EVAL", script, "1", key, String(WINDOW)]), signal: AbortSignal.timeout(5000), cache: "no-store" });
  const body = await response.json();
  if (!response.ok || typeof body.result !== "number" || body.error) throw new Error("rate-store");
  return body.result <= (kind === "challenge" ? 20 : 5);
}
export function createContactHandlers(env: Env, transport: Transport = fetch, now = Date.now) {
  return {
    async GET(req: Request) {
      const settings = contactSettings(env);
      if (req.headers.has("origin") && !originAllowed(req, env)) return json(403, { code: "origin" });
      if (!settings.enabled) return json(200, { enabled: false });
      try {
        if (!await rateLimit(req, env, transport, "challenge")) return json(429, { enabled: false, code: "rate" }, { "Retry-After": String(WINDOW) });
        const value = `${now()}.${randomUUID()}`;
        return json(200, { enabled: true, token: `${value}.${sign(value, settings.secret)}` });
      } catch { return json(503, { enabled: false, code: "unavailable" }); }
    },
    async POST(req: Request) {
      if (!originAllowed(req, env)) return json(403, { code: "origin" });
      if (req.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return json(415, { code: "format" });
      if (Number(req.headers.get("content-length")) > MAX_BYTES) return json(413, { code: "size" });
      if (!contactSettings(env).enabled) return json(503, { code: "disabled" });
      try {
        if (!await rateLimit(req, env, transport, "send")) return json(429, { code: "rate" }, { "Retry-After": String(WINDOW) });
        let raw: Record<string, unknown>;
        try { raw = await limitedJSON(req); } catch (error) { return json(error instanceof Error && error.message === "large" ? 413 : 400, { code: "format" }); }
        if (!raw || typeof raw !== "object" || Array.isArray(raw)) return json(400, { code: "validation" });
        if (typeof raw.website !== "string" || raw.website !== "" || !validToken(raw.token, contactSettings(env).secret, now())) return json(400, { code: "spam" });
        if (typeof raw.requestId !== "string" || !/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(raw.requestId)) return json(400, { code: "validation" });
        const { data, errors } = validateEnquiry(raw);
        if (!data) return json(422, { code: "validation", fields: errors });
        const settings = contactSettings(env);
        const text = enquiryText(data);
        // Hash the normalized payload so a UUID cannot be reused for different content.
        const idempotency = `quote/${sign(`${raw.requestId}:${text}`, settings.secret)}`;
        const sent = await transport("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": idempotency }, body: JSON.stringify({ from: settings.from, to: [settings.to], reply_to: data.email, subject: `[${data.locale.toUpperCase()}] Website enquiry: ${data.service}`, text }), signal: AbortSignal.timeout(10000) });
        const result = await sent.json();
        if (!sent.ok || typeof result.id !== "string" || !result.id) return json(502, { code: "delivery" });
        return json(200, { accepted: true });
      } catch { return json(503, { code: "unavailable" }); }
    },
  };
}
function enquiryText(data: Enquiry) {
  return ["Website quote request", ...Object.entries(data).map(([key, value]) => `${key}: ${value || "(not provided)"}`)].join("\n\n");
}
