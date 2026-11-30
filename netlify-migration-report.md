# Netlify migration report

Prepared 30 November 2026. Repository: https://github.com/Malang43/korea-it-services-website, branch `main`.

## Deployment status

Source is prepared for GitHub import into Netlify Free. No Netlify project, hosting purchase, DNS change, email activation or indexing activation has been performed. Existing Vercel compatibility and project are retained. Actual adapter deployment, CDN behavior and Netlify runtime headers require verification on the first Netlify deploy; a local Next.js build cannot establish those results.

## Exact dashboard settings

1. Select **Add new project / Import an existing project**, choose GitHub, authorize access to `Malang43/korea-it-services-website`, and select branch `main`.
2. Use the Free plan. Framework: **Next.js**. Base directory: repository root (leave blank). Package directory: leave blank. Build command: `npm run build`. Publish directory: `.next`. Functions directory: leave unset; the adapter manages it. Do not use `out`, a static export, or an SPA catch-all rewrite.
3. Node: **24**, pinned in `.node-version`. The local verification runtime is Node 24.21.0. Leave `NODE_ENV` unset; Netlify/Next configure production mode. Use the committed npm lockfile; no additional package manager or manually installed adapter is required.
4. Choose a project name before the first build if the import UI permits. Suggested name: `koreatech-services` (availability is not verified). Its URL would be `https://koreatech-services.netlify.app`. **Set NEXT_PUBLIC_SITE_URL to the actual assigned HTTPS origin**, without a path, query, fragment or credentials. If that name is unavailable, use the exact generated `<project-name>.netlify.app` hostname instead. Do not enter the angle-bracket placeholder literally. If Netlify starts a build before the hostname/environment is configured, let the URL guard fail and configure the correct origin before retrying.
5. Enter the variables below before building. Keep the Vercel project's own origin unchanged in Vercel; do not copy Netlify's origin into Vercel.
6. After one successful production deployment, for public review use **Project configuration > General > Visitor access > Project visibility > Public**, and confirm the intended production/preview scope. Verify in a signed-out browser. Noindex does not restrict public access. Free has no shared-password protection; private visibility is an alternative for account-only review.
7. Verify the hosted checklist below before moving traffic or removing anything from Vercel.

No `netlify.toml` is needed: the current automatic Next.js adapter provides routing, functions, image CDN and caching. Avoid pinning its version. Existing Next.js headers and redirects remain in `next.config.ts`.

## Environment checklist

Apply these values to production, branch deploys and deploy previews; use **all scopes** where available so build-time metadata and runtime contact handling agree. Values beginning NEXT_PUBLIC are public build-time values. Changes require a rebuild.

| Name | Value for migration review |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The actual Netlify production HTTPS origin from step 4; for the suggested name, `https://koreatech-services.netlify.app` |
| `NODE_VERSION` | `24` (optional duplicate of committed `.node-version`; if set, keep equal) |
| `SEARCH_INDEXING_APPROVED` | `false` |
| `CONTENT_PUBLICATION_APPROVED` | `false` |
| `CONTACT_DELIVERY_ENABLED` | `false` |
| `CONTACT_PRIVACY_APPROVED` | `false` |

**Leave every other application variable in `.env.example` unset.** This includes all contact/email/phone/WhatsApp/LinkedIn fields, business/legal/address/hours/biography/coverage/payment terms, response commitments, statistics, asset overrides and COMPANY_NAME fields. Defaults already supply original Koreatech branding and reviewed assets; COMPANY_NAME is unnecessary.

Leave `CONTACT_PROVIDER`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `RESEND_API_KEY`, `CONTACT_TOKEN_SECRET`, `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` unset. They are unnecessary for disabled delivery. No email or Redis account needs creating. Do not set platform-owned `NETLIFY`, `CONTEXT`, `VERCEL` or `VERCEL_ENV` manually. Do not set `NETLIFY_NEXT_PLUGIN_SKIP`, install a legacy runtime, or configure Netlify Forms for this existing custom form.

The code additionally hard-locks `publicIndexing=false` and forces `CONTACT_DELIVERY_ENABLED=false` at both contact route entry points, so inherited launch flags cannot activate publication or mail.

## Compatibility, SEO and security review

- Next.js 16.4.6 App Router, server components and static generation are retained. All 70 content routes and social image routes prerender; only `/api/contact/` remains dynamic. No server actions, database, middleware, periodic regeneration or calculator API has been introduced.
- Production URL validation now applies to any production build, including Netlify; hosted metadata cannot silently fall back to localhost. HTTP, credentials, paths, fragments and queries remain rejected for hosted origins. Local `next dev` retains localhost support.
- Preview indexing checks recognize Netlify `CONTEXT` alongside Vercel preview environments. The migration noindex lock is stronger than either flag.
- Contact origin fallback is confined to local development. Platform-specific abuse-control identity uses Netlify's client-connection IP header or Vercel's forwarded IP; absent/invalid hosted IPs fail closed instead of silently sharing a localhost bucket. Before any future email activation, verify trusted header replacement and rate limiting on the actual host; mail stays disabled in this migration.
- Canonicals, en/ko/x-default hreflang, Open Graph/Twitter images and JSON-LD derive from the explicit origin and shared route registry. Home metadata now selects the home route by slug, independent of registry ordering.
- Existing FAQ/AEO copy and page graphs remain. Service JSON-LD identifies South Korea as the country served, without invented city offices, reviews, offers or numeric prices. Sitemap remains intentionally empty; robots allows page crawling so noindex can be read and omits sitemap advertising during review.
- Security headers, HSTS on HTTPS origins, CSP, nosniff, frame denial, referrer and permissions policies remain. Existing bilingual permanent redirects and 404 handling remain. No catch-all redirect masks API or missing routes.
- New `/pricing/` and `/ko/pricing/` are included in navigation, footer, language switching, static parameters and social images. The new Korean PNG is local original typography.

## Free-plan performance

Six reviewed WebP photographs remain small (largest 224,070 bytes), responsive through `next/image`, with nonhero images lazy loaded. Avoid recompressing the already redacted source assets unnecessarily. Keep WebP as the Next.js format to limit encoding work and duplicate variants; AVIF was reviewed but not forced. Netlify Image CDN negotiates optimized formats. Optimized-image minimum TTL is now one day for Vercel/local behavior; Netlify's adapter/CDN controls its own caching and must be checked after deployment. Change an asset filename when replacing sensitive imagery rather than relying on cache eviction.

The nationwide graphic is inline SVG with no map SDK, tiles or network calls. The estimate builder calculates entirely in the browser and only downloads/copies local text. Existing server-rendered content and static social images stay prerendered. Fonts remain self-hosted with swap; the small Korean subset was regenerated to include the new copy, preventing it from unnecessarily pulling the full 2 MB fallback. Existing reduced-motion styling is retained. No analytics, polling, exchange-rate requests or remote fonts were added.

Netlify currently documents **300 Free credits/month**, a hard limit and no automatic recharge. Successful production publishes consume **15 credits**; web traffic and compute also consume credits, so 300 credits is not a 20-deployment budget in practice. Review **Usage & billing** in the team dashboard before and after the initial deployment and monitor deploys, bandwidth, requests and compute through the billing cycle. Keep the Free plan; batch changes, avoid repeated main pushes, use previews for review, and disable unnecessary branch builds/AI agents. At the hard limit projects may pause; no upgrade or credit purchase is authorized here.

## First hosted verification and domain change later

Verify `/`, `/ko/`, both pricing routes, representative service/project/contact routes, all navigation and language pairs at desktop/tablet/mobile sizes; inspect noindex meta and X-Robots-Tag, canonical/hreflang/JSON-LD origin, social image PNGs, image optimization, security headers, legacy 308 redirects, true 404s, empty sitemap and disabled contact GET/POST. Confirm calculator changes generate no API requests. Netlify's global-not-found experimental behavior and actual adapter output remain host smoke-test items. Keep Vercel until this passes.

Later, after domain ownership and the intended hostname are approved: add the custom domain in Domain management, use the exact DNS records Netlify supplies, wait for TLS, select the primary hostname and verify alias redirection. Change NEXT_PUBLIC_SITE_URL to that HTTPS hostname and rebuild once; verify metadata and all redirects again. Do not add DNS records or delete Vercel during this preparation. Indexing and mail remain disabled even after a domain change.

## Verification record

Final local verification on Node 24.21.0:

| Check | Result |
| --- | --- |
| `npm.cmd run lint` | Pass, zero warnings |
| `npx.cmd tsc --noEmit` | Pass |
| `npm.cmd run build` | Pass, 145 generated outputs; all 70 content routes prerendered |
| `node scripts/verify-pricing.mjs` | Pass: arithmetic, unknown rates/charges, limits, negative configuration, production origins and indexing gates |
| Browser route checks | 70/70 pass, each at 1440px desktop, 768px tablet and 390px mobile; 210 layout checks without horizontal overflow |
| Metadata and security | All content routes: canonical, en/ko/x-default, noindex meta/header, CSP, document language, one H1 and parseable JSON-LD pass |
| Pricing interactions, English and Korean | Pass: selections, quantities, invalid-input blocking, unknown total, clipboard, text download, equivalent language switch and mobile menu |
| Pricing automated accessibility | Zero WCAG 2 A/AA and 2.1 AA axe violations in both languages; this is not a complete manual accessibility certification |
| Resource checks | 20 legacy permanent redirects pass; true 404, empty sitemap, disabled GET and POST contact responses, and both pricing social PNG endpoints pass |

The first build identified a missing new Korean pricing social PNG; it was created and the final build passed. The route check identified home metadata relying on registry position; both homepages now select by slug, and the final sweep passed. Korean pricing metadata and navigation were reviewed for proper localized text. Desktop/mobile screenshots and exported estimates were inspected. Browser evidence is local-only under `verification/netlify-migration/` and excluded from Git for privacy.

Security/privacy review: only application changes, the licensed font subset, original social artwork, a synthetic-fixture test and these reports are included. No private photographs, screenshots, environment secrets, contact details, credentials or local verification exports are committed. Remote `main` was checked before committing; no force push is used.

Git commit subject: `Prepare Netlify migration and nationwide Korea service pricing`. This report is included in that commit; obtain its full identity with `git log -1 --format=%H -- netlify-migration-report.md`. The final handoff supplies the literal hash after the authorized push, avoiding a self-referential commit hash inside its own content.

## Official references reviewed

- [Next.js on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) — App Router, server components, route handlers, images, automatic adapter, caching and limitations.
- [Manage dependencies](https://docs.netlify.com/build/configure-builds/manage-dependencies/) and [environment variables](https://docs.netlify.com/build/configure-builds/environment-variables/) — Node version precedence and build configuration.
- [Credit-based plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/) and [how credits work](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) — credit allowance, charging and hard limit.
- [Project visibility](https://docs.netlify.com/manage/security/secure-access-to-sites/project-visibility/) — public review access.
- Installed Next.js guides under `node_modules/next/dist/docs/01-app/`: server/client components, deploying, images and image API reference. The installed guide notes Netlify's integration is separate from the Next.js verified Adapter API; actual hosted smoke testing remains necessary.
