# Remaining business launch requirements

1 December 2026. These are future configuration requirements, not services activated by this refinement.

- Approve an owned production domain, connect DNS/TLS in Netlify and update the explicit HTTPS `NEXT_PUBLIC_SITE_URL` before the domain's release. The current public origin remains `https://korea-it-services-website.netlify.app`.
- Approve legal business identity, registration details, privacy/data-controller contact, actual address, operating hours and any supported qualifications. Do not replace missing information with personal or former-employer details.
- Supply approved business email, telephone, WhatsApp and LinkedIn company-page values. Configure Zoho Mail only when separately authorized; no mailbox, DNS mail records or paid plan has been created.
- Supply approved hourly, half-day, full-day, remote and additional-hour rates, daily working duration, taxes, travel policy, weekend/holiday terms, inclusions/exclusions, cancellation and payment terms. The current USD values remain quotation-required. A USD 20 reduction needs an approved starting daily rate for each applicable service; it cannot be inferred.
- Confirm regional staffing, schedules and travel before accepting work. Map locations indicate request areas, not offices, stationed engineers or response-time guarantees.
- Before enabling actual enquiries: approve the recipient/provider, privacy notice, retention/deletion handling, international-transfer requirements, distributed rate control and trusted client-IP behavior on Netlify. Keep credentials server-only. Remove review locks only after explicit authorization and end-to-end delivery verification with approved test details.
- Keep `SEARCH_INDEXING_APPROVED=false`, `CONTENT_PUBLICATION_APPROVED=false`, `CONTACT_DELIVERY_ENABLED=false` and `CONTACT_PRIVACY_APPROVED=false`. The source noindex lock and contact route override remain in place. Enabling indexing/email requires a separate reviewed source change, not merely environment flags.
- Before approved indexing: verify canonical/hreflang/social/JSON-LD on the final domain, re-enable a complete sitemap through the publication gate, review the final business content and submit to appropriate search services. No ranking, search-volume or AI-visibility result is promised.
- Monitor Netlify Usage & billing. This task does not establish actual remaining credits, traffic forecasts or paid-service requirements. Keep Vercel disconnected and avoid unnecessary production deployments.
- Retain owner authorization for the six sanitized publication photographs and review any future image for labels, identifiers, privacy and copyright before adding it to `public/`.

The final report and live evidence are presented for approval after the authorized technical release. No additional business service should be activated as a consequence of that approval unless explicitly requested.

## Technical release status

The Netlify deployment blocker is resolved. Commit 655fd7f66c7ea0e792413de3f502c8e4a056582e is live and its final 70-route verification passed. No technical release blocker remains from this review. Noindex and disabled enquiry delivery were independently confirmed on the public deployment. The business/domain/contact/pricing/privacy approvals listed above remain outstanding and were not activated. The completed local reports are ready for review; no further push or deployment was made.

A noncritical technical follow-up remains: review homepage main-thread/rendering costs under simulated mobile throttling. See final-performance-report.md for actual hosted and repeat measurements. No optimization change or deployment is authorized or performed by this verification-only run.


## Onsite IT Support release ? 7 December 2026

- [ ] Review the bilingual privacy draft, retention/deletion process, contracting identity and international transfer arrangements.
- [ ] Set the exact public and secret variables in transactional-email-integration-guide.md; retain the existing Resend key. Generate CONTACT_TOKEN_SECRET separately.
- [ ] Confirm the deployed Netlify edge rate rule in post-processing logs and test 429 behavior before CONTACT_RATE_LIMIT_VERIFIED=true.
- [ ] Authorize a controlled owner-address-only E2E test, then enable the delivery/privacy/E2E flags in production for that test. Verify owner notification and customer acknowledgement in actual inboxes. Disable delivery immediately if any check fails.
- [ ] Supply approved engineer profiles/photos and numeric rates if desired. The empty-list recommendation flow already works.
- [ ] Supply an approved business WhatsApp number if desired. Public buttons remain hidden until configured.
- [ ] Approve content and search publication separately. Search remains source-locked off; environment flags alone cannot enable it.
- [ ] Monitor Zoho/Resend logs and quotas. Email-only acceptance has no independent durable submission backup.

Implementation evidence and screenshots are in onsite-it-support-development-report.md and verification/onsite-*. All routine email tests were mocked. No DNS or verification records changed.
