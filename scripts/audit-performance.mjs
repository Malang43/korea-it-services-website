// Optional audit tooling lives outside the application dependency tree.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const tooling = path.join(process.env.TEMP, 'oit-browser/node_modules');
const { default: lighthouse } = await import(pathToFileURL(path.join(tooling, 'lighthouse/core/index.js')));
const { launch } = await import(pathToFileURL(path.join(tooling, 'chrome-launcher/dist/index.js')));
const { default: desktopConfig } = await import(pathToFileURL(path.join(tooling, 'lighthouse/core/config/desktop-config.js')));
const destination = process.env.AUDIT_OUTPUT || 'verification/performance-2026-12-08/production';
fs.mkdirSync(destination, { recursive: true });
const routes = process.env.AUDIT_ROUTES ? JSON.parse(process.env.AUDIT_ROUTES) : ['/', '/ko/', '/book-engineer/', '/get-quotation/', '/pricing/', '/services/network-infrastructure/', '/services/server-data-center/', '/service-areas/', '/insights/network-change-readiness/', '/ko/insights/rack-and-stack-readiness/'];
const chrome = await launch({ chromePath: path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium-1243/chrome-win64/chrome.exe'), chromeFlags: ['--headless', '--no-first-run'] });
try {
  for (const route of routes) for (const preset of (process.env.AUDIT_PROFILES ? JSON.parse(process.env.AUDIT_PROFILES) : ['mobile', 'desktop'])) for (let run = 1; run <= 3; run++) {
    const name = `${route.replaceAll('/', '_')}-${preset}-${run}`;
    const file = path.join(destination, `${name}.json`);
    if (fs.existsSync(file)) continue;
    try {
      const result = await lighthouse((process.env.AUDIT_BASE || 'https://onsiteitdesk.com') + route, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, preset === 'desktop' ? desktopConfig : undefined);
      if (result.lhr.configSettings.formFactor !== preset) throw new Error(`Profile mismatch: requested ${preset}, measured ${result.lhr.configSettings.formFactor}`);
      fs.writeFileSync(file, JSON.stringify(result.lhr));
      fs.writeFileSync(path.join(destination, `${name}-trace.json`), JSON.stringify(result.artifacts.Trace));
      console.log(JSON.stringify({ route, preset, run, performance: result.lhr.categories.performance.score, tbt: result.lhr.audits['total-blocking-time'].numericValue, error: result.lhr.runtimeError }));
    } catch (error) { console.error(name, error.message); }
  }
} finally { await chrome.kill(); }
