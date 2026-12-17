# Security scanner results

Date: 9 December 2026. All scores below were observed; no scanner score is inferred from local checks.

| Scanner | Interface used | Actual result | Limitations |
| --- | --- | --- | --- |
| Mozilla HTTP Observatory | Official v2 POST scan API | B+, score 80; 11 passed, 1 failed of 12; scan ID 139746239 | Header scan only; API result did not include individual test details; inline CSP permission is independently confirmed, not asserted to be the sole failed test |
| Security Headers | Public HTTPS scan URL | HTTP 403 browser challenge | No score available; no challenge bypass attempted |
| Qualys SSL Labs | Public v3 assessment API | READY, A+ for 75.2.60.5; TLS 1.2 and 1.3 listed | Point-in-time endpoint assessment, not application vulnerability testing |
| Sucuri SiteCheck | Public results interface rendered in Chromium | No malware found; site not blacklisted; interface says 9 blacklists checked | Flags unsafe-inline and no detected commercial WAF; inability to identify a WAF is not proof of absent platform protections |
| Google Safe Browsing | Official Transparency Report rendered in Chromium | No unsafe content found; displayed update 8 December 2026 | Existing public status, not a new exhaustive malware scan |
| npm audit | Registry advisory audit with lockfile | Before: 1 Critical and 1 Low affected dev package; after: 0; omit=dev: 0 | Three cross-spawn advisories are grouped as one package finding; zero advisory matches is not a security guarantee |
| Gitleaks 8.30.1 | Verified official Windows binary; redacted local scans | 0 matches in history, src, public, scripts, Netlify code, generated browser static assets | Pattern-based; not every arbitrary secret or customer identifier is detectable |
| ESLint | Existing project configuration, max warnings 0 | Passed | Standard Next/TypeScript lint; no claim of full SAST coverage |
| Semgrep / CodeQL | Local executable availability check | Not installed; GitHub code scanning disabled | No scan result claimed; CodeQL/private-repository entitlement needs owner review |
| Snyk / Aikido | Existing-access review | No existing accessible integration/tool identified | No registration, purchase or scan result claimed |

Official report links: [Observatory](https://developer.mozilla.org/en-US/observatory/analyze?host=onsiteitdesk.com), [Security Headers](https://securityheaders.com/?q=https%3A%2F%2Fonsiteitdesk.com&followRedirects=on), [SSL Labs](https://www.ssllabs.com/ssltest/analyze.html?d=onsiteitdesk.com), [Sucuri](https://sitecheck.sucuri.net/results/https/onsiteitdesk.com), [Google](https://transparencyreport.google.com/safe-browsing/search?url=onsiteitdesk.com).

The initial Sucuri URL without the protocol segment returned a generic landing page; it was not treated as a result. The correct public result URL rendered the actual report. Google's initial HTTP response was only an application shell; only its rendered status was reported. Observatory's attempted per-scan detail route returned 404; the successful v2 scan summary supplies the recorded grade. SSL Labs was allowed to complete its single assessment rather than starting repeated fresh tests. NVD requests for two new CVEs returned no readable record; npm/GitHub advisories provide the verified affected ranges.

Equivalent local/manual checks included actual production headers, trusted apex/WWW TLS handshakes and certificate coverage, canonical redirects, sampled exposed-file probes, source/API review, EXIF inspection, browser source-map checks and CSP browser checks. These are not substitute official scores.

The deployment patch only updates development dependencies, so a header-score improvement is not expected. Baseline Observatory B+/80 and SSL Labs A+ must not be presented as newly improved post-deployment grades without a repeat assessment. Lightweight post-deployment header comparisons are recorded separately. Security Headers remains inaccessible.

Evidence is saved under ignored `verification/security-2026-12-09/`: npm-audit-before/after/production JSON, Observatory API response, SSL Labs final JSON, rendered Sucuri/Google text, Gitleaks redacted JSON and baseline HTTP/TLS/DNS JSON. None contains deliberately printed working credentials or customer submissions.
