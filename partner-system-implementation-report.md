# Partner and structured enquiry implementation

Local implementation review — 12 December 2026. No commit, push or deployment was performed. Production remains at 4f34ba3f3ab30a6c90896cc38f581f552b260697. No hosting plan, DNS, credits or production secrets were changed.

Bilingual routes `/become-a-partner/` and `/ko/become-a-partner/` accept ten applicant types: independent engineers, local support companies, subcontractors, international MSPs, integrators, network installers, data-center partners, fiber specialists, equipment suppliers and qualified disposal providers.

Forms collect name/company, email, validated international phone, country/region, optional HTTPS website/profile, specializations, experience, interests, message and privacy consent. Equipment adds category, manufacturer, model/part number, quantity, destination, date and requirements. Retirement adds asset details, destination, disposal/data requirements and optional date. No file upload, CV storage, partner directory or automatic acceptance is introduced.

Review/edit retains entries. Submission uses the existing `/api/contact/` route and fixed business recipients; applicant-provided URLs are validated but never fetched. Browser/API validation bounds all strings and quantities and rejects invalid enums, control characters, bad dates, unsupported URL schemes and unexpected enquiry fields. Standard origin/content-type/body-size/challenge/honeypot/idempotency/activation checks remain in force. Local delivery is disabled by default. Request retry keys remain stable for the same content and reset on changes. Double clicks are locked synchronously.

Owner and applicant get localized manual-review messages with escaped input, legal identity and no promise of work, stock or contract. New reference categories PRT/EQP/DEC distinguish enquiry types. Booking and quotation paths remain BKG/QTE.

Six bilingual form journeys passed review/edit, E.164 normalization, duplicate-click protection and intercepted success. Backend tests cover all six language/type combinations, provider failures and safe retry/routing. No actual provider messages were sent. Existing live mail credentials and recipients were preserved. Real inbox confirmation remains a production smoke-test limitation.
