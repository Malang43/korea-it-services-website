> Superseded for current scheduling/release authorization by [the daily launch strategy](final-blog-publishing-strategy.md) and [the owner-review calendar](daily-30-day-editorial-calendar.md). This file is retained as historical evidence. No deployment or activation is authorized by this older document.

﻿# Authorized consolidated production release

Owner approval covers the completed website, all thirty revised bilingual articles, editorial approval, production configuration and one Git commit/push/deployment. No further general approval is required.

The final schedule is Tuesday and Friday at 09:00 Asia/Seoul, English/Korean together, thirty articles over fifteen two-slot weeks. Introduction to Onsite IT Desk is first. Dates will be calculated from the authenticated successful production deployment timestamp and recorded in the local final report.

Production readiness verified on 17 December 2026:

- Netlify CLI is authenticated using Windows keychain and linked to site dcf1d11f-e872-46a6-84b4-0c68b9e720e6, custom domain onsiteitdesk.com, existing GitHub repository and main branch.
- Authenticated account API reports 300 included credits, zero used, no exceeded limits, automatic top-ups disabled. No purchase or plan change was made.
- Approved production CMS/indexing settings and the dedicated private administrator credential are configured. Unrelated environment variables, including email/business settings, are unchanged. Domain, DNS and verification settings were not modified.
- Production Supabase was checked read-only: revision 27, thirty paired drafts, empty public projection, and genuine anonymous permission denials (42501). Import and scheduling will use the protected HTTPS administrator API after deployment.
- Production build/TypeScript and lint passed; production dependency audit found zero vulnerabilities. Credential scan found no exposed values. Browser acceptance, accessibility, responsive layouts, CMS/privacy, SEO and scheduling checks passed as recorded in local verification evidence.
- Article publication uses request-time eligibility and no-store Supabase reads. The timed same-build test confirmed paired publication, listing/feed updates and future-content privacy without another deployment.

The single consolidated Git push will trigger the existing production build. After authenticated readiness, the activation helper will reconcile the thirty existing identities, replace revised drafts without duplicates, approve/schedule all pairs and verify the exact deployment-anchored calendar. Actual deployment and CMS activation results belong in the final production verification report; this document records pre-push readiness.

Administrator secret is stored outside Git at C:\Users\Malang43\.codex\secrets\onsiteitdesk-production-admin.env with restricted permissions. It has not been printed or added to client code. Local evidence, raw article sources and credentials remain excluded from Git and deployment traces.
