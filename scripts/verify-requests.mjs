import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url),
  cache = new Map();
function load(file) {
  file = path.resolve(file);
  if(file.endsWith(".json.ts"))file=file.slice(0,-3);
  if(file.endsWith(".json"))return JSON.parse(fs.readFileSync(file,"utf8"));
  if (cache.has(file)) return cache.get(file);
  const mod = { exports: {} };
  cache.set(file, mod.exports);
  const output = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  const local = (id) =>
    id.startsWith(".")
      ? load(path.resolve(path.dirname(file), id) + ".ts")
      : id.startsWith("@/")
        ? load("src/" + id.slice(2) + ".ts")
        : require(id);
  new Function("exports", "require", "module", output)(mod.exports, local, mod);
  return mod.exports;
}
const { validateRequest, requestServices } = load(
  "src/lib/request-validation.ts",
);
const { createContactHandlers, emailTemplates } = load(
  "src/lib/contact-server.ts",
);
const data = {
  kind: "booking",
  locale: "en",
  name: "Test Owner",
  company: "Test",
  email: "owner@example.test",
  phone: "+82 10 1234 5678",
  whatsapp: "",
  country: "South Korea",
  city: "Seoul",
  address: "Test site",
  date: "2099-01-01",
  time: "09:00",
  timezone: "Asia/Seoul",
  duration: "4",
  engineers: "1",
  level: "recommend",
  communication: "email",
  preferredEngineer: "",
  message: "Test request only",
  consent: true,
  whatsappConsent: false,
  service: requestServices[0],
};
assert.deepEqual(validateRequest(data).errors, []);
for (const invalid of [
  { email: "invalid" },
  { phone: "010-1234" },
  { date: "2000-01-01" },
  { date: "2099-02-30" },
  { time: "25:00" },
  { duration: "0" },
  { duration: "721" },
  { engineers: "51" },
  { preferredEngineer: "fictional" },
  { consent: false },
  { name: "a\r\nBcc: other@test.com" },
  { message: "a".repeat(4001) },
  { communication: "whatsapp" },
])
  assert.ok(
    validateRequest({ ...data, ...invalid }).errors.length,
    JSON.stringify(invalid),
  );
const env = {
  CONTACT_DELIVERY_ENABLED: "true",
  CONTACT_PRIVACY_APPROVED: "true",
  CONTACT_E2E_APPROVED: "true",
  CONTACT_RATE_LIMIT_VERIFIED: "true",
  CONTACT_PRODUCTION_BUILD: "true",
  CONTEXT: "production",
  RESEND_API_KEY: "mock-not-a-real-key",
  CONTACT_TOKEN_SECRET: "x".repeat(32),
  NEXT_PUBLIC_SITE_URL: "https://onsiteitdesk.com",
};
let time = Date.now();
const calls = [];
let mode = "ok";
const warnings = [],
  originalWarn = console.warn;
console.warn = (...args) => warnings.push(args);
const transport = async (url, opts) => {
  calls.push(opts);
  return Response.json(
    mode === "fail" || (mode === "partial" && calls.length % 2 === 0)
      ? { error: "mock" }
      : { id: "mock-id" },
    {
      status:
        mode === "fail" || (mode === "partial" && calls.length % 2 === 0)
          ? 429
          : 200,
    },
  );
};
const handlers = createContactHandlers(env, transport, () => time);
const headers = {
  origin: env.NEXT_PUBLIC_SITE_URL,
  "content-type": "application/json",
};
const challenge = await (
  await handlers.GET(
    new Request(env.NEXT_PUBLIC_SITE_URL + "/api/contact/", { headers }),
  )
).json();
time += 3000;
const raw = {
  ...data,
  submittedAt: new Date(time).toISOString(),
  website: "",
  requestId: "12345678-1234-4123-8123-123456789012",
  token: challenge.token,
};
const post = (payload = raw, extra = {}) =>
  handlers.POST(
    new Request(env.NEXT_PUBLIC_SITE_URL + "/api/contact/", {
      method: "POST",
      headers: { ...headers, ...extra },
      body: JSON.stringify(payload),
    }),
  );
let result = await (await post()).json();
assert.equal(result.accepted, true);
assert.equal(calls.length, 2);
assert.match(result.reference, /OIT-BKG-/);
assert.equal(JSON.parse(calls[0].body).reply_to, data.email);
assert.equal(JSON.parse(calls[1].body).reply_to, "info@onsiteitdesk.com");
await post();
assert.equal(
  calls[0].headers["Idempotency-Key"],
  calls[2].headers["Idempotency-Key"],
);
assert.equal(calls[0].body, calls[2].body);
// Netlify functions need no build-only NETLIFY/CONTEXT runtime variables.
const runtimeOnly = createContactHandlers(
  { ...env, CONTEXT: undefined },
  transport,
  () => time,
);
assert.equal(
  (
    await (
      await runtimeOnly.GET(
        new Request(env.NEXT_PUBLIC_SITE_URL + "/api/contact/"),
      )
    ).json()
  ).enabled,
  true,
);
for (const kind of ["booking", "quotation"]) {
  for (const locale of ["en", "ko"]) {
    calls.length = 0;
    const reply = await (
      await post({
        ...raw,
        kind,
        locale,
        requestId: crypto.randomUUID(),
        whatsapp: "+82 10 1234 5678",
        whatsappConsent: true,
      })
    ).json();
    assert.equal(reply.accepted, true);
    assert.equal(reply.partial, false);
    assert.match(
      reply.reference,
      kind === "booking" ? /^OIT-BKG-/ : /^OIT-QTE-/,
    );
    const owner = JSON.parse(calls[0].body),
      customer = JSON.parse(calls[1].body);
    assert.deepEqual(owner.to, ["info@onsiteitdesk.com"]);
    assert.deepEqual(customer.to, [data.email]);
    assert.equal(
      owner.from,
      "Onsite IT Desk <bookings@notify.onsiteitdesk.com>",
    );
    assert.equal(owner.reply_to, data.email);
    assert.equal(customer.reply_to, "info@onsiteitdesk.com");
    assert.ok(owner.html.includes("https://wa.me/821012345678"));
    assert.ok(
      owner.text.includes(
        locale === "en" ? "Pending Manual Confirmation" : "담당자 확인 대기",
      ),
    );
    assert.ok(customer.text.includes(reply.reference));
  }
}
mode = "partial";
calls.length = 0;
result = await (await post()).json();
assert.equal(result.accepted, true);
assert.equal(result.partial, true);
mode = "fail";
assert.equal((await post()).status, 502);
const timeoutHandlers = createContactHandlers(
  env,
  async () => {
    throw new Error("mock timeout");
  },
  () => time,
);
assert.equal(
  (
    await timeoutHandlers.POST(
      new Request(env.NEXT_PUBLIC_SITE_URL + "/api/contact/", {
        method: "POST",
        headers,
        body: JSON.stringify(raw),
      }),
    )
  ).status,
  502,
);
assert.equal((await post({ ...raw, token: "malformed" })).status, 400);
assert.equal(
  (await post({ ...raw, service: "unapproved-service" })).status,
  422,
);
assert.equal((await post({ ...raw, website: "spam" })).status, 400);
assert.equal((await post(raw, { origin: "https://evil.test" })).status, 403);
assert.equal((await post({ ...raw, message: "a".repeat(25000) })).status, 413);
for (const override of [
  { RESEND_API_KEY: "" },
  { CONTEXT: "deploy-preview" },
  { CONTACT_PRODUCTION_BUILD: "false" },
  { CONTACT_PRODUCTION_BUILD: undefined },
  { CONTACT_DELIVERY_ENABLED: "false" },
  { CONTACT_PRIVACY_APPROVED: "false" },
  { CONTACT_E2E_APPROVED: "false" },
  { CONTACT_RATE_LIMIT_VERIFIED: "false" },
]) {
  const h = createContactHandlers(
    { ...env, ...override },
    transport,
    () => time,
  );
  assert.equal(
    (
      await h.POST(
        new Request(env.NEXT_PUBLIC_SITE_URL + "/api/contact/", {
          method: "POST",
          headers,
          body: "{}",
        }),
      )
    ).status,
    503,
  );
}
const templates = emailTemplates(
  { ...validateRequest(data).data, name: "<script>alert(1)</script>" },
  "OIT-BKG-TEST",
);
assert.ok(!templates.owner.html.includes("<script>"));
assert.ok(templates.owner.html.includes("&lt;script&gt;"));
assert.ok(
  !emailTemplates(
    {
      ...validateRequest(data).data,
      whatsapp: "+821012345678",
      whatsappConsent: false,
    },
    "OIT-BKG-TEST",
  ).owner.html.includes("wa.me"),
);
const approvedProfiles = load("src/lib/engineers.ts").publishedEngineers;
assert.equal(approvedProfiles.length, 10);
assert.ok(approvedProfiles.every(e => e.publicationApproved && e.photoPublicationApproved && e.languagesConfirmed));
const { displayReference } = load("src/lib/email-templates.ts");
const fullReference = "OIT-BKG-12345678-1234-4123-8123-123456789012";
const compact = displayReference(fullReference);
assert.ok(compact.length < fullReference.length);
// Recover every UUID bit from the display reference: no truncation or collisions.
const alphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
let decoded = 0n;
for (const char of compact.slice(4))
  decoded = decoded * 32n + BigInt(alphabet.indexOf(char));
assert.equal(
  decoded.toString(16).padStart(32, "0"),
  fullReference.slice(8).replaceAll("-", ""),
);
assert.notEqual(compact, displayReference(fullReference.slice(0, -1) + "3"));
assert.equal(displayReference("OIT-BKG-LEGACY"), "OIT-BKG-LEGACY");
for (const kind of ["booking", "quotation"]) {
  for (const locale of ["en", "ko"]) {
    const ref = fullReference.replace(
      "BKG",
      kind === "booking" ? "BKG" : "QTE",
    );
    const previewData = {
      ...validateRequest(data).data,
      kind,
      locale,
      name: "TEST Preview Customer",
      company: "TEST Example Operations",
      technical: "TEST — Record port status; no configuration changes.",
      message:
        "TEST — Email presentation preview only.\nNo engineer dispatch required.",
      notes: "TEST — Contact by email.",
      whatsapp: "+821012345678",
      whatsappConsent: true,
    };
    const preview = emailTemplates(
      previewData,
      ref,
      "2026-12-07T10:00:00.000Z",
    );
    for (const audience of ["owner", "customer"]) {
      const template = preview[audience];
      assert.ok(template.html.includes('<meta charset="utf-8">'));
      assert.ok(template.html.includes('role="presentation"'));
      assert.ok(template.html.includes("onsiteitdesk-logo.png"));
      assert.ok(template.text.includes(ref));
      assert.ok(template.subject.includes(ref));
      assert.ok(!template.html.includes("(not provided)"));
      assert.ok(!template.text.includes("kind:"));
      assert.ok(!template.text.includes("locale:"));
      assert.ok(!template.text.includes("whatsappConsent:"));
      assert.ok(!template.html.includes("<script"));
      assert.ok(template.html.includes("—"));
      assert.ok(
        Buffer.byteLength(template.html) < 90000,
        "Stay below Gmail HTML clipping size",
      );
      if (locale === "en") {
        assert.ok(template.text.includes("4 hours"));
        assert.ok(template.text.includes("Korea Standard Time (KST"));
        assert.ok(template.text.includes("1 January 2099"));
      }
      if (process.argv.includes("--previews")) {
        fs.mkdirSync("verification/email-previews", { recursive: true });
        fs.writeFileSync(
          `verification/email-previews/${kind}-${audience}-${locale}.html`,
          template.html,
          "utf8",
        );
        fs.writeFileSync(
          `verification/email-previews/${kind}-${audience}-${locale}.txt`,
          template.text,
          "utf8",
        );
      }
    }
  }
}
const emptyOptional = emailTemplates(
  {
    ...validateRequest(data).data,
    technical: "",
    access: "",
    notes: "",
    date: "",
    time: "",
    kind: "quotation",
  },
  fullReference,
);
assert.ok(!emptyOptional.owner.text.includes("Technical requirements\n"));
assert.ok(!emptyOptional.owner.text.includes("Additional instructions\n"));
assert.ok(
  !emailTemplates(
    {
      ...validateRequest(data).data,
      whatsapp: "invalid",
      whatsappConsent: true,
    },
    fullReference,
  ).owner.html.includes("wa.me"),
);
assert.ok(warnings.length >= 3);
for (const privateValue of [
  env.RESEND_API_KEY,
  env.CONTACT_TOKEN_SECRET,
  data.email,
  data.message,
])
  assert.ok(!JSON.stringify(warnings).includes(privateValue));
console.warn = originalWarn;
console.log(
  "PASS: validation, bounds, consent, no-profile fallback, HTML escaping, origin, size, honeypot, preview and activation guards, dual emails, stable retries, full and partial provider failures. No real emails sent.",
);
