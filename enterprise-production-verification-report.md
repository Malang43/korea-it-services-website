# Enterprise website production verification — 12 December 2026

**Deployment status: published successfully on Netlify production.**

- Commit: `ff428b2f8ccfd7450f5e24fc7194acfa7379ad8a`.
- Commit title: Release bilingual enterprise platform with branded hero and service enquiries.
- One consolidated commit (104 approved release files) and one push to main. The existing Netlify Git integration published the release; no separate deploy command, retry, second push or additional deployment was issued.
- Production build metadata first confirmed at 2026-12-12T11:06:07.174Z (approximately 16:06 PKT). All twenty sampled production pages serve the expected commit. Git remote main independently matches it.
- [English production website](https://onsiteitdesk.com/) · [Korean production website](https://onsiteitdesk.com/ko/) · [80-URL sitemap](https://onsiteitdesk.com/sitemap.xml).

## Approved scope preserved

The final compact enterprise layout, branded illustrative engineer hero and responsive image variants are published unchanged from the visual approval. Existing logo and favicon are retained temporarily. Official-logo replacement remains a pending branding improvement; no logo was recreated from a low-resolution screenshot. The legacy email logo remains pending replacement as previously documented.

Six featured services link to the full eight-service directory. Services precede Korea coverage and the integrated engineer/pricing section. Four featured service-role cards and the ten-role full directory remain clearly identified as unassigned role options. There are zero published individual engineer records, no fictional ratings, demonstration order counts or unsupported availability claims. Private CV drafts and local demonstration fixtures were excluded from the commit and production.

Approved prices remain L1 $39/hour, L2 $59/hour and L3 $79/hour, with conditional travel capped at $79 per site visit and all requests subject to manual confirmation. Booking, quotation, partnership, equipment and retirement enquiries; company registration/location; international phone inputs; bilingual emails; and direct verified social links remain in the release.

## Lightweight production verification

| Area | Result |
| --- | --- |
| Published version | Pass: English/Korean home, booking, quotation, pricing, partner, About, Contact, service directory, retirement and supply pages return200 with the expected full commit hash:20 page-body checks. |
| SEO/security | Pass on sampled pages: canonical HTTPS URL, EN/KO/x-default alternates, single h1, matching document language, valid JSON-LD, CSP with frame-ancestors none and no unsafe-eval, nosniff. |
| Sitemap | Pass: HTTP200, exactly80 unique approved URLs, exact match to the reviewed release URL set. All80 live URL HEAD probes return200. This expands the previous76 entries by the four previously approved bilingual partner/supply URLs. |
| Crawlers | Pass: live robots.txt HTTP200 and byte-identical to pre-deployment production. Existing general/search crawler access and GPTBot training restriction are preserved. |
| English/Korean desktop/mobile | Pass: live image decodes, correct branded hero, illustrative caption, six homepage cards, integrated role section and no horizontal mobile overflow. Four live screenshots captured. |
| Engineer publication safeguards | Pass: directory shows10 unassigned role options, no individual portrait images and no ratings. Old separate pricing strip is absent. Public Book/Partner/Quotation actions retained. |
| Social links | Pass: direct LinkedIn company URL and previously verified canonical Facebook business-page URL, not the sharing destination. |
| Booking/quotation | Pass: four EN/KO client journeys on the live release with intercepted contact API delivery. ENG-001 role, L2/Seoul, two hours, $59/hour and $118 estimate preselect correctly; national phone converts to E.164, review/consent and mocked confirmation work. |
| Partnership | Pass: both language forms accept required data, review/consent and mocked submission/confirmation. |
| Pricing calculator | Pass in both languages: all three approved rates visible; two L2 engineers ×four hours yields $472. Pre-push shared pricing/cap/unknown-charge and twelve bilingual email combinations also passed. |
| Existing email configuration | Actual production contact endpoint returns200 with enabled=true, matching its pre-deployment state. Resend/Zoho settings, production secrets, verified sender/recipient configuration and DNS were not changed. No real email was sent; live provider/inbox delivery was not re-tested. |
| HTTPS redirects | Pass: HTTP root and HTTPS WWW resolve to canonical https://onsiteitdesk.com/ with final200. |
| Browser runtime | No pageerror events across the production browser checks. Six form POSTs were intercepted locally; none reached production delivery. |
| Unrelated local work | All26 excluded local files remain byte-identical to the pre-release snapshot and uncommitted. Staging is empty. Reviewed hero fingerprints remain unchanged. |

The existing full local build/lint/TypeScript, accessibility, security, service-panel, telephone and enquiry-failure regressions were already completed against this reviewed source. This release did not repeat the redesign or broad test suite. Pre-push publication/pricing/enquiry checks passed; post-deployment checks were lightweight and focused on served behavior.

## Performance and remaining limitations

Last completed local production-build Lighthouse medians (three runs per profile, twelve runs total): EN desktop95/mobile70; KO desktop80/mobile64. These are local measurements, **not fresh live CDN benchmarks**. Only English desktop meets the earlier requested target; remaining layout/main-thread costs are not presented as resolved. No additional hosted Lighthouse campaign was run during this lightweight verification.

Official-logo replacement remains pending the original approved asset. Real inbox delivery, distributed rate-limit stress testing and a new external penetration audit were not performed. Netlify dashboard/build-log access and a deploy ID were unavailable; publication is confirmed by served full commit metadata, main matching, live routes/assets and functional checks. Current credits were confirmed sufficient by the user before the single push; no exact balance or post-deployment credit usage was independently measured here.

No further deployments, credit purchases, plan upgrades, DNS changes or production-secret changes were initiated. This production report and screenshots are retained locally after deployment, without another commit or push.

## Evidence

- verification/enterprise-production-release/deployment-confirmed.json
- verification/enterprise-production-release/production-http-results.json
- verification/enterprise-production-release/production-browser-results.json
- verification/enterprise-production-release/production-sitemap.xml
- verification/enterprise-production-release/production-robots.txt
- verification/enterprise-production-release/staged-files.json and excluded-local-files.json
- verification/enterprise-production-release/en-production-desktop.png / ko-production-desktop.png
- verification/enterprise-production-release/en-production-mobile.png / ko-production-mobile.png
- Six clearly named mocked-success screenshots for booking, quotation and partnership.
