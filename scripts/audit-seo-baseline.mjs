import fs from 'node:fs/promises';

// Public GET requests only. This never submits URLs, changes accounts or sends email.
const origin = 'https://onsiteitdesk.com';
const output = 'verification/seo-2026-12-15';
await fs.mkdir(output, { recursive: true });
async function request(url, userAgent) {
  const response = await fetch(url, { headers: userAgent ? { 'User-Agent': userAgent } : {}, signal: AbortSignal.timeout(25000) });
  return { status: response.status, finalUrl: response.url, redirected: response.redirected, xRobots: response.headers.get('x-robots-tag'), body: await response.text() };
}
const robots = await request(`${origin}/robots.txt`);
const sitemap = await request(`${origin}/sitemap.xml`);
await fs.writeFile(`${output}/robots.txt`, robots.body);
await fs.writeFile(`${output}/sitemap.xml`, sitemap.body);
const urls = [...sitemap.body.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const results = [];
let cursor = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (cursor < urls.length) {
    const url = urls[cursor++];
    try {
      const { body, ...http } = await request(url);
      const tags = [...body.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(m => Object.fromEntries([...m[0].matchAll(/([\w:-]+)=["']([^"']*)["']/g)].map(a => [a[1].toLowerCase(), a[2]])));
      const schemas = [...body.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => { try { return { validJson: true, value: JSON.parse(m[1]) }; } catch { return { validJson: false }; } });
      results.push({ url, ...http, title: body.match(/<title>(.*?)<\/title>/s)?.[1], description: tags.find(t => t.name === 'description')?.content, canonical: tags.find(t => t.rel === 'canonical')?.href, robots: tags.find(t => t.name === 'robots')?.content, h1Count: [...body.matchAll(/<h1\b/gi)].length, hreflang: tags.filter(t => t.hreflang), schemas, imagesWithoutAlt: [...body.matchAll(/<img\b[^>]*>/gi)].filter(m => !/\balt=/.test(m[0])).length });
    } catch (error) { results.push({ url, error: error.message }); }
  }
}));
const bots = [];
for (const bot of ['OAI-SearchBot', 'Claude-SearchBot', 'Googlebot', 'Bingbot', 'PerplexityBot']) {
  try { const { body, ...http } = await request(origin + '/', bot); bots.push({ bot, ...http, hasH1: /<h1\b/i.test(body), robots: body.match(/name="robots" content="([^"]*)/)?.[1] }); }
  catch (error) { bots.push({ bot, error: error.message }); }
}
const report = { checkedAt: new Date().toISOString(), scope: 'Public sitemap crawl and simulated user-agent GETs; no authenticated indexing, crawler identity, firewall configuration or field performance verification.', robotsStatus: robots.status, sitemapStatus: sitemap.status, results, bots };
await fs.writeFile(`${output}/baseline.json`, JSON.stringify(report, null, 2));
const summary = { urls: urls.length, successful: results.filter(r => r.status === 200).length, noindex: results.filter(r => /noindex/i.test(`${r.robots} ${r.xRobots}`)).length, canonicalMismatch: results.filter(r => r.canonical !== r.url).length, h1Issues: results.filter(r => r.h1Count !== 1).length, missingDescription: results.filter(r => !r.description).length, missingHreflang: results.filter(r => !r.hreflang?.some(h => h.hreflang === 'ko') || !r.hreflang?.some(h => h.hreflang === 'en')).length, invalidJson: results.filter(r => r.schemas?.some(s => !s.validJson)).length, bots };
await fs.writeFile(`${output}/summary.json`, JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
