import fs from 'node:fs';
import routes from './audit-routes.cjs';
const base = process.env.AUDIT_BASE || 'https://onsiteitdesk.com';
const out = process.env.AUDIT_OUTPUT || 'verification/performance-2026-12-08/production';
fs.mkdirSync(out, { recursive: true });
const results = [];
for (const locale of ['en', 'ko']) for (const { slug } of routes) {
  const route = `${locale === 'ko' ? '/ko' : ''}/${slug ? slug + '/' : ''}`;
  try {
    const response = await fetch(base + route, { signal: AbortSignal.timeout(30000) });
    const html = await response.text();
    fs.writeFileSync(`${out}/html-${locale}-${slug.replaceAll('/', '--') || 'home'}.html`, html);
    results.push({ route, status: response.status, url: response.url, build: html.match(/name="build-commit" content="([^"]+)/)?.[1], title: html.match(/<title>(.*?)<\/title>/s)?.[1], canonical: html.match(/rel="canonical" href="([^"]+)/)?.[1], robots: html.match(/name="robots" content="([^"]+)/)?.[1], xRobots: response.headers.get('x-robots-tag'), cache: Object.fromEntries(['age', 'cache-control', 'cache-status', 'etag', 'server', 'x-nf-request-id'].map(k => [k, response.headers.get(k)])), headings: [...html.matchAll(/<(h[123])\b[^>]*>(.*?)<\/\1>/gs)].map(m => ({ level: m[1], text: m[2].replace(/<[^>]*>/g, '').replaceAll('<!-- -->','') })), staleDelivery: /enquiry delivery remains disabled|requests? (?:are not|not) (?:sent|send)|요청을 전송하지 않습니다/i.test(html) });
  } catch (error) { results.push({ route, error: error.message }); }
}
const variants = [];
for (const url of ['http://onsiteitdesk.com/', 'https://www.onsiteitdesk.com/', 'https://onsiteitdesk.com/']) {
  try {
    const r = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(30000) });
    variants.push({ url, status: r.status, location: r.headers.get('location') });
  } catch (error) { variants.push({ url, error: error.message }); }
}
fs.writeFileSync(`${out}/html-audit.json`, JSON.stringify({ base, checkedAt: new Date().toISOString(), results, variants }, null, 2));
console.log(JSON.stringify({ total: results.length, failures: results.filter(r => r.status !== 200 || r.headings?.filter(h => h.level === 'h1').length !== 1 || r.staleDelivery), builds: [...new Set(results.map(r => r.build))], variants }));
