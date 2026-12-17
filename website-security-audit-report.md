# Website security audit

Audit date: 9 December 2026 (Asia/Karachi). Target: https://onsiteitdesk.com. Repository: Malang43/korea-it-services-website, private, branch `main`.

## Outcome and scope

Four confirmed dependency advisories affected two development-only packages: one Critical, two High and one Low by advisory severity. Targeted compatible updates remediate all four. npm groups these into two affected package findings. No production dependency advisory was reported. No confirmed exploitable application vulnerability was established by the checks performed. This is a point-in-time defensive assessment, not a guarantee of security.

The deployment baseline and rollback point is `67c30c419d53f8941f96efa8f95ab69b8b82a780`. The local branch matched origin before remediation. Ten pre-existing modified/untracked files were preserved: nine tracked reports/scripts and the untracked performance-deployment-verification report. They are excluded from the security commit. Final deployment evidence is in `security-production-verification.md`.

## Architecture and attack surface

Next.js 16.4.6, React/React DOM 19.3.1 and TypeScript; mostly prerendered bilingual content, 40 route entries in two languages. The sitemap intentionally includes 76 routes and excludes contact/privacy. No authentication portal, enquiry database or uploads exist in the reviewed application. Dynamic email processing is confined to `/api/contact/`. Social-image handlers generate allowlisted/static content; no caller-controlled file traversal or arbitrary image-template input was found. Image optimization accepts configured local assets; remote image domains are not enabled.

The application calls Resend's fixed HTTPS endpoint with server-side environment credentials using native fetch; it has no Resend SDK or third-party form-validation package. Business recipient and sender come from server configuration, not submission fields. Zoho is the business mailbox provider. Netlify edge code applies a five-request/180-second per-IP/domain rule to `/api/contact*`. There is no tracked netlify.toml or GitHub Actions workflow. Netlify's dashboard configuration, function logs and environment scopes were not accessible through an account integration; plugin discovery returned no Netlify match. More integrations may be available in the plugin directory.

## Booking, quotation and privacy review

Reviewed `src/lib/contact-server.ts`, `request-validation.ts`, `email-templates.ts`, `business-config.ts`, the API route, request UI and the Netlify limiter. Verified controls include exact Origin checks, JSON-only requests, streamed 24,000-byte body bounds independent of Content-Length, allowlisted services/enums, field lengths/types, dates/times/durations, international phone bounds, mandatory consent, published-engineer allowlists, CRLF rejection in single-line inputs and HTML escaping in email templates.

HMAC challenges use a server secret of at least 32 characters, constant-time signature comparison, a two-second minimum age and 30-minute maximum age, plus a honeypot. Tokens are public anti-abuse challenges, not user authentication. They can be acquired by bots and are not single-use. Origin checks limit browser cross-origin submissions but are not an identity check against scripts.

Owner and customer sends use separate stable request-ID idempotency keys. Client retries keep IDs and submitted timestamps stable for unchanged payloads; Resend handles deduplication within its retention window. A reused key with changed payload is rejected by the provider. There is no unlimited durable duplicate ledger or protection against distributed attackers creating fresh valid requests. These are residual abuse limits, not demonstrated bypasses of a promised authentication boundary. [Resend documents a 24-hour idempotency window](https://resend.com/changelog/idempotency-keys).

Owner failure returns a generic delivery error without sending the customer acknowledgement; customer failure returns accepted/partial status. Application diagnostics contain allowlisted provider codes/status and audience only, not enquiry bodies, API keys or provider messages. Fixed owner recipient and validated customer recipient prevent arbitrary routing through submitted `to`, `from` or `reply_to` fields. Mock tests cover both languages and both request types, recipients, Reply-To, templates, escaping, retries and provider errors. Actual inbox delivery and provider deduplication were not exercised.

Customer details are sent in JSON over HTTPS and retained in React state rather than application browser storage. Scheduling prefill URLs contain city/date/time, not contact details. The reviewed application does not add enquiry data to analytics and does not implement a customer database. Hosting and email-provider retention, mailbox access, log access and the draft privacy notice still require owner review. No legal-compliance certification is asserted.

## Dependency and source review

The original lockfile installed cross-spawn 7.0.6 and nested minimatch 11.0.9. Only their compatible versions and registry integrity entries changed: cross-spawn 7.1.2 and minimatch 11.0.12. No major upgrade, new dependency, application-version change or force audit fix was used. npm audit changed from two affected dev packages to zero; production-only audit also reported zero. Registry integrity hashes remain present. Root scripts are the normal Next build, lint and TypeScript commands, with no custom credential-bearing install hook.

References: [Windows batch injection](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [argument injection](https://github.com/advisories/GHSA-m6qr-m48x-3xhh), [command-path injection](https://github.com/advisories/GHSA-w3gc-668g-rf8f), [minimatch cache weakness](https://github.com/advisories/GHSA-3924-r96c-gp9w). Next 16.4.6 is newer than the [November security release's 16.4.5 patch](https://nextjs.org/blog/november-2026-security-release). The installed Next/React versions were not flagged by the npm advisory audit. [React's official release information](https://react.dev/blog/2026/09/09/react-19-3) was also reviewed. NVD pages for the new cross-spawn/minimatch CVEs were requested but supplied no readable record; no independent NVD rating is claimed.

Manual source review found no SQL/database execution, dynamic command execution, user-controlled redirects, public upload path or runtime eval in application code. The JSON-LD injection sink escapes `<` before embedding serialized data. Local audit scripts transpile trusted repository TypeScript using new Function; these are not public endpoints. Semgrep and CodeQL executables were unavailable. Aikido/Snyk were not already connected; no accounts, paid services or subscriptions were created.

## Secrets and public assets

Gitleaks 8.30.1 was downloaded from its official release and its archive SHA-256 checked against the published checksum file. Redacted scans found zero matches in reachable Git history, source, scripts, public assets, Netlify code and generated `.next/static` browser assets. Git history paths show only `.env.example`, not committed working .env files or private key files. The only current root env file is `.env.example`, with empty secret placeholders. These scans are pattern-based and cannot establish absence of every possible secret or customer identifier.

`.gitignore` excludes env files, build outputs, private keys, credentials, browser auth state, logs and audit artifacts. Secrets remain referenced server-side; next.config exposes only the non-secret production-build boolean. No private environment variable was added to NEXT_PUBLIC settings. No browser source maps or suspicious public .env/log/backup/key/CSV/HAR files were found. Public raster-image inspection found no EXIF metadata. Existing publication approval inventories remain the business source for photograph rights/content; this audit is not a fresh human review of every photograph.

Read-only production probes for `/.env`, `/.git/config`, `/package-lock.json` and the security report path returned 404. Naver verification remains an intentional public file. Google verification is present in public DNS; no Google/Bing verification meta tags were present at baseline. Bing's account ownership method/status could not be independently confirmed. No verification files, DNS or metadata configuration were altered.

## Headers, HTTPS and external results

Baseline page headers included CSP, HSTS for 31,536,000 seconds without preload/includeSubDomains, nosniff, DENY framing, strict-origin-when-cross-origin referrers and camera/microphone/geolocation restrictions. Contact responses use no-store and noindex. HTTP and WWW variants redirect to the canonical HTTPS apex. A trusted Let's Encrypt certificate covers apex and WWW, valid 7 December 2026 through 7 March 2027. TLS 1.3 handshakes validated both hostnames; SSL Labs reported A+ and TLS 1.2/1.3 support. No mixed-content resource attributes or external scripts were found on the four sampled main pages.

Mozilla Observatory returned B+/80, Sucuri reported no detected malware/blacklist listing, and Google Safe Browsing reported no unsafe content. Security Headers was blocked by an HTTP 403 browser challenge. Full results and access limitations are in `security-scanner-results.md`.

CSP still permits inline scripts/styles for the static Next runtime. That reduces defense in depth against a future injection bug, but no such injection was demonstrated. A nonce policy would require dynamic rendering under this installed Next version and could materially change caching, cost and behavior; it was not imposed solely for a score. Fourteen artifact-browser checks using the actual production policy found no console errors or CSP violations. The benign Naver static HTML response has fewer platform-applied headers than app pages; it contains only the verification string, not active/customer-controlled HTML.

## GitHub and infrastructure limitations

Authenticated read-only GitHub API checks confirmed one collaborator with administrator access, a private repository, unprotected main, no rulesets, disabled Dependabot alerts/security updates, disabled code scanning and disabled secret scanning. Push protection could not be established (endpoint returned 404). Actions defaults are read-only and cannot approve PR reviews; account policy allows all actions without mandatory SHA pinning, but there are no repository workflows to exploit. These are documented control gaps/owner choices, separate from the four remediated package advisories. No visibility, permission or security policy was changed.

Public DNS shows Zoho MX, one apex SPF record including Zoho with -all, apex DMARC p=reject, Zoho DKIM at zmail._domainkey, and Resend DKIM at resend._domainkey.notify. The send.notify return-path domain has SPF and MX records. Both observed RSA DKIM public keys are 1024-bit: a planned 2048-bit migration is advisable, not an automatic DNS edit. There is no explicit notify DMARC record; the apex policy supplies organizational-domain fallback. DNS presence alone does not establish actual message signing, SPF lookup count or DMARC alignment; sender-dashboard state and real message authentication headers need owner confirmation.

No DNS, secrets, delivery/indexing flags, account policies or business functionality were changed. See the register for classification and the manual checklist for remaining account, privacy and infrastructure work.
