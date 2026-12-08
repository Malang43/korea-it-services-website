// Read-only production release verification; never submits enquiries.
import fs from 'node:fs';
import pages from './audit-routes.cjs';
const base = process.env.AUDIT_BASE || 'https://onsiteitdesk.com';
const out = process.env.AUDIT_OUTPUT || 'verification/performance-post-deploy';
const expected = process.env.EXPECTED_COMMIT;
fs.mkdirSync(out, { recursive: true });
const results = [];
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1].toLowerCase(), m[2]]));
for (const locale of ['en', 'ko']) for (const { slug } of pages) {
  const route = `${locale === 'ko' ? '/ko' : ''}/${slug ? slug + '/' : ''}`;
  const errors = [];
  try {
    const response = await fetch(base + route, { signal: AbortSignal.timeout(30000) });
    const html = await response.text();
    fs.writeFileSync(`${out}/html-${locale}-${slug.replaceAll('/', '--') || 'home'}.html`, html);
    const meta = Object.fromEntries([...html.matchAll(/<meta\b[^>]*>/g)].map(m => attributes(m[0])).filter(m => m.name || m.property).map(m => [m.name || m.property, m.content]));
    const links = [...html.matchAll(/<link\b[^>]*>/g)].map(m => attributes(m[0]));
    const canonical = links.find(l => l.rel === 'canonical')?.href;
    const alternates = Object.fromEntries(links.filter(l => l.rel === 'alternate' && l.hreflang).map(l => [l.hreflang, l.href]));
    const headings = [...html.matchAll(/<(h[1-6])\b[^>]*>(.*?)<\/\1>/gs)].map(m => ({ level: Number(m[1][1]), text: m[2].replace(/<br\s*\/?\s*>/g, ' ').replace(/<[^>]*>/g, '') }));
    const jumps = headings.filter((h, i) => i > 0 && h.level > headings[i - 1].level + 1);
    const language = html.match(/<html[^>]*lang="([^"]+)/)?.[1];
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    let schemas = 0;
    for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) { JSON.parse(match[1]); schemas++; }
    if (response.status !== 200) errors.push(`HTTP ${response.status}`);
    if (expected && meta['build-commit'] !== expected) errors.push('Release commit mismatch');
    if (!title || !meta.description) errors.push('Missing title/description');
    if (language !== locale) errors.push('Document language mismatch');
    if (canonical !== `https://onsiteitdesk.com${route}`) errors.push('Canonical mismatch');
    for (const lang of ['en','ko','x-default']) {
      const value = `https://onsiteitdesk.com${lang === 'ko' ? '/ko' : ''}/${slug ? slug + '/' : ''}`;
      if (alternates[lang] !== value) errors.push(`${lang} hreflang mismatch`);
    }
    if (headings.filter(h => h.level === 1).length !== 1 || jumps.length) errors.push('Heading hierarchy mismatch');
    if (!/noindex/.test(meta.robots || '') || !/noindex/.test(response.headers.get('x-robots-tag') || '')) errors.push('Missing noindex safeguard');
    if (!schemas || !meta['og:title'] || !meta['og:description'] || !meta['og:image'] || !meta['twitter:card']) errors.push('Missing structured/social metadata');
    if (meta['og:url'] !== canonical) errors.push('Open Graph URL mismatch');
    results.push({ route, status: response.status, build: meta['build-commit'], title, description: meta.description, language, canonical, alternates, headings, jumps, schemas, robots: meta.robots, xRobots: response.headers.get('x-robots-tag'), hudScript: /<script[^>]+src="[^"\n]*\/\.netlify\/scripts\/hud/.test(html), errors });
  } catch (error) { results.push({ route, errors: [error.message] }); }
  if (results.length % 20 === 0) console.log(`Verified ${results.length}/${pages.length * 2} routes`);
}
for (const key of ['title', 'description']) {
  const groups = new Map();
  for (const result of results) {
    if (!groups.has(result[key])) groups.set(result[key], []);
    groups.get(result[key]).push(result);
  }
  for (const group of groups.values()) if (group.length > 1) for (const result of group) result.errors.push(`Duplicate ${key}`);
}
const sitemapResponse = await fetch(base + '/sitemap.xml');
const sitemap = await sitemapResponse.text();
const robotsResponse = await fetch(base + '/robots.txt');
const robots = await robotsResponse.text();
const contactResponse = await fetch(base + '/api/contact/');
let contactEnabled = null;
if (contactResponse.ok) contactEnabled = (await contactResponse.json()).enabled === true;
const safeguards = { sitemapStatus: sitemapResponse.status, sitemapUrls: [...sitemap.matchAll(/<loc>/g)].length, robotsStatus: robotsResponse.status, robotsAdvertisesSitemap: /^sitemap:/im.test(robots), contactStatus: contactResponse.status, contactEnabled };
const variants = [];
for (const url of ['http://onsiteitdesk.com/', 'https://www.onsiteitdesk.com/']) {
  const response = await fetch(url, { redirect: 'manual' });
  variants.push({ url, status: response.status, location: response.headers.get('location') });
}
const failures = results.filter(r => r.errors.length);
fs.writeFileSync(`${out}/release-verification.json`, JSON.stringify({ checkedAt: new Date().toISOString(), expected, results, safeguards, variants }, null, 2));
console.log(JSON.stringify({ routes: results.length, failures, safeguards, variants, hudRoutes: results.filter(r => r.hudScript).length }));
if (failures.length || safeguards.sitemapUrls || safeguards.robotsAdvertisesSitemap || safeguards.sitemapStatus !== 200 || safeguards.robotsStatus !== 200) process.exitCode = 1;
