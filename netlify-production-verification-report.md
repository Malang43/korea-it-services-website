# Netlify production verification report

Production target: https://onsiteitdesk.com
Baseline main: 655fd7f66c7ea0e792413de3f502c8e4a056582e.
Release commit: identify with git log -1 and production build-commit metadata; a commit cannot contain its own hash.

Local evidence: 74 bilingual content routes returned 200; 28 representative page/viewport combinations had no horizontal overflow. Axe found zero A/AA violations in five representative mobile pages. Mobile review, disabled submission and mocked partial-success submission passed. Machine-readable results: verification/onsite-browser-results.json and verification/onsite-accessibility.json. Screenshots: verification/onsite-1440-*.png, verification/onsite-390-*.png and verification/onsite-mobile-review.png. Mocked confirmation is explicitly synthetic.

Required final release checks: lint, tsc, build, scripts/verify-pricing.mjs, scripts/verify-requests.mjs. No real email tests were performed. Deployment, HTTPS, root/www redirects, production metadata and new routes must be checked after the authorized single push. No authenticated Netlify dashboard session is available in this environment; environment existence, rate-rule registration and secret-scanning status must be confirmed there by the owner. Existing API key was not accessed.

Delivery and indexing remain disabled. Final production observations will be appended locally after deployment without a second push. No DNS, Zoho or Resend verification records changed.

## Post-deployment observations (local release evidence)

Single consolidated push completed. Release: 96f1b7d7c2f562101978f7f2a7cbc811d2568dd2. Production root returned HTTPS 200 and its build-commit metadata matched this release. Onsite IT Support branding and noindex response header were observed. Four live desktop/mobile screenshots are in verification/onsite-live-*.png.

Rate-limit black-box test: initial requests returned 200 while counters propagated; a later GET returned HTTP 429 with an empty body. This demonstrates hosted enforcement. Deployment log registration and owner approval remain required before setting CONTACT_RATE_LIMIT_VERIFIED=true. Empty platform 429 bodies are handled by the form's safe error path. The committed production verification script expects JSON on a normal API response; when rate-limited, use the locally adapted check in .git/onsite-production-check.mjs or wait for the 180-second window to reset.

No live emails were sent. Search stays disabled. This post-deployment evidence is appended locally so the authorized release remains one commit and one push. Existing unrelated user report edits remain uncommitted and preserved.

Final live crawl: all 74 bilingual content routes returned 200 with the expected release commit. Root and WWW handling: https://www.onsiteitdesk.com/ and http://onsiteitdesk.com/ both resolved to https://onsiteitdesk.com/ with final HTTP 200. TLS verification succeeded using the standard client trust store. The API probe returned platform 429 during the intentional rate-limit window. No provider-delivery claim is made from this probe. Complete machine-readable observations are in verification/onsite-production-results.json.

Final local release checks: npm.cmd run lint, npx.cmd tsc --noEmit, npm.cmd run build, pricing tests, mocked request tests and browser tests passed. The source-controlled release contains 74 content pages and 153 generated static artifacts in the build output (including social images and metadata routes), plus the dynamic contact endpoint. No real customer data was used in screenshots or tests.
Production canonical audit: all 74 canonical links use https://onsiteitdesk.com/. A final API probe remained under the platform 429 enforcement window; delivery flags were not changed and no live email test was attempted. Deployment verification is complete; operational email activation remains pending the documented business steps.
