import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import routes from './audit-routes.cjs';

const base = process.env.AUDIT_BASE || 'http://localhost:3100';
const results = [];
const titles = new Set();
for (const page of routes.filter(p => p.slug.startsWith('engineers/'))) {
  for (const locale of ['en', 'ko']) {
    const path = `${locale === 'ko' ? '/ko' : ''}/${page.slug}/`;
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    assert.ok(title && !titles.has(title), `Unique title: ${path}`);
    titles.add(title);
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1, path);
    assert.ok(html.includes(`rel="canonical" href="https://onsiteitdesk.com${path}"`), `Canonical: ${path}`);
    for (const lang of ['en', 'ko', 'x-default']) assert.ok(html.includes(`hrefLang="${lang}"`), `Alternate ${lang}: ${path}`);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1] || '{}')['@graph'];
    const profile = graph.find(n => n['@type'] === 'ProfilePage');
    const person = graph.find(n => n['@type'] === 'Person');
    assert.ok(profile && person && profile.mainEntity['@id'] === person['@id'], `Main person: ${path}`);
    assert.ok(!person.aggregateRating, `No unverified rating: ${path}`);
    assert.ok(person.knowsAbout.length && person.knowsLanguage.length, `Approved skills/languages: ${path}`);
    assert.ok(html.includes(`preferredEngineer=${page.slug.split('/')[1]}`), `Booking identity: ${path}`);
    assert.ok(html.includes('name="robots" content="noindex, follow"'), `Local preview remains noindex: ${path}`);
    assert.equal((await fetch(base + new URL(person.image).pathname)).status, 200, `Portrait: ${path}`);
    results.push({ path, status: response.status, title, person: person.name, canonical: 'pass', hreflang: 'pass', booking: 'pass', localNoindex: 'pass' });
  }
}
assert.equal(results.length, 20);
for (const prefix of ['', '/ko']) {
  const response = await fetch(`${base}${prefix}/engineers/`);
  assert.equal(response.status, 200, 'Directory');
  const html = await response.text();
  for (const page of routes.filter(p => p.slug.startsWith('engineers/'))) {
    assert.ok(html.includes(`${prefix}/${page.slug}/`), `Directory discovers ${page.slug}`);
  }
}
assert.equal((await fetch(`${base}/engineers/not-a-published-engineer/`)).status, 404);
const home = await (await fetch(base)).text();
assert.ok(home.includes('/engineers/oit-f8b2a288be87/'), 'Homepage has crawlable profile links');
await fs.writeFile('verification/seo-2026-12-15/engineer-pages.json', JSON.stringify({ checkedAt: new Date().toISOString(), results, unknownProfileStatus: 404 }, null, 2));
console.log('PASS: 20 bilingual engineer pages and 2 directories; unique titles, H1, canonicals, hreflang, ProfilePage/Person, portrait delivery, booking identity, local noindex, unknown-profile 404 and homepage/directory discovery.');
