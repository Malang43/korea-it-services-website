# Business information required

The displayed Kuro Tech name and approved design remain in place. No reference-company registration, address, personal identity, staffing, prices or guarantees have been adopted as verified business information. Empty configuration values retain explicit pending labels. Supply approved English and Korean wording; do not paste API keys or private documents into chat.

## Identity and public contact details

- [ ] Confirm English display name (`COMPANY_NAME`) and Korean display name (`COMPANY_NAME_KO`).
- [ ] Exact registered legal name (`BUSINESS_LEGAL_NAME`).
- [ ] Business registration number approved for publication (`BUSINESS_REGISTRATION`).
- [ ] Registration/taxpayer type (`BUSINESS_TYPE_EN`, `BUSINESS_TYPE_KO`).
- [ ] Verified founding/registration date and place (`BUSINESS_FOUNDED_EN`, `BUSINESS_FOUNDED_KO`).
- [ ] Representative name/title and permission to publish (`BUSINESS_REPRESENTATIVE_EN`, `BUSINESS_REPRESENTATIVE_KO`).
- [ ] Approved founder/representative biography, qualifications and experience (`BUSINESS_BIOGRAPHY_EN`, `BUSINESS_BIOGRAPHY_KO`).
- [ ] Approved training, credentials and certification status, supported by evidence (`BUSINESS_CREDENTIALS_EN`, `BUSINESS_CREDENTIALS_KO`).
- [ ] Business languages and proficiency wording (`BUSINESS_LANGUAGES_EN`, `BUSINESS_LANGUAGES_KO`).
- [ ] Public street address, city and postal code (`BUSINESS_ADDRESS_EN`, `BUSINESS_ADDRESS_KO`).
- [ ] Business hours, time zone, holidays and after-hours policy (`BUSINESS_HOURS_EN`, `BUSINESS_HOURS_KO`).
- [ ] Public enquiry email (`CONTACT_EMAIL`).
- [ ] Telephone in international +country-code format (`CONTACT_PHONE`).
- [ ] Approved WhatsApp international number (`CONTACT_WHATSAPP_NUMBER`), or an approved `https://wa.me/` / `https://api.whatsapp.com/` URL (`CONTACT_WHATSAPP_URL`). The number takes precedence if both are supplied.
- [ ] Official LinkedIn URL on linkedin.com (`CONTACT_LINKEDIN_URL`).
- [ ] Production website origin, HTTPS scheme and preferred hostname (`NEXT_PUBLIC_SITE_URL`). Current review default is localhost:3000. This is not authorization to deploy or remove noindex.
- [ ] Approved business description in each language (`BUSINESS_DESCRIPTION_EN`, `BUSINESS_DESCRIPTION_KO`).

## Operating and commercial commitments

For each item, provide the complete public sentence in English and Korean, with limitations; an empty value must remain pending.

- [ ] Service coverage, cities and travel exclusions (`BUSINESS_COVERAGE_EN/KO`).
- [ ] Scheduled dispatch conditions (`RESPONSE_SCHEDULED_EN/KO`).
- [ ] Next-business-day availability and exclusions (`RESPONSE_NEXT_DAY_EN/KO`).
- [ ] Emergency response window, geography, working hours and availability condition (`RESPONSE_EMERGENCY_EN/KO`).
- [ ] Site-specific contracted/24x7 support, if genuinely offered (`RESPONSE_CONTRACT_EN/KO`).
- [ ] Report language, required evidence, format and delivery deadline (`RESPONSE_REPORTING_EN/KO`).
- [ ] Quote/reply turnaround (`RESPONSE_QUOTE_REPLY_EN/KO`).
- [ ] Lead time and booking/start requirements (`RESPONSE_START_EN/KO`).
- [ ] Rates/quote policy, travel, tax, invoice currencies, payment timing, cancellation and after-hours conditions (`BUSINESS_PAYMENT_TERMS_EN/KO`). Do not use the reference's 30-day or VAT statements without confirmation.
- [ ] Verified public statistics with date, definition and evidence: engineer count, response figure, contracted cover and quote figure (`STAT_ENGINEERS_EN/KO`, `STAT_RESPONSE_EN/KO`, `STAT_CONTRACT_EN/KO`, `STAT_QUOTE_EN/KO`). Do not fill a statistic merely to match a reference number.
- [ ] Actual IT Desk entitlements, minimum durations, plan bands, visit counts and hardware/licence exclusions. These remain separately marked reference formats; they are not automatically approved by supplying generic company details.
- [ ] AI engagement terms, actual skills, permitted demo/repository and support scope.
- [ ] Data-erasure standards/tools, validation, failed-drive handling, chain of custody, disposal partners' licences, certificates and retention. No standards certification or licensed partnership is assumed.
- [ ] Case-study publication rights, actual outcomes, client consent and redaction requirements for all three cases. Reference-attributed content remains pending until approved.

## Delivery and privacy activation

- [ ] Approve the provider evaluation in `environment-setup.md` (Resend adapter prepared; no account created).
- [ ] Approve a sending domain/address and complete provider-side domain verification. Provide `CONTACT_FROM_EMAIL` privately.
- [ ] Approve the real receiving inbox (`CONTACT_TO_EMAIL`) and an authorized test recipient. It may differ from the public enquiry address.
- [ ] Explicitly authorize real test emails before any live delivery test. None has been sent.
- [ ] Choose and authorize distributed abuse control. The prepared adapter uses an Upstash Redis REST endpoint; no Redis account/database has been created or connected.
- [ ] Review hosting, mail and rate-store processors/locations, enquiry and log retention, international transfers, privacy contact, access/deletion requests and security practices.
- [ ] Approve final English and Korean privacy notices and effective date. Current notices are drafts for an inactive review site. Set `CONTACT_PRIVACY_APPROVED=true` only after the actual operating policy is reviewed and reflected in those notices.
- [ ] Add secrets in local private environment/Vercel settings, not public config or chat: `RESEND_API_KEY`, `CONTACT_TOKEN_SECRET` (at least 32 characters), `UPSTASH_REDIS_REST_TOKEN` and provider endpoint.
- [ ] After all prerequisites, authorize `CONTACT_DELIVERY_ENABLED=true`. Missing prerequisites keep the endpoint closed; noindex remains enabled independently.

## Asset approval

- [ ] Supply authorized files and ownership/use permission listed in `asset-inventory.md`.
- [ ] Approve English/Korean capability PDFs and brochure content before enabling downloads.
- [ ] Approve final QR destination; confirm the image decodes to that destination.
- [ ] Review the actual draft PDF outputs, genuine image crops and social images after final identity/content is supplied.

The typed config is `src/lib/business-config.ts`, instantiated server-side in `src/lib/site-config.ts`. Environment updates require a restart/rebuild for statically rendered pages. It updates shared contacts/footer, home facts/statistics, response and quote/payment wording, company facts, biography/credentials and Organization structured data. It does not turn unverified case narratives, legal policies or service entitlements into approved claims; those require the separate approvals above. Static Korean social artwork must be regenerated if branding changes.
