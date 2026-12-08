/* eslint-disable @typescript-eslint/no-require-imports -- Windows browser test harness loads optional tooling from TEMP. */
const { chromium } = require(
  process.env.TEMP + "/oit-browser/node_modules/playwright",
);
const AxeBuilder = require(
  process.env.TEMP + "/oit-browser/node_modules/@axe-core/playwright",
).default;
const fs = require("fs");
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.LOCALAPPDATA +
      "/ms-playwright/chromium-1243/chrome-win64/chrome.exe",
    headless: true,
  });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  const base = process.env.AUDIT_BASE || "http://localhost:3000";
  if (process.env.AUDIT_STATIC_BUILD === "true") await require("./audit-static-build.cjs")(page, base);
  const results = [];
  for (const route of [
    "/",
    "/book-engineer/",
    "/ko/book-engineer/",
    "/get-quotation/",
    "/privacy/",
  ]) {
    await page.goto(base + route);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    results.push({
      route,
      violations: result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      })),
    });
  }
  fs.writeFileSync(
    "verification/onsite-accessibility.json",
    JSON.stringify(results, null, 2),
  );
  console.log(JSON.stringify(results));
  await browser.close();
})();
