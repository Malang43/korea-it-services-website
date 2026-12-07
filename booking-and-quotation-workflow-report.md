# Booking and quotation workflow

Routes: /book-engineer/, /ko/book-engineer/, /get-quotation/, /ko/get-quotation/. Existing /contact/ routes use the quotation form.

1. Requirements: service, country/city, site, preferred date/time in Asia/Seoul, duration in hours, engineer count and technical level. Booking requires site/date/time; quotation allows them to remain optional.
2. Engineer options: recommend a suitable engineer by default. Only publication-approved entries appear. Search spans region, service, skills, level and language. Preferences are requests, never confirmed availability.
3. Contact: name, company, business email and international phone required. Optional WhatsApp, technical/access requirements and notes. WhatsApp contact needs consent. No credentials or confidential configurations.
4. Review: complete summary, pricing upon confirmation, privacy acknowledgement and nonbinding request terms. Back navigation preserves entries in memory. No personal data is stored in browser local storage.
5. Submit: server validates and sends owner notification first, then acknowledgement. References OIT-BKG-UUID / OIT-QTE-UUID. Complete failure keeps the form, reports no confirmed receipt and allows retry. Owner accepted/customer failed shows an accepted request with explicit acknowledgement failure. Neither provider acceptance nor acknowledgement means dispatch or contract confirmation.

No durable database. Netlify Forms evaluated but not enabled: Next.js runtime integration and operational handling need independent verification before being represented as a backup. Recovery: Zoho inbox when delivered, Resend logs when accepted, otherwise retained browser inputs and a retry using the same request ID. Do not refresh the page after an uncertain submission; email info@onsiteitdesk.com with the reference when available. Provider idempotency is time-limited; avoid blindly resending old requests.

Owner manually coordinates engineers, pricing, travel and scheduling. WhatsApp links open the app; the person must press Send. No public business number has been supplied.
