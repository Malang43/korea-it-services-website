# Security production verification

Date: 9 December 2026. Baseline and rollback: `67c30c419d53f8941f96efa8f95ab69b8b82a780`.

The security patch updates only cross-spawn/minimatch development dependency lockfile entries. Local regression and secret checks passed. Exactly one consolidated commit and push was performed; no additional production deployment was created for reporting.

## Actual deployment

Commit: `1c784b24d0bb7304d6e8c6baac7befc2c1f2e0a0` — Patch vulnerable development dependencies. origin/main was independently checked to point to this hash. Commit contents: package-lock.json only, six insertions and six deletions. No unrelated local changes or audit reports were included.

Production observation at 09:38:12 UTC / 14:38:12 Asia/Karachi on 9 December 2026 confirmed the new commit marker on all six sampled bilingual routes. This verifies the deployed application, not access to a Netlify dashboard/build-log status page. Account-level deployment logs were not accessible. There was one push and no retry commit/deployment.

| Check | Before | After |
| --- | --- | --- |
| Live build | 67c30c419d53f8941f96efa8f95ab69b8b82a780 | 1c784b24d0bb7304d6e8c6baac7befc2c1f2e0a0 |
| English/Korean homepages | HTTP 200 | HTTP 200, expected new marker |
| Booking/quotation | English baseline HTTP 200 | English and Korean versions HTTP 200, expected new marker |
| Indexing on sampled public pages | index, follow | index, follow; no noindex response header |
| Canonical/hreflang | Correct baseline | Correct en/ko/x-default on all six sampled routes |
| Sitemap | HTTP 200, 76 URLs | HTTP 200, 76 unique URLs; exact URL set matches baseline |
| Robots | Allow public crawling; private API/audit paths excluded; GPTBot denied | Byte-identical text, sitemap advertised; Google/Bing search access remains allowed |
| Naver file | HTTP 200, 67 bytes, matches source | HTTP 200, 67 bytes, byte-for-byte source match |
| Contact availability | HTTP 200, enabled true | HTTP 200, enabled true, challenge present, Cache-Control no-store |
| Page security headers | CSP/HSTS/nosniff/DENY/referrer/permissions present | Exact baseline values on all six sampled routes |
| Dependency advisory audit | Two affected development packages, four advisory records | Zero reported findings locally after update; production-only audit zero |

Naver URL: https://onsiteitdesk.com/naver008da85261eaceeef2a29918ad30a042.html. Download/source SHA-256: `9ae07e6f5bcd8cf41403b90d13e77f4838a4542d04cb04b2d5bd844c74a63418`.

HTTPS requests verified certificate trust successfully. The pre-deployment certificate/TLS assessment remains the SSL Labs A+ baseline; no new improved grade is claimed. The same applies to Observatory B+/80. Only compatible development tooling changed, so unchanged header scores/configuration are expected.

Email code, sender, owner inbox, Reply-To, Resend credentials/configuration, privacy/delivery gates and Netlify environment variables were not modified. Local mocks verified both notification audiences, but actual production inbox delivery was not tested. Runtime availability is confirmed, not deliverability. Google DNS verification and Naver content were preserved; Bing account verification remains outside accessible account state.

Detailed machine-readable comparison: `verification/security-2026-12-09/post-deploy.json`. The final four-route mobile Chromium smoke check also passed: English/Korean homepages and English booking/quotation returned HTTP 200 with the new build, no console/page errors, no CSP violations and no horizontal overflow. No POST was permitted by that smoke-test harness. Evidence: `verification/security-2026-12-09/live-browser.json`. No real email submissions, DNS/account changes or intrusive load tests were performed.

Reports and ignored evidence remain local audit deliverables. Only the reviewed lockfile correction was included in the security deployment commit, preserving all unrelated user changes and avoiding report-only redeployments. Rollback point remains 67c30c4; an owner-approved Netlify republish or new git revert can restore it, with the known development dependency vulnerabilities reintroduced.
