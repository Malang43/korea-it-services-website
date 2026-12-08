/* eslint-disable @typescript-eslint/no-require-imports -- Browser-only inspection of prerendered build artifacts; no HTTP server. */
const fs = require('node:fs');
const path = require('node:path');
module.exports = async function staticBuild(page, base) {
  await page.route(`${base}/**`, async route => {
    const request = route.request(), url = new URL(request.url());
    if (request.method() !== 'GET') return route.abort();
    if (url.pathname === '/api/contact/') return route.fulfill({ json: { enabled: false } });
    let file;
    if (url.pathname.startsWith('/_next/static/')) file = path.join('.next/static', url.pathname.slice('/_next/static/'.length));
    else if (url.pathname === '/_next/image/') file = path.join('public', url.searchParams.get('url') || '');
    else if (/\.(?:svg|webp|png|ico|woff2)$/.test(url.pathname)) file = path.join('public', url.pathname);
    else file = path.join('.next/server/app', url.pathname === '/' ? 'index.html' : url.pathname.replace(/\/$/, '') + '.html');
    const resolved = path.resolve(file);
    if (![path.resolve('.next') + path.sep, path.resolve('public') + path.sep].some(root => resolved.startsWith(root))) return route.abort();
    if (!fs.existsSync(resolved)) return route.fulfill({ status: 404, body: 'Build artifact not found' });
    const mime = { '.js': 'application/javascript', '.css': 'text/css', '.html': 'text/html', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.ico': 'image/x-icon' };
    return route.fulfill({ path: resolved, contentType: mime[path.extname(resolved)] || 'application/octet-stream' });
  });
};
