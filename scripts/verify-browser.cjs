/* eslint-disable @typescript-eslint/no-require-imports -- Windows browser test harness loads optional tooling from TEMP. */
const { chromium } = require(
  process.env.TEMP + "/oit-browser/node_modules/playwright",
);
const fs = require("fs");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      process.env.LOCALAPPDATA +
      "/ms-playwright/chromium-1243/chrome-win64/chrome.exe",
  });
  const page = await browser.newPage();
  const routes = JSON.parse(
    fs.readFileSync("verification/onsite-routes.json", "utf8"),
  );
  const results = [];
  for (const locale of ["en", "ko"])
    for (const entry of routes) {
      const path =
        (locale === "ko" ? "/ko" : "") +
        "/" +
        (entry.slug ? entry.slug + "/" : "");
      const response = await page.goto("http://localhost:3000" + path);
      const canonical = await page
        .locator("link[rel=canonical]")
        .getAttribute("href");
      const text = await page.locator("body").innerText();
      results.push({
        path,
        status: response.status(),
        canonical,
        hasTitle: (await page.locator("h1").count()) === 1,
        oldBrand: /Koreatech|코리아테크/.test(text),
      });
    }
  const layouts = [];
  for (const width of [1920, 1440, 1366, 1024, 768, 390, 360])
    for (const route of [
      "/",
      "/book-engineer/",
      "/ko/book-engineer/",
      "/get-quotation/",
    ]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto("http://localhost:3000" + route);
      await page.waitForTimeout(200);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      );
      layouts.push({ width, route, overflow });
      if ([1440, 390].includes(width))
        await page.screenshot({
          path: `verification/onsite-${width}-${route.replaceAll("/", "") || "home"}.png`,
          fullPage: true,
        });
    }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(
    "http://localhost:3000/book-engineer/?city=Seoul&date=2099-01-01&time=09%3A00",
  );
  await page
    .getByRole("textbox", { name: "Site address / general location" })
    .fill("Test site");
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("textbox", { name: "Full name" }).fill("Owner Test");
  await page
    .getByRole("textbox", { name: "Company", exact: false })
    .fill("Test Company");
  await page
    .getByRole("textbox", { name: "Business email" })
    .fill("owner@example.test");
  await page
    .getByRole("textbox", { name: "Phone with country code" })
    .fill("+821012345678");
  await page
    .getByRole("textbox", { name: "Detailed work description" })
    .fill("Mocked UI test only");
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  const disabled = await page
    .getByRole("button", { name: "Submit Booking Request" })
    .isDisabled();
  await page.screenshot({
    path: "verification/onsite-mobile-review.png",
    fullPage: true,
  });
  fs.writeFileSync(
    "verification/onsite-browser-results.json",
    JSON.stringify(
      { routes: results, layouts, disabledSubmission: disabled },
      null,
      2,
    ),
  );
  console.log(
    JSON.stringify({
      routes: results.length,
      routeFailures: results.filter(
        (x) => x.status !== 200 || x.oldBrand || !x.hasTitle,
      ),
      overflow: layouts.filter((x) => x.overflow),
      disabledSubmission: disabled,
    }),
  );
  await browser.close();
})();
