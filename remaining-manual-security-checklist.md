# Remaining manual security checklist

Date: 9 December 2026. No account, credential or DNS changes were made during this audit.

## GitHub

- Review protection/rulesets for main, required review/status checks and allowed bypasses, respecting private-repository plan eligibility and the solo-maintainer workflow. Current main is unprotected and no rulesets exist.
- Enable Dependabot alerts and compatible security updates if available. Both are currently disabled. Review code/secret scanning and push protection availability; code and secret scanning are disabled, and push protection was not verifiable.
- Keep Actions token defaults read-only, as currently observed. If workflows are added, pin third-party actions to reviewed commit SHAs and scope permissions explicitly. Current repository contains no Actions workflows; account policy presently allows all actions without mandatory pinning.
- Confirm administrator access is still limited to the intended owner (one collaborator observed); audit deploy keys, installed apps, personal tokens, passkeys/2FA, recovery codes and login/session history. Do not publish recovery material.

## Netlify

- Inspect deployed request-limit edge rule in the dashboard/logs. Code defines 5 requests per 180 seconds per IP/domain; local configuration tests do not certify platform enforcement. Use a separately agreed controlled test if runtime verification is needed; do not load-test production.
- Confirm Resend/token secrets are production/function scoped and absent from untrusted preview/branch contexts. Build-time delivery gating fails closed in known previews, but dashboard scopes were inaccessible. Review preview protection, deploy permissions, team members, connected Git provider and access logs.
- Keep the approved search and delivery flags unchanged. Check credit/budget notifications, deploy notifications and the rollback deploy. No Netlify AI agent, new hosting plan or paid feature is needed for these code fixes.
- Review log retention, processor access, incident alerts, 2FA/passkeys and account recovery.

## Hostinger/domain

- Confirm registrar/hosting account 2FA, recovery contacts, domain lock, auto-renew/payment status and change notifications. Review DNS change access.
- Existing HTTPS, canonical redirects and apex/WWW certificate coverage passed; do not enable HSTS preload or change DNS solely for a scanner score.

## Zoho and Resend

- Inspect genuine business messages' Authentication-Results for SPF, DKIM and DMARC alignment. DNS records exist, but actual signing/delivery was not tested. Preserve bookings@notify.onsiteitdesk.com, info@onsiteitdesk.com and existing Reply-To behavior.
- Review a provider-supported 2048-bit DKIM migration for both observed 1024-bit selectors. Plan overlap and verification before any approved rotation; do not delete existing keys first.
- Confirm Resend API key is domain-restricted/send-only where supported; review sending-domain state, quota/abuse alerts, webhook access if used, sender access and mailbox forwarding. Do not rotate or revoke working secrets without a coordinated plan.
- Review mailbox/provider retention, logs, bounce handling, owner/customer acknowledgement handling, 2FA, recovery codes and account access. A real inbox test requires separate authorization.

## Business/application decisions

- Confirm the privacy notice accurately reflects Netlify, Resend, Zoho, processing locations, retention and customer rights. Keep current consent and publication approvals until reviewed by the owner.
- Confirm Bing Webmaster account ownership/status. Google DNS verification and the Naver public file were observed; no Google/Bing meta tokens existed at baseline, so those account states are not inferred from absent tags.
- Decide whether stricter CSP engineering warrants its static-rendering/cache/cost tradeoffs. Existing inline permissions are an acknowledged defense-in-depth limit, not a proven injection exploit. Do not add unsafe exceptions to chase a score.
- Retry Security Headers manually through its supported interface; the automated request received a browser challenge. No bypass, paid scanner or security certification is required.

Known dependency advisories found in this audit are fixed. These remaining items are control gaps, verification limits or owner choices; none has been silently converted into a claim of a confirmed compromised site.
