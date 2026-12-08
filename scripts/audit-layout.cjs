/* eslint-disable @typescript-eslint/no-require-imports -- Optional browser tooling is installed outside the app. */
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(path.join(process.env.TEMP, 'oit-browser/node_modules/playwright'));
(async () => {
  const base = process.env.AUDIT_BASE || 'https://onsiteitdesk.com';
  const out = process.env.AUDIT_OUTPUT || 'verification/performance-2026-12-08/production';
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium-1243/chrome-win64/chrome.exe') });
  const page = await browser.newPage();
  if (process.env.AUDIT_STATIC_BUILD === 'true') await require('./audit-static-build.cjs')(page, base);
  const results = [], layouts = [], errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    const routes = require('./audit-routes.cjs');
    for (const locale of ['en', 'ko']) for (const { slug } of routes) {
      const route = `${locale === 'ko' ? '/ko' : ''}/${slug ? slug + '/' : ''}`;
      const response = await page.goto(base + route, { waitUntil: 'load' });
      results.push({ route, status: response.status(), headings: await page.locator('h1,h2,h3').evaluateAll(nodes => nodes.map(n => ({ level: n.tagName.toLowerCase(), text: n.textContent }))), canonical: await page.locator('link[rel=canonical]').getAttribute('href'), title: await page.title() });
    }
    for (const width of [360,375,390,414,768,1024,1366,1440]) for (const route of ['/', '/ko/', '/book-engineer/', '/ko/book-engineer/', '/get-quotation/', '/ko/get-quotation/', '/pricing/', '/service-areas/']) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(base + route, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const layout = await page.evaluate(() => {
        const heading = document.querySelector('h1');
        const brokenWords = [];
        if (document.documentElement.lang === 'en') {
          const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const node = walker.currentNode;
            for (const match of node.textContent.matchAll(/[A-Za-z]+/g)) {
              const range = document.createRange(); range.setStart(node, match.index); range.setEnd(node, match.index + match[0].length);
              if (range.getClientRects().length > 1) brokenWords.push(match[0]);
            }
          }
        }
        return { overflow: document.documentElement.scrollWidth > innerWidth, scrollWidth: document.documentElement.scrollWidth, heading: heading.textContent, fontSize: getComputedStyle(heading).fontSize, brokenWords, imageSizes: [...document.images].map(i => ({ src: i.currentSrc, naturalWidth: i.naturalWidth, width: i.width, height: i.height, loading: i.loading, priority: i.fetchPriority })) };
      });
      layouts.push({ width, route, ...layout });
      if (['/', '/ko/'].includes(route) && [360,390,1440].includes(width)) await page.screenshot({ path: `${out}/layout-${route === '/' ? 'en' : 'ko'}-${width}.png`, fullPage: false });
    }
    // Exercise preserved interactions without sending an enquiry or email.
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base + '/');
    await page.getByRole('button', { name: 'Navigation menu' }).click();
    await page.getByRole('button', { name: 'Services', exact: true }).click();
    const menuWorks = await page.locator('#kt-mega').isVisible();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await page.locator('.kt-region-list button').filter({ hasText: 'Busan' }).click();
    const mapWorks = await page.locator('.kt-region-detail h3').textContent() === 'Busan';
    await page.locator('.kt-photo-card').first().click();
    await page.locator('dialog').waitFor({ state: 'visible' });
    const galleryWorks = await page.locator('dialog').isVisible();
    await page.keyboard.press('Escape');
    const galleryClosed = !(await page.locator('dialog').isVisible());
    await page.locator('.oit-search input[name=city]').fill('Seoul');
    await page.locator('.oit-search input[name=date]').fill('2099-01-01');
    await page.locator('.oit-search input[name=time]').fill('09:00');
    await page.getByRole('button', { name: 'Find Engineer Options' }).click();
    await page.waitForURL('**/book-engineer/?**');
    const bookingSearchWorks = new URL(page.url()).searchParams.get('city') === 'Seoul';
    fs.writeFileSync(`${out}/browser-audit.json`, JSON.stringify({ base, results, layouts, interactions: { menuWorks, mapWorks, galleryWorks, galleryClosed, bookingSearchWorks }, errors }, null, 2));
    console.log(JSON.stringify({ routes: results.length, badHeadings: results.filter(r => r.headings.filter(h => h.level === 'h1').length !== 1), layoutFailures: layouts.filter(l => l.overflow || l.brokenWords.length), interactions: { menuWorks, mapWorks, galleryWorks, galleryClosed, bookingSearchWorks }, errors }));
    if (results.some(r => r.status !== 200 || r.headings.filter(h => h.level === 'h1').length !== 1) || layouts.some(l => l.overflow || l.brokenWords.length) || ![menuWorks,mapWorks,galleryWorks,galleryClosed,bookingSearchWorks].every(Boolean) || errors.length) process.exitCode = 1;
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
