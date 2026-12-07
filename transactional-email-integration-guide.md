# Transactional email integration guide

## Configuration

Existing RESEND_API_KEY remains server-only in Netlify; never retrieve or paste it into files/logs. The API does not expose its value. Public settings are not secrets.

Set or retain these production variables:

- COMPANY_NAME=Onsite IT Support
- COMPANY_NAME_KO=온사이트 IT 지원
- NEXT_PUBLIC_SITE_URL=https://onsiteitdesk.com
- CONTACT_EMAIL=info@onsiteitdesk.com
- CONTACT_PROVIDER=resend (compatibility setting; implementation uses Resend only)
- CONTACT_FROM_EMAIL=bookings@notify.onsiteitdesk.com
- CONTACT_TO_EMAIL=info@onsiteitdesk.com
- CONTACT_TOKEN_SECRET: generate a separate random value of at least 32 characters; mark secret. Do not reuse the Resend key.
- RESEND_API_KEY: retain existing secret, do not overwrite.
- CONTACT_DELIVERY_ENABLED=false
- CONTACT_PRIVACY_APPROVED=false
- CONTACT_E2E_APPROVED=false
- CONTACT_RATE_LIMIT_VERIFIED=false
- SEARCH_INDEXING_APPROVED=false
- CONTENT_PUBLICATION_APPROVED=false
- BUSINESS_WHATSAPP_NUMBER: blank until publication approval, then international + format.

NETLIFY=true and CONTEXT=production are supplied by Netlify, not customer input. Preview and development cannot send. No Redis/Upstash account is required. Remove obsolete unused Upstash/contact variables only after confirming no other application uses them. Public configuration changes used in static pages need a rebuild.

## Sender and replies

Sender is Onsite IT Support at the configured address on notify.onsiteitdesk.com. Owner recipient is server configuration, never a browser field. Owner notification Reply-To is the validated customer email. Customer acknowledgement Reply-To is info@onsiteitdesk.com. English/Korean HTML and plain text include references and manual-confirmation terms. No arbitrary recipients, From headers or customer HTML are accepted.

## Activation and controlled testing

1. Approve privacy text, retention and transfer arrangements. Confirm Resend sender/domain and owner recipient in their dashboards without exporting secrets.
2. Inspect Netlify deployment post-processing logs for the request-limit edge function and its rate rule (five requests per IP/domain per 180 seconds). Keep CONTACT_RATE_LIMIT_VERIFIED=false until this is confirmed. Exercise the hosted endpoint without sending mail and verify 429 responses; platform counters may enforce asynchronously.
3. Use the mocked scripts for ordinary tests. Arrange a controlled owner-address-only E2E window and approve its execution before setting CONTACT_E2E_APPROVED=true. No owner-authorized test recipient was supplied in this task, so no live E2E test was run.
4. Only after business approval set the privacy, rate verification, E2E and delivery flags true in production. Submit one controlled request using the authorized owner's email and verify both inbox messages and Reply-To headers. If any check fails, immediately set CONTACT_DELIVERY_ENABLED=false. Do not open normal customer use until both messages are verified.
5. Search remains source-locked off pending a separate publication approval/change. Setting environment flags alone will not index the site.

## Failures and retries

Timeout is 10 seconds per email. Owner provider rejection/timeout returns generic failure with no success claim. Customer-only failure returns accepted plus partial status. Retry the same unchanged request from the same page: deterministic per-recipient idempotency keys avoid duplicate accepted emails within Resend's retention window. Changed content receives a new UUID. Resend idempotency is not permanent deduplication. Do not retry indefinitely after 24 hours; consult owner inbox and provider logs first. No PII or provider error details are logged by application code.

Email-only limitation: no app database, durable queue or independent Netlify Forms backup. Resend logs can show acceptance; Zoho holds messages actually received. Neither API success nor send acknowledgement guarantees inbox delivery. Monitor bounces and quotas manually. Long-idle form challenges expire after 30 minutes; reload before entering a new request if needed.

## Free limits checked 7 December 2026

Resend Free lists 3,000 emails/month and 100/day: two messages/request means at most 1,500 requests/month or 50/day before other mail and retries. Quota exhaustion is handled as provider failure, never zero-cost pricing or false receipt. Source: https://resend.com/pricing and https://resend.com/docs/api-reference/introduction

Netlify Free currently lists 300 monthly credits; deployments, requests, bandwidth and compute consume allowance. Account may use legacy terms; check its actual dashboard. No upgrade or credits purchase performed. Forms are free on credit plans but were not configured here as durable backup. Sources: https://www.netlify.com/pricing/ and https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/

Netlify rate rules are available on Free, with two rules/project. Verify registration because an invalid rule may not fail deployment: https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/
