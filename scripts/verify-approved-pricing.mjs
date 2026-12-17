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
  const out = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  new Function("exports", "require", "module", out)(
    mod.exports,
    (id) =>
      id.startsWith(".")
        ? load(path.resolve(path.dirname(file), id) + ".ts")
        : id.startsWith("@/")
          ? load("src/" + id.slice(2) + ".ts")
          : require(id),
    mod,
  );
  return mod.exports;
}
const { pricing, calculateEstimate, requestPricing } =
  load("src/lib/pricing.ts");
const { validateRequest } = load("src/lib/request-validation.ts");
const { emailTemplates } = load("src/lib/email-templates.ts");
assert.deepEqual(pricing.engineerHourly, { L1: 39, L2: 59, L3: 79 });
assert.equal(pricing.travelMaximumPerSiteVisit, 79);
const fixture = {
  kind: "booking",
  locale: "en",
  name: "Test Customer",
  company: "Test Enterprise",
  email: "test@example.test",
  phone: "+821012345678",
  country: "South Korea",
  city: "Seoul",
  address: "Test site",
  date: "2099-01-01",
  time: "09:00",
  timezone: "Asia/Seoul",
  duration: "4",
  engineers: "2",
  level: "L1",
  communication: "email",
  service: "Network Smart Hands",
  message: "Mocked test only",
  consent: true,
};
const results = [];
for (const [level, rate] of Object.entries({ L1: 39, L2: 59, L3: 79 })) {
  const estimate = {
    level,
    mode: "onsite",
    engagement: "hourly",
    engineers: 2,
    days: 1,
    hours: 4,
    additionalHours: 0,
    weekend: false,
    travel: false,
  };
  assert.equal(calculateEstimate(estimate).total, rate * 8);
  assert.equal(
    calculateEstimate({ ...estimate, mode: "remote" }).total,
    rate * 8,
  );
  assert.equal(calculateEstimate({ ...estimate, travel: true }).total, null);
  assert.equal(calculateEstimate({ ...estimate, travel: true }).base, rate * 8);
  assert.equal(calculateEstimate({ ...estimate, weekend: true }).total, null);
  assert.equal(
    calculateEstimate({ ...estimate, engagement: "fullDay" }).total,
    rate * 16,
  );
  assert.equal(
    calculateEstimate({ ...estimate, additionalHours: 1 }).total,
    rate * 10,
  );
  for (const locale of ["en", "ko"])
    for (const kind of ["booking", "quotation"]) {
      const data = {
        ...fixture,
        level,
        locale,
        kind,
        rate: "0",
        total: "1",
        travel: "999",
      };
      const validated = validateRequest(data);
      assert.deepEqual(validated.errors, []);
      const p = requestPricing(validated.data, locale);
      assert.equal(p.labour, rate * 8);
      assert.equal(p.rate, rate);
      const emails = emailTemplates(
        validated.data,
        "OIT-BKG-11111111-1111-4111-8111-111111111111",
      );
      if (level === "L2") {
        const destination = "verification/compact-homepage/final-review";
        fs.mkdirSync(destination, { recursive: true });
        for (const recipient of ["customer", "owner"]) {
          fs.writeFileSync(
            `${destination}/email-${locale}-${kind}-${recipient}.html`,
            emails[recipient].html,
          );
          fs.writeFileSync(
            `${destination}/email-${locale}-${kind}-${recipient}.txt`,
            emails[recipient].text,
          );
        }
      }
      for (const mail of [emails.customer, emails.owner]) {
        assert(mail.text.includes(`$${rate}`));
        assert(mail.text.includes(`$${rate * 8}`));
        assert(mail.text.includes("$79"));
        assert(mail.html.includes(`$${rate}`));
        assert(mail.html.includes(`$${rate * 8}`));
        assert(!mail.text.includes("$999"));
        assert(
          locale === "en"
            ? mail.text.includes("per site visit")
            : mail.text.includes("방문 1회"),
        );
      }
      results.push({
        locale,
        kind,
        level,
        rate,
        labour: rate * 8,
        travelCap: 79,
        serverRecomputed: true,
      });
    }
}
for (const bad of ["L4", "__proto__", "L1<script>"])
  assert(validateRequest({ ...fixture, level: bad }).errors.includes("level"));
for (const level of ["standard", "senior", "recommend"]) {
  assert(!validateRequest({ ...fixture, level }).errors.includes("level"));
  assert.equal(requestPricing({ ...fixture, level }, "en").labour, null);
}
assert.equal(
  requestPricing({ ...fixture, duration: "721" }, "en").labour,
  null,
);
assert.equal(
  requestPricing({ ...fixture, engineers: "51" }, "en").labour,
  null,
);
assert.equal(
  calculateEstimate({
    level: "L4",
    mode: "onsite",
    engagement: "hourly",
    engineers: 1,
    days: 1,
    hours: 4,
    additionalHours: 0,
    weekend: false,
    travel: false,
  }).valid,
  false,
);
fs.mkdirSync("verification/compact-homepage/final-review", { recursive: true });
fs.writeFileSync(
  "verification/compact-homepage/final-review/approved-pricing-tests.json",
  JSON.stringify(
    {
      results,
      approvedRates: true,
      capNotAutomaticallyCharged: true,
      legacyPreserved: true,
      unapprovedChargesRemainUnknown: true,
    },
    null,
    2,
  ),
);
console.log(
  "PASS approved category rates, arithmetic, travel cap, unapproved charge safeguards, legacy levels, server recomputation and bilingual customer/business email pricing (12 combinations). No real emails sent.",
);
