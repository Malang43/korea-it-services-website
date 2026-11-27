# Bilingual Korea IT services website

Existing Next.js App Router application with 15 English pages and 15 Korean equivalents. All page-specific layouts are implemented. Publication still requires approved business facts, assets and live service configuration. **Noindex is enabled and real enquiry delivery is disabled.** The requested initial commit message does not override those launch blockers.

## Run locally

Use Node.js >=20.9 (tested with Node 24) and the committed lockfile:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:3000/ or http://localhost:3000/ko/. Production checks:

```powershell
npm.cmd run lint
npx.cmd tsc --noEmit
npm.cmd run build
npm.cmd run start
```

Next.js 16, React, TypeScript, Tailwind CSS 4 and Lucide are already configured. Tailwind uses CSS-first `@theme inline` in src/app/globals.css and postcss.config.mjs; no legacy tailwind.config.js is required. Read AGENTS.md and the installed Next guides before framework changes.

## Architecture

- src/app/(en) and src/app/(ko)/ko: separate root documents with initial HTML language, homepage and 14 allowlisted interiors each.
- src/lib/routes.ts: page registry, navigation and language counterparts. Korean URLs begin /ko/; /korea-it-desk/ is English. Trailing slashes are canonical; unknown routes have a custom 404.
- src/components: server-rendered pages and small client islands for mobile navigation, forms and print. Language switching preserves the equivalent page.
- src/lib/business-config.ts and site-config.ts: validated centralized business/origin/asset settings. Metadata and connected JSON-LD use the configured origin.
- src/lib/indexing.ts: fail-closed publication policy shared by metadata, headers and sitemap.
- src/app/api/contact/route.ts: gated Node endpoint with input validation, signed challenge, honeypot, durable rate-store requirement and optional email adapter. No paid service or credential is required to build while delivery is disabled.

English routes: home, field-services, vendors, korea-it-desk, decommissioning, gpu-data-center-deployment, work, three work detail cases, about, contact, capability-statement, ai-engineering and privacy. Korean mirrors each under /ko/. Source-inspired cases retain pending attribution; company identity, case rights and final privacy/document approval remain unresolved.

## Configuration and deployment preparation

Copy .env.example to .env.local only when approved values exist. Never commit private values. Public business fields are intentionally displayed; delivery credentials stay server-only.

NEXT_PUBLIC_SITE_URL is the single authoritative canonical origin. Local review defaults to localhost. **Vercel builds fail unless an explicit HTTPS non-loopback origin is supplied**, preventing accidental localhost deployment metadata. Set the approved initial Vercel-provided HTTPS origin before a hosted build and rebuild. Never substitute the reference domain. Later domain migration changes this setting and host redirects, not every page.

Keep these values false during the first deployment:

```dotenv
SEARCH_INDEXING_APPROVED=false
CONTENT_PUBLICATION_APPROVED=false
CONTACT_DELIVERY_ENABLED=false
CONTACT_PRIVACY_APPROVED=false
```

Preview/development always remains noindex. Production indexing additionally requires both explicit approval flags, a production build and valid HTTPS origin. The sitemap intentionally stays empty until approved. Noindex is not access control; protect private previews through hosting settings.

When deployment is separately authorized: use Vercel's Next.js preset, repository root '.', npm ci, npm run build and default output. Keep the Node runtime; do not static-export the contact endpoint. Scope environment variables deliberately. No GitHub push authorizes paid services, real email, indexing or deployment.

Read [environment setup](environment-setup.md), [production/domain migration checklist](production-launch-checklist.md), [business information required](business-information-required.md), [asset inventory](asset-inventory.md), [security audit](security-audit.md) and [search submission guide](search-engine-submission-guide.md).

## Assets and evidence

[ASSET_LICENSES.md](ASSET_LICENSES.md) records licensed OFL fonts and renamed derivatives, public-domain Natural Earth geography and project-generated typographic social cards. The owner authorized original asset reuse in Stage 9: nine project photographs, one portrait and the logo/browser icons now ship locally. QR/PDF files remain private review evidence until their business details are approved. The default display name is the approved presentation, not a verified legal identity. Supply approved company imagery and factual bilingual copy before publication.

Committed font/map assets require no Python tools during npm builds. scripts/subset-font.py and subset-korean-font.py require temporary fonttools/Brotli to regenerate; Korean has a complete unicode-range fallback. The map generator requires a separately downloaded public-domain raw input; see provenance. Preserve notices and regenerate social art if branding changes.

Original reference screenshots/content, historical stage reports, raw verification/PDF/browser evidence, private environment files, logs, profiles, dependencies and build caches stay local and Git-ignored. The previous README is preserved in local verification/stage-7/. Independent deployment audits are included; their raw evidence links may be unavailable in a fresh clone. Those reports describe local lab tests, not field Core Web Vitals, exhaustive WCAG conformance or genuine delivery. Remaining performance, human accessibility, asset, identity and privacy reviews are launch blockers.
