# Engineer profiles production release — 12 December 2026

Production commit: `a91e3b45077b7b1be81c2842fc20e82db45d320f`

Commit message: `feat: integrate verified engineer profiles and finalize website interface`

One consolidated commit was pushed successfully to GitHub `main`. Existing Netlify Git integration deployed it automatically. Production HTML reports this exact commit on both English and Korean routes. No separate deploy command, retry deployment, credit purchase, DNS change, hosting change or secret change was performed.

## Published profiles

Ten profiles: Deep, Engli, Jeff, Jhon, Kathi, Kim, Lee, Park, Ravi and Stefan. Exact filename-based display names and original faces are preserved. Only approved optimized, metadata-stripped WebP derivatives are public; original photographs, private approval configuration and confidential documents were not committed or exposed.

Jeff, Kim and Park have approved L3 premium styling and English/Korean indicators. The other seven display English. Shared hourly pricing remains L1 $39, L2 $59 and L3 $79; applicable travel is capped at $79 per eligible site visit, subject to manual confirmation. No verified ratings or completed-order records were supplied, so no numerical customer feedback or assignment counts were published.

## Verification

- Production build and lint passed; the build includes TypeScript validation.
- Sixteen publication safeguards, optimized-image/original-photo checks, approved pricing and bilingual booking/email tests passed locally.
- Existing request validation, mocked delivery/retry/failure tests, enterprise enquiry tests and twenty additional security checks passed. No live test emails were sent.
- Actual local application browser checks passed all ten photographs/names/languages, premium styling, filters, profile details, booking preselection and English/Korean desktop/mobile layouts.
- Live HTTP checks passed fourteen English/Korean pages with the expected commit, canonical URLs and security headers.
- Live browser checks passed both languages on desktop and mobile: all ten names and photographs, confirmed language indicators, three premium profiles, directory filters, expanded profile panels, selected-engineer booking preselection, quotation and partnership forms. No JavaScript page errors were recorded. Screenshots capture the live viewport; initial navigation/capture timing failures were resolved in the verification harness without changing production.
- All 80 production sitemap URLs return HTTP 200 and exactly match the previous URL set. Production robots.txt is byte-identical to the pre-release version, preserving AI crawler permissions.
- Live contact API reports delivery enabled. Resend and Zoho configuration and secrets were unchanged. End-to-end mailbox receipt was not tested by sending production enquiries.
- Original/private profile paths, local verification paths, source paths and `.env` return HTTP 404.
- All unrelated local files captured before staging retain their original hashes. Only 37 scoped files were committed: application/test changes and twenty approved optimized image variants.

## Credits and deployment evidence

The owner confirmed sufficient current Netlify credits through the official dashboard before the push. This environment has no authenticated Netlify billing access, so the numeric remaining balance and provider deployment ID are unavailable. Deployment completion is verified by the production-served commit, rather than an authenticated dashboard response. No new Lighthouse score is claimed for this focused release.

Evidence: [production HTTP results](verification/engineer-profile-integration/release/production-http.json), [production browser results](verification/engineer-profile-integration/release/production-browser.json), [deployment confirmation](verification/engineer-profile-integration/release/deployment-confirmed.json), and [live screenshots](verification/engineer-profile-integration/release/index.html).
