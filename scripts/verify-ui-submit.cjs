/* eslint-disable @typescript-eslint/no-require-imports -- Windows browser test harness loads optional tooling from TEMP. */
const { chromium } = require(
  process.env.TEMP + "/oit-browser/node_modules/playwright",
);
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      process.env.LOCALAPPDATA +
      "/ms-playwright/chromium-1243/chrome-win64/chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.route("**/api/contact/", async (route) =>
    route.fulfill({
      json:
        route.request().method() === "GET"
          ? { enabled: true, token: "mock" }
          : { accepted: true, reference: "OIT-BKG-UI-TEST", partial: true },
    }),
  );
  await page.goto(
    "http://localhost:3000/book-engineer/?city=Seoul&date=2099-01-01&time=09%3A00",
  );
  await page
    .getByRole("textbox", { name: "Site address / general location" })
    .fill("Test site");
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  for (const [name, value] of [
    ["Full name", "Owner Test"],
    ["Company", "Test Company"],
    ["Business email", "owner@example.test"],
    ["Phone with country code", "+821012345678"],
    ["Detailed work description", "Mocked UI test only"],
  ])
    await page.getByRole("textbox", { name, exact: false }).fill(value);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Submit Booking Request" }).click();
  await page
    .getByRole("heading", { name: "Your request has been received." })
    .waitFor();
  await page.screenshot({
    path: "verification/onsite-mocked-confirmation.png",
    fullPage: true,
  });
  console.log(
    "PASS mocked mobile form submission and partial acknowledgement confirmation. No network email calls.",
  );
  await browser.close();
})();
