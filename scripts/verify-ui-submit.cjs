/* eslint-disable @typescript-eslint/no-require-imports -- Existing Windows browser harness uses optional locally installed tooling. */
const { chromium } = require(
  process.env.TEMP + "/oit-browser/node_modules/playwright",
);
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath:
      process.env.LOCALAPPDATA +
      "/ms-playwright/chromium-1243/chrome-win64/chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const base = process.env.AUDIT_BASE || "http://localhost:3000";
  if (process.env.AUDIT_STATIC_BUILD === "true") await require("./audit-static-build.cjs")(page, base);
  let mode = "success";
  await page.route("**/api/contact/", async (route) => {
    if (route.request().method() === "GET")
      return route.fulfill(
        mode === "initial-rate"
          ? { status: 429, body: "" }
          : {
              json: {
                enabled: true,
                token: `${Date.now() - 3000}.mock.signature`,
              },
            },
      );
    const body = route.request().postDataJSON();
    assert.equal(body.email, "owner@example.test");
    if (mode === "rate") return route.fulfill({ status: 429, body: "" });
    if (mode === "failure")
      return route.fulfill({
        status: 502,
        json: { accepted: false, code: "delivery" },
      });
    return route.fulfill({
      json: {
        accepted: true,
        reference: `OIT-${body.kind === "booking" ? "BKG" : "QTE"}-UI-TEST`,
        partial: mode === "partial",
      },
    });
  });
  async function fill(kind) {
    await page.goto(
      `${base}/${kind === "booking" ? "book-engineer" : "get-quotation"}/?city=Seoul&date=2099-01-01&time=09%3A00`,
    );
    await page
      .getByRole("textbox", { name: "Site address / general location" })
      .fill("TEST site");
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    for (const [name, value] of [
      ["Full name", "TEST Owner"],
      ["Company", "TEST Company"],
      ["Business email", "owner@example.test"],
      ["Phone with country code", "+821012345678"],
      ["Detailed work description", "TEST mocked UI only"],
    ])
      await page.getByRole("textbox", { name, exact: false }).fill(value);
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.getByRole("checkbox").check();
    await page
      .getByRole("button", {
        name:
          kind === "booking"
            ? "Submit Booking Request"
            : "Submit Quotation Request",
      })
      .click();
  }
  for (const kind of ["booking", "quotation"])
    for (const scenario of ["success", "partial", "failure", "rate"]) {
      mode = scenario;
      await fill(kind);
      if (["success", "partial"].includes(mode)) {
        await page
          .getByRole("heading", { name: "Your request has been received." })
          .waitFor();
        if (mode === "partial")
          await page
            .getByText("Your request was accepted by our email provider.", {
              exact: false,
            })
            .waitFor();
      } else {
        await page.locator(".oit-request [role=alert]").waitFor();
        assert.equal(
          await page
            .getByRole("heading", { name: "Your request has been received." })
            .count(),
          0,
        );
        if (mode === "rate")
          assert.match(
            await page.locator(".oit-request [role=alert]").innerText(),
            /Too many requests/,
          );
      }
    }
  mode = "initial-rate";
  await page.goto(`${base}/book-engineer/`);
  await page
    .getByText("Too many requests. Wait several minutes, then reload", {
      exact: false,
    })
    .waitFor();
  console.log(
    "PASS: mobile booking and quotation success, partial acknowledgement, provider failure, empty-body POST/GET 429 handling. All email requests intercepted; no real mail sent.",
  );
  await browser.close();
})();
