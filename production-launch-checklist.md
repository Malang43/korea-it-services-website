# Production launch and domain migration checklist

Current Stage 10 review deployment: the owner authorized the approved asset/performance commit and push to the existing main branch, whose GitHub integration deploys to Vercel. This does not authorize indexing, business-content publication, QR/PDF activation or real email. Historical Stage 6 checklist details below remain subject to those separate approvals.

## Blocking approvals and inputs

- [ ] Complete `business-information-required.md`: identity, contact destinations, coverage, commercial commitments, credentials and bilingual wording.
- [ ] Supply authorized project images, portrait, logo/favicon, QR and final PDFs from `asset-inventory.md`; review genuine image cropping and metadata. Approve case publication/client permission and final legal policy.
- [ ] Approve the initial Vercel HTTPS origin. Set `NEXT_PUBLIC_SITE_URL` to that exact origin, never kurotech.io unless separately owned/authorized and genuinely intended. No per-page URL edits are required.
- [ ] Approve provider, sender domain, recipient, rate store and actual privacy/retention handling. Add secrets in Vercel server-only environment variables and explicitly authorize genuine delivery tests. Test rejection, timeout, rate behavior, inbox/bounce handling and actual Vercel IP trust before enabling contact delivery.
- [ ] Review final performance/accessibility evidence; repeat after real images and approved copy. Complete human screen-reader, zoom, touch, Safari/iOS and real-device checks. Field INP is unavailable locally.

## VS Code → GitHub → Vercel, after separate authorization

- [ ] Review files and secrets before committing/pushing the existing repository. Keep the lockfile and ignores. Local comparisons, business-approval worksheets, reference screenshots and verification artifacts remain excluded; do not delete local evidence.
- [ ] Connect the approved GitHub repository to Vercel using the existing Next.js preset/project root and compatible Node version. Do not create a second app or use a static export for the Node contact endpoint.
- [ ] Keep both indexing flags false initially. Set environment scope deliberately; preview/development always stay noindex even if approvals were copied. Configure deployment protection if drafts must be private.
- [ ] Deploy only when separately authorized. Review logs without exposing enquiry bodies/secrets. Verify all routes, social images, font preloads/fallbacks, form readiness, API timeout limits, headers, 404s and trailing-slash redirects over HTTPS.
- [ ] Before launch, rerun dependency audit, production build and live browser/SEO checks. Confirm no draft placeholders remain and real documents/assets are approved.
- [ ] Only after explicit publication approval set `CONTENT_PUBLICATION_APPROVED=true` and `SEARCH_INDEXING_APPROVED=true` for production and rebuild. The HTTPS origin and production environment must also pass the guard. Current values remain false. Verify 30-URL sitemap, robots discovery and absence of noindex on eligible production pages; preview and 404s must remain noindex.
- [ ] Follow `search-engine-submission-guide.md` using owner accounts; no submission is automatic.

## Later custom-domain migration

1. Verify domain ownership, DNS, Vercel domain attachment and TLS; select a single canonical host (www or apex). Do not redirect until the new host serves the correct routes.
2. Update the one `NEXT_PUBLIC_SITE_URL` setting and rebuild. This updates canonical, reciprocal hreflang, x-default, OG URLs, JSON-LD identifiers and sitemap origins together. Recheck all 30 pages and social images.
3. Implement host-level permanent redirects (301/308) from the old public host and alternate host to the new canonical host, preserving pathname, query and existing trailing-slash behavior. Do not redirect assets or the new host back to itself; test no loops or multi-hop chains. No unknown-domain redirect is implemented now.
4. Update sender/domain configuration, endpoint allowed origin, QR, PDFs, social profiles and any absolute links where relevant. Keep API origins exact. Review cookies, CSP and integration callbacks if later introduced.
5. Add/verify the new Google/Bing properties, submit the new sitemap, inspect both locales and follow the current search-console change-of-address procedure if applicable to that move. Retain old-domain redirects and ownership long enough for users and engines to migrate.
6. Monitor crawl/index coverage, selected canonicals, hreflang, traffic and delivery. Do not canonicalize Korean pages to English or retain mixed old/new schema IDs.

Outstanding measured findings and test limits are in the Stage 6 report. Stage 10 separately authorizes the review commit/push and automatic Vercel deployment. Indexing, real email and pending business publication remain unauthorized.
