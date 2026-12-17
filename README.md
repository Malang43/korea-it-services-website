# Onsite IT Support

Bilingual enterprise IT infrastructure and onsite engineering website for South Korea. Built in the existing Next.js 16.4.6 / React 19 / TypeScript / Tailwind App Router project.

## Development and verification

Use Node 24 (pinned in .node-version; Next.js minimum 20.9), `npm ci`, then `npm run dev`. Read installed Next.js guidance under node_modules/next/dist/docs before framework changes. Required checks: `npm run lint`, `npx tsc --noEmit`, `npm run build`. Set an explicit HTTPS NEXT_PUBLIC_SITE_URL for both production builds and next start; dynamic blog/sitemap routes validate it at runtime.

The static route registry is in src/lib/routes.ts; bilingual blog routes use the approval-gated CMS provider. English uses `/`; Korean equivalents use `/ko/`. Original localized service and experience content is in src/content/koreatech.ts. Server rendering is in src/components/koreatech/website.tsx; interactive navigation and gallery are isolated in interactions.tsx and gallery.tsx. The gallery lightbox loads on demand; the homepage booking search is a server component. Styling is in src/app/koreatech.css and src/app/refinement.css. The established language root layouts and self-hosted fonts are retained.

## Review deployment

Canonical origin: https://onsiteitdesk.com/
Repository: https://github.com/Malang43/korea-it-services-website.git — main.

Hosted builds require explicit HTTPS NEXT_PUBLIC_SITE_URL. Netlify is the primary host; Vercel is disconnected. Netlify dashboard settings and the environment checklist are in netlify-migration-report.md; see netlify-live-verification-report.md for the final live verification. Do not reconnect Vercel.

This review enforces noindex and empty sitemap regardless of inherited launch flags. Contact API forces delivery disabled regardless of inherited email configuration. Do not remove those controls as part of routine deployment. Business contact channels and verified legal information remain unconfigured. Never use personal or prior-company details. Departmental email fields are prepared in business-config.ts and .env.example.

## Assets and claims

Only original Koreatech branding, six sanitized owner-provided engineering WebPs, licensed fonts, original social artwork and Natural Earth public-domain map data ship. See ASSET_LICENSES.md and public/licenses/koreatech-publication-assets.json. Originals under /images/ remain local and ignored. Former public assets and historical reports are preserved locally under verification, excluded from Git. No source photograph, CV, private work record or screenshot should be committed.

Experience cases describe previous professional engineering assignments, not contracts of the new company. Technology names imply no certification or partnership. No customer logos, testimonials, company statistics or unsupported guarantees are published.

Local redesign reports and browser/Lighthouse evidence are stored in verification/koreatech-redesign and the named ignored report files. Git checkpoint: checkpoint/approved-before-koreatech-redesign. Existing historical audit documents describe earlier stages and are not current redesign verification.

Pricing cards and the client-side estimate builder share `src/lib/pricing.ts`. Approved standard rates are L1 USD 39, L2 USD 59 and L3 USD 79/hour. Proposed four/eight-hour half/full-day durations remain subject to final business approval. Known labour subtotals remain visible when travel or special charges are unresolved. See `pricing-update-report.md`. Run `node scripts/verify-pricing.mjs` for arithmetic, input-boundary, origin-validation and indexing-gate checks.

## Onsite IT Support request workflows

Official origin: https://onsiteitdesk.com. New bilingual booking and quotation request pages use the existing site and a shared server-only Resend endpoint. Requests require manual confirmation; production email remains approval-gated. No engineer profiles or numeric rates have been invented.

See [development report](onsite-it-support-development-report.md), [workflow report](booking-and-quotation-workflow-report.md), [email setup](transactional-email-integration-guide.md), [engineer management](engineer-profile-management-guide.md) and [production verification](netlify-production-verification-report.md). Routine checks: npm run lint, npm run typecheck, npm run build, node scripts/verify-requests.mjs and node scripts/verify-pricing.mjs. Browser harnesses use optional Playwright tooling installed in TEMP/oit-browser and a local Chromium path; adapt these paths to your machine. Captured fixtures use reserved example.test addresses and never send real emails.

## Local SEO and content release

See master-seo-audit-report.md, blog-cms-implementation-report.md, blog-automation-user-guide.md and consolidated-release-approval.md. The initial eight bilingual articles remain drafts. Supabase Free is the selected private external store with a protected local administrator interface; no account or paid service is activated. Contentful Free excludes this commercial use case under its current terms. See cms-cost-and-resource-report.md and browser-runtime-testing-instructions.md. No commit, push or deployment is authorized by this local implementation.

Final release handover: supabase-setup-and-migrations.md, daily-article-management.md and final-deployment-readiness-report.md. Protected draft-only JSON imports support7/30 records; no real CMS or final HTTP/hydration acceptance is claimed until its evidence exists.
