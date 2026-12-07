# Transactional email integration — final activation guide

The existing booking and quotation forms share /api/contact/. No separate test system or owner-only access is implemented. Enabling delivery enables public customer submissions, including /contact/. Search indexing remains source-locked disabled.

## Required Netlify variables

Project: korea-it-services-website. Set the listed values in the Production deploy context only. If scope selection is available, include Functions for email settings and both Builds and Functions for NEXT_PUBLIC_SITE_URL. On plans without individual scopes, use the default available scope; no plan upgrade is needed.

| Variable | Activation value | Contains secret values | Context / scope | Known status |
| --- | --- | --- | --- | --- |
| RESEND_API_KEY | Retain existing secret unchanged | Yes | Production / Functions | Already configured, confirmed by owner; not retrieved |
| CONTACT_TOKEN_SECRET | Separate cryptographically random secret of at least 32 characters; retain existing valid value | Yes | Production / Functions | Dashboard status unavailable; create if absent |
| NEXT_PUBLIC_SITE_URL | https://onsiteitdesk.com | No | Production / Builds + Functions | Existing production build uses this origin; confirm Functions availability |
| CONTACT_FROM_EMAIL | bookings@notify.onsiteitdesk.com | No | Production / Functions | Dashboard status unavailable; set or update (same code default) |
| CONTACT_TO_EMAIL | info@onsiteitdesk.com | No | Production / Functions | Dashboard status unavailable; set or update (same code default) |
| CONTACT_DELIVERY_ENABLED | true | No | Production / Functions | Live endpoint was disabled at audit; individual flag status unavailable |
| CONTACT_PRIVACY_APPROVED | true only after owner approves the privacy notice and handling process | No | Production / Functions | Dashboard status unavailable; create/update after approval |
| CONTACT_E2E_APPROVED | true to authorize the real website email test and rollout | No | Production / Functions | Dashboard status unavailable; create/update |
| CONTACT_RATE_LIMIT_VERIFIED | true after checking rate-rule deployment registration | No | Production / Functions | HTTP 429 was observed in prior deployed-site testing; recheck deploy log registration |
| SEARCH_INDEXING_APPROVED | false | No | Production / Builds | Dashboard status unavailable; keep/create false |
| CONTENT_PUBLICATION_APPROVED | false | No | Production / Builds | Dashboard status unavailable; keep/create false |

Do not add NEXT_PUBLIC_RESEND_API_KEY. Do not add a customer-email variable or EMAIL_REPLY_TO: acknowledgements use the submitted customer email, with a fixed business Reply-To. CONTACT_PROVIDER is unused and unnecessary. Existing COMPANY_NAME, COMPANY_NAME_KO and CONTACT_EMAIL are website identity settings, not additional email-delivery requirements; retain existing values. BUSINESS_WHATSAPP_NUMBER remains optional and blank until a public number is approved.

Do not manually create NETLIFY, CONTEXT or CONTACT_PRODUCTION_BUILD. The updated next.config.ts compiles the non-secret CONTACT_PRODUCTION_BUILD constant only when Netlify's build context is production. This avoids relying on build-only NETLIFY/CONTEXT variables being present in function runtime. It is false for local and preview builds. No API key is embedded by this configuration. Delivery flags and credentials remain runtime-only.

## Approvals before activation

Review /privacy/ in both languages. Approve the collected fields, Netlify/Resend/Zoho processing, manual engineer coordination, optional WhatsApp contact, retention/deletion procedure and applicable international transfer arrangements. The notice still identifies retention and transfer decisions as awaiting business review; setting an environment flag does not resolve those business decisions or rewrite the published notice. Complete any required notice wording before unrestricted customer use. This guide does not assert legal compliance.

Inspect Netlify deployment post-processing logs for request-limit and its five-requests-per-IP/domain-per-180-seconds rule. Both form availability GET and submission POST requests count. Rate-limit enforcement can lag counters. Never claim verified registration from an environment flag alone.

## Deploy and activate

1. Keep CONTACT_DELIVERY_ENABLED=false while reviewing configuration and the code update. Configure public values and CONTACT_TOKEN_SECRET in Netlify; retain the existing Resend key. Never export or paste the key into chat or logs.
2. Approve the privacy/rate/E2E flags as described above, then set CONTACT_DELIVERY_ENABLED=true when ready to accept public requests. A short test window is still publicly accessible; there is no owner-only restriction.
3. Deploys → Trigger deploy → Deploy site on main. The authorized code push also starts automatic deployment; if you change variables afterwards, trigger a fresh deploy. Netlify runtime variables are snapshotted per deployment; saving them alone does not change running functions. No DNS changes are needed.
4. Check /api/contact/ once after publication. HTTP 200 with enabled:true means configuration gates passed, not that Resend accepted a message. HTTP 200 enabled:false means a required flag/secret/origin/build gate is missing. HTTP 429 means wait; it does not prove delivery is disabled. Refresh an already-open form after deployment.

## Actual website verification

Use aliraza57616@gmail.com in the customer email field. Submit one clearly marked TEST request at /book-engineer/ and one at /get-quotation/. Use valid international phone details and a future booking date; select the recommendation fallback. State TEST — no real service or dispatch required. Record each OIT-BKG-/OIT-QTE- reference. Test WhatsApp only with your own approved number and consent; the link only opens WhatsApp for manual sending.

For each request:

- Owner notification: To info@onsiteitdesk.com; From Onsite IT Support <bookings@notify.onsiteitdesk.com>; Reply-To aliraza57616@gmail.com. All validated request fields, submission timestamp and status are included.
- Customer acknowledgement: To aliraza57616@gmail.com; same From; Reply-To info@onsiteitdesk.com. Includes the reference and manual confirmation terms. The team will contact the customer shortly about requirements and availability.

In Resend → Emails, find both messages by the reference in their subjects. Verify each recipient and delivery event. Sent/accepted is not the same as Delivered. Inspect any bounced, suppressed or failed event in Resend. Check both Zoho and Gmail inboxes/Spam and confirm actual receipt with the assistant; no mailbox or authenticated Resend dashboard access is available in this workspace. Do not share API keys or full message content with confidential customer data.

## Failures and diagnostics

- Owner API rejection or timeout: generic failure; form retains its details. No successful receipt is shown. The email may still have been accepted after a network timeout, so retry the unchanged request from the same page.
- Owner accepted/customer rejected: request accepted with explicit acknowledgement failure. Record the reference and inspect Resend. Do not submit a new request just to resend the acknowledgement.
- Missing config: disabled, no Resend call. Preview/local builds cannot send.
- Platform 429: wait several minutes. Initial GET failures now show temporary unavailability/rate-limit wording instead of falsely claiming missing business approval.
- Form sessions older than 25 minutes obtain a fresh signed challenge before submitting without changing the request ID.
- Netlify function logs record only contact.email.failure, HTTP status, safe provider error category and owner/customer audience. No API key, provider message/body or customer fields are logged. Check 401 for key validity, 403 for permission/domain restrictions, 429 for quota/rate issues, and 409 for idempotency conflicts. Inspect precise provider details privately in Resend; do not paste secrets into logs.

Resend sender must belong to the existing verified notify.onsiteitdesk.com domain. A sending-only key is sufficient for email sends; dashboard access is used to check delivery events, so no expanded API-key permissions or new account is required.

## Reliability, limits and rollback

Provider idempotency keys are stable per request and recipient. Retry unchanged input from the same page within 24 hours; no automatic blind retry is performed. There is no application database, durable queue or independent submission backup. Provider acceptance is not a guarantee of inbox delivery. Netlify/Resend quotas still apply; each normal form request consumes two emails. Monitor the actual account allowance; do not purchase upgrades.

To disable delivery, set CONTACT_DELIVERY_ENABLED=false and deploy again. Saving the flag alone does not stop a currently published deployment. For urgent rollback, republish the previously verified disabled deployment, provided its original environment snapshot had delivery disabled. Code rollback point before this correction: 96f1b7d7c2f562101978f7f2a7cbc811d2568dd2. Reverting code alone is not a substitute for disabling delivery in configuration. Preserve both indexing flags as false.

Official references: https://docs.netlify.com/build/functions/environment-variables/ ; https://resend.com/docs/api-reference/errors ; https://resend.com/docs/dashboard/emails/idempotency-keys

## Implementation verification — 7 December 2026

Local lint, TypeScript, normal and Netlify-production-context builds passed. Existing request tests passed for both request kinds and both languages, fixed recipients/sender, Reply-To headers, unique references, WhatsApp consent links, HTML escaping, bounds, spam/origin/size checks, disabled/preview/missing-secret gates, unchanged idempotent retries, full/partial provider failures and timeouts. Privacy-safe diagnostic output was checked against secrets and customer fields.

Mobile browser tests passed for both forms with all email calls intercepted: success, partial acknowledgement, provider failure and empty-body platform GET/POST 429. Axe reported no WCAG A/AA violations on five representative pages. These are local/mock results, not evidence of real email delivery.

At the initial live audit the contact endpoint returned HTTP 200 with enabled:false. The API key and other Netlify configuration were not retrieved; only the owner-confirmed existence of the API key is known. No actual booking/quotation emails were sent during implementation. Provider delivery events and actual receipt in both inboxes remain to be verified after manual configuration.

## Email presentation update

The four email types now use a shared bilingual, table-based HTML renderer in src/lib/email-templates.ts, with inline styles, a navy header, an email-compatible PNG rendered from the existing SVG logo, grouped human-readable details and matching plain-text alternatives. Empty optional rows/sections are omitted. Consent records remain in a separate internal section of business notifications; customer acknowledgements show a service summary and three manual-confirmation steps. WhatsApp links require both a normalized international number and contact consent.

The original UUID reference remains unchanged in API responses, subjects, full tracking details and idempotency keys. A prominent BKG-/QTE- display reference uses lossless Crockford Base32 encoding of all 128 UUID bits (26 characters plus the type prefix). It is not a truncated identifier or a separate alias requiring storage. It reduces the display from 44 to 30 characters without introducing collisions. Existing/legacy references remain supported and are shown unchanged when they do not match the UUID format.

Run node scripts/verify-requests.mjs --previews to regenerate all four HTML/plain-text previews in English and Korean under verification/email-previews/. Fixtures are marked TEST and use reserved example.test email addresses. Preview artifacts stay local under the existing ignored verification directory. Browser layout checks passed for all eight previews at 360px, 390px and 800px. These are browser previews, not a claim of exhaustive rendering tests in every email client.

From, recipient and Reply-To handling, production activation flags, origin/spam/size validation, rate limiting, Resend API calls, timeouts and idempotency logic are unchanged. No environment configuration changes are required. For a request submitted before a template deployment, inspect its existing reference/provider record before retrying: Resend can reject changed content reused with an existing idempotency key. Never blindly create duplicate requests to work around an uncertain old submission.
