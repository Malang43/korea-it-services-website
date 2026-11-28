# Koreatech Services

Bilingual enterprise IT infrastructure and onsite engineering website for South Korea. Built in the existing Next.js 16.4.6 / React 19 / TypeScript / Tailwind App Router project.

## Development and verification

Use Node >=20.9, `npm ci`, then `npm run dev`. Read installed Next.js guidance under node_modules/next/dist/docs before framework changes. Required checks: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

There are 34 pages per language, defined in src/lib/routes.ts. English uses `/`; Korean equivalents use `/ko/`. Original localized service and experience content is in src/content/koreatech.ts. Server rendering is in src/components/koreatech/website.tsx; interactive navigation/gallery are isolated in interactions.tsx. Styling is in src/app/koreatech.css. The established language root layouts and self-hosted fonts are retained.

## Review deployment

Canonical origin: https://korea-it-services-website-4dav.vercel.app/
Repository: https://github.com/Malang43/korea-it-services-website.git — main.

Hosted builds require explicit HTTPS NEXT_PUBLIC_SITE_URL. The existing Vercel GitHub integration publishes authorized main pushes. No paid service or alternate hosting project is required.

This review enforces noindex and empty sitemap regardless of inherited launch flags. Contact API forces delivery disabled regardless of inherited email configuration. Do not remove those controls as part of routine deployment. Business contact channels and verified legal information remain unconfigured. Never use personal or prior-company details. Departmental email fields are prepared in business-config.ts and .env.example.

## Assets and claims

Only original Koreatech branding, six sanitized owner-provided engineering WebPs, licensed fonts, original social artwork and Natural Earth public-domain map data ship. See ASSET_LICENSES.md and public/licenses/koreatech-publication-assets.json. Originals under /images/ remain local and ignored. Former public assets and historical reports are preserved locally under verification, excluded from Git. No source photograph, CV, private work record or screenshot should be committed.

Experience cases describe previous professional engineering assignments, not contracts of the new company. Technology names imply no certification or partnership. No customer logos, testimonials, company statistics or unsupported guarantees are published.

Local redesign reports and browser/Lighthouse evidence are stored in verification/koreatech-redesign and the named ignored report files. Git checkpoint: checkpoint/approved-before-koreatech-redesign. Existing historical audit documents describe earlier stages and are not current redesign verification.
