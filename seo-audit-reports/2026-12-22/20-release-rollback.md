# Consolidated local release and rollback checklist

Audit: 22 December 2026. Public HTTP/search observations are evidence, not Google ranking or index-inclusion proof. Search location and underlying engine are undisclosed; query language is explicit. Verified findings, hypotheses, unavailable data, implemented work and outstanding work are separated below. Production accounts, data and configuration were not modified.

## Release boundary

No push or production deployment is authorized. Local preparation only. Preserve unrelated untracked reports/patches. Review the scoped source patch and report manifest. The release changes existing URLs; no redirect, DNS, environment-variable or production-data migration is required.

## Before approval

1. Confirm lint, type-check, production build, local HTML/schema/link verification, 20 profile metadata checks, price/request tests and browser checks. Review failures and limitations in report 18 and completion evidence.
2. Review the before/after metadata, Smart Hands scope and Korean copy; confirm no availability/qualification claims were added.
3. Review the consolidated patch and all intended files. Prepare one local commit containing only scoped work; do not include prior user reports or credentials.
4. Confirm the existing Netlify production indexing and publication approvals remain configured; do not copy disabled local preview flags to production. Preserve the stored daily-then-Tue/Fri publication schedule.
5. Obtain explicit consolidated release approval before push/deploy.

## After approval only

Push the reviewed commit through the established repository flow. Let the existing Netlify workflow build. Verify actual served commit, homepage and key service HTML, canonical/alternates, index/follow policy, sitemap, 20 profiles, booking/calculator UI, blog/feed and security headers. Do not submit real enquiries for testing. Inspect GSC only using authorized access; request indexing for materially changed URLs when appropriate.

## Rollback

Record the pre-release Git revision and Netlify deployment ID before deployment. If the release fails, restore the prior Netlify deployment and verify served HTML/booking/publication behavior. Revert the scoped SEO commit through a new reviewable commit if source rollback is needed. Never use a broad reset or overwrite unrelated work. No database rollback is required because this change contains no data migration. Preserve DNS, Zoho, Supabase and environment configuration.
