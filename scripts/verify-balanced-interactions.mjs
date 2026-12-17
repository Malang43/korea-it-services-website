import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(`${process.env.TEMP}/oit-browser/node_modules/playwright`);
const base = process.env.AUDIT_BASE || 'http://127.0.0.1:3103';
const browser = await chromium.launch({ headless: true, executablePath: `${process.env.LOCALAPPDATA}/ms-playwright/chromium-1243/chrome-win64/chrome.exe` });
const results = [];
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 960 } });
  const page = await context.newPage();
  for (const locale of ['en', 'ko']) {
    const root = locale === 'ko' ? '/ko' : '';
    await page.goto(base + root + '/', { waitUntil: 'networkidle' });
    const heights = await page.locator('.ep-hero .ep-actions > a').evaluateAll(es => es.map(e => e.getBoundingClientRect().height));
    assert(Math.abs(heights[0] - heights[1]) < 1, 'Aligned hero actions');
    const toggle = page.locator('.ep-tech-heading button');
    await toggle.focus();
    await page.keyboard.press('Enter');
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.ep-tech-track').evaluate(e => getComputedStyle(e).animationPlayState), 'paused');
    await page.keyboard.press('Enter');
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    await page.locator('.ep-menu').click();
    assert.equal(await page.locator('.ep-menu').getAttribute('aria-expanded'), 'true');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.ep-menu').getAttribute('aria-expanded'), 'false');
    await page.locator('#engineers .ep-section-heading button').click();
    const dialog = page.locator('dialog[open]');
    await dialog.locator('.mc-directory-filters input').first().fill('Lee');
    assert.equal(await dialog.locator('[data-profile-id]').count(), 1);
    assert((await dialog.locator('[data-profile-id]').innerText()).includes('Lee'));
    assert((await dialog.locator('[data-profile-id]').innerText()).includes(locale === 'ko' ? '고급 업무 수준' : 'Advanced Professional'));
    await page.keyboard.press('Escape');
    await page.goto(base + root + '/service-areas/', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.coverage-engineer-links li a').count(), 10);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(base + root + '/', { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.ep-tech-track').evaluate(e => getComputedStyle(e).animationName), 'none');
    assert.equal(await page.locator('#engineers [data-profile-id]').count(), 4);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    results.push({ locale, alignedActions: true, keyboardPause: true, mobileMenu: true, engineerFilter: true, coverageLinks: 10, reducedMotion: true });
  }
} finally {
  await browser.close();
}
fs.mkdirSync('verification/balanced-release', { recursive: true });
fs.writeFileSync(`verification/balanced-release/interactions-${base.startsWith('https:') ? 'production' : 'local'}.json`, JSON.stringify({ passed: true, results }, null, 2));
console.log('PASS bilingual keyboard controls, filtering, coverage discovery, CTA alignment and reduced motion');
