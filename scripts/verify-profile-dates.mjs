import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadTypeScript } from './test-loader.mjs';
import routes from './audit-routes.cjs';

const { profileDates, isProfileDateTime } = loadTypeScript('src/lib/profile-dates.ts');
for (const value of ['', '2026-12-17', '2026-12-17T12:30:00', '2026-02-30T12:30:00Z', 'garbage', '2026-12-17T24:00:00Z']) {
  assert.equal(isProfileDateTime(value), false, value);
  assert.deepEqual(profileDates({ dateCreated: value, dateModified: value }), {});
}
for (const value of ['2026-12-17T12:30:00Z', '2026-12-17T12:30:00+09:00', '2024-02-29T12:30:00.123-05:00']) {
  assert.equal(isProfileDateTime(value), true, value);
  assert.deepEqual(profileDates({ dateModified: value }), { dateModified: value });
}
assert.deepEqual(profileDates(), {});
assert.deepEqual(profileDates({ dateCreated: '2026-12-18T00:00:00Z', dateModified: '2026-12-17T00:00:00Z' }), { dateCreated: '2026-12-18T00:00:00Z' });

const base = process.env.AUDIT_BASE || 'http://localhost:3100';
const baseline = process.argv.includes('--baseline');
const results = [];
const snapshots = [];
for (const route of routes.filter(p => p.slug.startsWith('engineers/'))) {
  for (const locale of ['en', 'ko']) {
    const path = `${locale === 'ko' ? '/ko' : ''}/${route.slug}/`;
    const response = await fetch(base + path, { signal: AbortSignal.timeout(30000) });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const nodes = [];
    for (const match of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
      const data = JSON.parse(match[1]);
      nodes.push(...(data['@graph'] || [data]));
    }
    const profiles = nodes.filter(n => n['@type'] === 'ProfilePage');
    assert.equal(profiles.length, 1, path);
    const profile = profiles[0];
    const person = nodes.find(n => n['@id'] === profile.mainEntity?.['@id']);
    assert.equal(person?.['@type'], 'Person', path);
    assert.ok(person.name?.trim(), path);
    assert.equal(profile.url, 'https://onsiteitdesk.com' + path);
    assert.equal(profile.inLanguage, locale);
    assert.ok(html.includes(`preferredEngineer=${route.slug.split('/')[1]}`), path);
    assert.ok(html.includes(`rel="canonical" href="https://onsiteitdesk.com${path}"`), path);
    const dates = [];
    function inspect(value) {
      if (!value || typeof value !== 'object') return;
      for (const [key, child] of Object.entries(value)) {
        if (/^date(Created|Modified|Published)$/.test(key)) {
          dates.push({ field: key, value: child, valid: typeof child === 'string' && isProfileDateTime(child) });
          if (!baseline) assert.ok(typeof child === 'string' && isProfileDateTime(child), `${path}: ${key}=${child}`);
        }
        inspect(child);
      }
    }
    inspect(nodes);
    if (!baseline) {
      assert.ok(!('dateModified' in profile), 'No verified profile modification timestamp exists');
      assert.ok(!('dateCreated' in profile), 'No verified profile creation timestamp exists');
    }
    const cleanNodes = structuredClone(nodes);
    for (const node of cleanNodes) if (node['@type'] === 'ProfilePage') { delete node.dateModified; delete node.dateCreated; }
    const content = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!baseline && base.startsWith('https:')) {
      assert.ok(!/noindex/i.test(response.headers.get('x-robots-tag') || ''), path);
      assert.ok(!/<meta name="robots" content="[^"]*noindex/i.test(html), path);
    }
    snapshots.push({ path, nodes: cleanNodes, content });
    results.push({ path, status: 200, name: person.name, dates, mainEntity: 'pass', canonical: 'pass', booking: 'pass', commit: html.match(/name="build-commit" content="([^"]*)"/)?.[1] });
  }
}
assert.equal(results.length, 20);
fs.mkdirSync('verification/profile-dates', { recursive: true });
if (baseline) fs.writeFileSync('verification/profile-dates/baseline.json', JSON.stringify(snapshots));
else if (base.startsWith('https:') && fs.existsSync('verification/profile-dates/baseline.json')) assert.deepEqual(snapshots, JSON.parse(fs.readFileSync('verification/profile-dates/baseline.json')), 'Profile HTML content and non-date JSON-LD preserved');
fs.writeFileSync(`verification/profile-dates/${baseline ? 'before' : base.startsWith('https:') ? 'production' : 'local'}.json`, JSON.stringify({ base, checkedAt: new Date().toISOString(), results }, null, 2));
console.log(`PASS: ${results.length} rendered profiles; ${baseline ? 'baseline captured' : 'date rules, mainEntity/Person/name, canonical, locale, booking and preservation checks'}.`);
