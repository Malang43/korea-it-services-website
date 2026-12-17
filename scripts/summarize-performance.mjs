import fs from 'node:fs';
import path from 'node:path';
const directory = process.argv[2] || 'verification/performance-2026-12-08/production';
const groups = new Map();
const median = values => { const a = values.filter(Number.isFinite).sort((a,b) => a-b); return a.length ? a[Math.floor(a.length/2)] : null; };
for (const name of fs.readdirSync(directory).filter(n => /-(mobile|desktop)-[123]\.json$/.test(n))) {
  const lhr = JSON.parse(fs.readFileSync(path.join(directory, name), 'utf8'));
  if (lhr.runtimeError) throw new Error(`${name}: ${lhr.runtimeError.message}`);
  const expectedProfile = /-desktop-[123]\.json$/.test(name) ? 'desktop' : 'mobile';
  if (lhr.configSettings.formFactor !== expectedProfile) throw new Error(`${name}: expected ${expectedProfile}, measured ${lhr.configSettings.formFactor}; do not mislabel this sample`);
  const { audits: a } = lhr;
  const item = {
    file: name, url: lhr.finalDisplayedUrl, fetchedAt: lhr.fetchTime, version: lhr.lighthouseVersion,
    settings: lhr.configSettings, benchmarkIndex: lhr.environment.benchmarkIndex, runWarnings: lhr.runWarnings,
    performance: lhr.categories.performance.score * 100,
    accessibility: lhr.categories.accessibility.score * 100,
    bestPractices: lhr.categories['best-practices'].score * 100,
    seo: lhr.categories.seo.score * 100,
    fcp: a['first-contentful-paint'].numericValue, speedIndex: a['speed-index'].numericValue,
    lcp: a['largest-contentful-paint'].numericValue, tbt: a['total-blocking-time'].numericValue,
    cls: a['cumulative-layout-shift'].numericValue,
    jsExecution: a['bootup-time'].numericValue, mainThread: a['mainthread-work-breakdown'].numericValue,
    unusedJsBytes: a['unused-javascript']?.details?.items?.reduce((n,i) => n + (i.wastedBytes || 0), 0) ?? null,
    unusedCssBytes: a['unused-css-rules']?.details?.items?.reduce((n,i) => n + (i.wastedBytes || 0), 0) ?? null,
    transferBytes: a['total-byte-weight'].numericValue,
    renderBlockingMs: a['render-blocking-insight']?.numericValue ?? a['render-blocking-resources']?.numericValue ?? null,
    renderBlocking: a['render-blocking-insight']?.details || a['render-blocking-resources']?.details || null,
    scripts: a['bootup-time'].details.items,
    mainThreadBreakdown: a['mainthread-work-breakdown'].details.items,
    failingAudits: Object.entries(a).filter(([,v]) => v.score !== null && v.score < 1).map(([id,v]) => ({ id, title: v.title, score: v.score, displayValue: v.displayValue })),
    requests: a['network-requests'].details.items,
  };
  const key = name.replace(/-[123]\.json$/, '');
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(item);
}
const metrics = ['performance','accessibility','bestPractices','seo','fcp','speedIndex','lcp','tbt','cls','jsExecution','mainThread','unusedJsBytes','unusedCssBytes','transferBytes','renderBlockingMs'];
const summary = [...groups.entries()].map(([key,runs]) => ({ key, url: runs[0].url, runs: runs.length, medians: Object.fromEntries(metrics.map(k => [k, median(runs.map(r => r[k]))])), samples: runs }));
fs.writeFileSync(path.join(directory, 'summary.json'), JSON.stringify(summary, null, 2));
fs.writeFileSync(path.join(directory, 'medians.csv'), ['page,profile,runs,' + metrics.join(','), ...summary.map(s => `${new URL(s.url).pathname},${s.key.endsWith('desktop') ? 'desktop' : 'mobile'},${s.runs},${metrics.map(k => s.medians[k]).join(',')}`)].join('\n') + '\n');
console.log(JSON.stringify(summary.map(({key,runs,medians}) => ({key,runs,...medians})),null,2));
