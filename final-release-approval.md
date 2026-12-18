> Historical workflow: current scheduling and activation instructions are in [the daily launch strategy](final-blog-publishing-strategy.md) and [the 30-day review calendar](daily-30-day-editorial-calendar.md). Older release authorizations and queue instructions below do not authorize deployment or activation of this candidate.

# Final local release handoff — 12 December 2026

Status: final visual approval and sufficient current Netlify credits confirmed by the user. One consolidated commit, one push to main and one production deployment are authorized. The readiness and verification results below describe the approved local release; production observations will be recorded separately after deployment.

The user has explicitly approved temporary retention of the existing website logo and favicon. The original official Facebook logo is unavailable. Official-logo replacement is a pending branding improvement, not a prerequisite for reviewing the current release. Do not redraw, trace or recreate it from screenshots. Existing email graphics, social previews and Organization logo remain in place until an original approved asset is supplied. The legacy email image still reads Onsite IT Support; public brand copy remains Onsite IT Desk and legal information retains Onsite IT Support.

## Review links

- [Current English website](http://localhost:3001/)
- [Current Korean website](http://localhost:3001/ko/)
- [Current branding and homepage screenshots](http://localhost:3104/)
- [Earlier service, engineer-directory, partnership and company-information evidence](http://localhost:3103/)
- [Branding verification report](branding-update-report.md)
- [Mandatory correction verification report](mandatory-final-corrections-report.md)

The branding gallery contains the current hero. The earlier correction gallery is historical evidence for the preceding correction pass and includes the previous hero.

## Preserved release scope

- Completed illustrative branded engineer hero, its exact company-name lettering, responsive WebP assets, bilingual illustrative caption and motion controls. No hero changes in this handoff.
- Header booking action, hero partnership/quotation actions, six featured services and the full eight-service directory.
- Combined engineer/pricing section, four featured cards, ten clearly labeled service-role options, filters and accessible detail dialogs. M.A. remains unpublished; fictional rating/order examples stay in the isolated local review gallery.
- L1 $39/hour, L2 $59/hour, L3 $79/hour; conditional travel capped at $79 per site visit. All requests remain subject to manual confirmation.
- Booking, quotation, partnership, equipment and decommissioning forms; international telephone inputs; bilingual email behavior; approved business information and direct verified social links.
- All 80 sitemap URLs, canonical URLs, crawler/indexing protections, search-verification files and security controls.
- Unrelated local work and the existing production release.

## Existing verification accepted for this handoff

The final branding build already passed production build, lint and TypeScript; fourteen responsive hero layouts; four homepage accessibility states; bilingual mocked booking/confirmation and real-template email previews; approved-pricing and request/email regression; twenty additional security cases; all 84 content-route SEO checks and exact preservation of all 80 sitemap URLs. The preceding correction pass also verified partnership/equipment/decommissioning success/failure paths, telephone handling, directory filters, nested focus, all service panels and 56 corrected-route layout combinations.

No application code or assets are changed by this release-preparation task. These completed regressions are not rerun unnecessarily. This handoff performs only source/asset preservation, preview availability and empty-staging/unchanged-HEAD checks. No real email is sent.

Latest measured Lighthouse medians, from the completed twelve-run branding audit:

| Language | Desktop | Mobile |
| --- | ---: | ---: |
| English | 95 | 70 |
| Korean | 80 | 64 |

Only English desktop meets the earlier requested performance target. Korean desktop and mobile targets remain unmet. Existing main-thread/layout costs remain documented; no new performance measurements or production CDN results are claimed. Final audit accessibility and best-practices scores were 100. Local SEO scores reflect intentionally retained noindex restrictions.

## Approved deployment constraints

- The user has now provided final visual approval and confirmed sufficient current Netlify credits for one production deployment.
- Create one consolidated commit and push once to main, using the existing Netlify Git integration. Do not issue an additional deployment command or trigger another build.
- Preserve unrelated local changes, the approved release, existing production Resend/Zoho settings and all security/indexing controls.
- No DNS, production-secret, hosting-plan, credit-purchase or email-delivery activation changes.

Local HEAD remains `4f34ba3f3ab30a6c90896cc38f581f552b260697`; this is the existing base release, not a new release commit. No consolidated release commit has been created. Local fingerprint evidence is in `verification/release-approval/`.
