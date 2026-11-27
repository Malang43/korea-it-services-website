# Environment and delivery setup

## Stage 6 publication controls

Stage 7 safety guard: when `VERCEL=1` or `VERCEL_ENV` is set, configuration rejects a missing/non-HTTPS/loopback `NEXT_PUBLIC_SITE_URL`. Set the approved Vercel HTTPS origin explicitly before a hosted build. Local review alone may use localhost. A GitHub push does not set this variable or authorize deployment.

Set `NEXT_PUBLIC_SITE_URL` to the approved HTTPS Vercel origin before a deployment, then rebuild. The origin controls all canonical, hreflang, social, schema and sitemap URLs; changing to a custom domain later does not require individual page edits. Do not use the reference company's domain as a replacement origin.

The owner-confirmed Stage 9 production origin is `https://korea-it-services-website-4dav.vercel.app`. Set that exact value in Vercel for the intended environment and rebuild through the owner's approved workflow. The hostname without `-4dav` is unavailable. This setting does not authorize indexing: keep both publication approval flags false. Local production verification may use this origin for metadata while serving pages on localhost; verify the network URL and advertised metadata URL separately.

`CONTENT_PUBLICATION_APPROVED` and `SEARCH_INDEXING_APPROVED` default to false. Both must be explicitly true on a production build with a valid HTTPS origin before pages can become indexable or the 30-URL sitemap can be emitted. Vercel preview/development always remains noindex. Current local settings remain noindex. Content approval includes actual identity, case rights, authorized assets and the final privacy notice, not merely completion of layout code. Rebuild after changing any origin/indexing settings; keep approvals scoped to production only.

Korean common glyphs and the English subset are generated from the licensed original; regenerate using `scripts/subset-font.py` and `scripts/subset-korean-font.py` after copy changes to retain small downloads. Temporary fonttools/Brotli tooling is needed only to regenerate, not for npm builds. The complete Korean unicode-range fallback remains available for newly supplied characters. `scripts/map-svg.py` creates the cacheable land layer from the existing public-domain dots. See adjacent font/map license notices.

Use `production-launch-checklist.md` and `search-engine-submission-guide.md` after separate deployment/publication authorization. None of these instructions activates delivery, indexing, GitHub or Vercel automatically.

No external account was created, no email was sent, no secret was supplied and nothing was deployed. `.env.example` contains names and safe defaults only. `.gitignore` excludes `.env*` except `.env.example`, as well as build/cache/deployment outputs. Keep credentials in `.env.local` or the approved deployment's environment settings; never use NEXT_PUBLIC names for provider tokens.

## Local review

1. Use the existing project and installed dependencies. Copy `.env.example` to `.env.local` only when approved values are available; do not replace pending fields with the reference company's details.
2. Set approved public values listed in `business-information-required.md`. Display names default to the approved Kuro Tech presentation. Both locales' legal/contact details remain pending when empty.
3. Keep `CONTACT_DELIVERY_ENABLED=false` and `CONTACT_PRIVACY_APPROVED=false` for review. The form remains interactive for entering information, but submission is disabled and explains that no request can be sent. `GET /api/contact/` returns `{enabled:false}` and does not contact a provider or rate store.
4. Run `npm.cmd run lint`, `npx.cmd tsc --noEmit`, `npm.cmd run build`, then `npm.cmd start -- --port 3001` for production verification. The canonical review origin remains NEXT_PUBLIC_SITE_URL, not automatically the port used by the test server.
5. Environment changes require rebuilding/restarting statically rendered pages. Noindex is hard-coded in metadata and response headers independently of contact delivery.

## Provider evaluation

Resend is a prepared adapter, not an activated service. The official API supports sending through a server-side POST, reply-to and an idempotency header, so native `fetch` is sufficient; no SDK dependency was added. A verified sending domain, authorized recipient, actual privacy/retention review and explicit real-test authorization are required. Alternatives may be chosen before activation; provider-specific payload and acceptance handling live in `src/lib/contact-server.ts`.

Sources checked: [Resend send-email API](https://resend.com/docs/api-reference/emails/send-email), [Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys), [Upstash REST API](https://upstash.com/docs/redis/features/restapi), [Vercel forwarded IP](https://vercel.com/docs/headers/request-headers#x-forwarded-for), [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting). Prices, plan suitability, data residency and retention have not been approved; no paid account or external configuration is authorized by this code.

## Delivery prerequisites

Only after the owner authorizes services, approves actual privacy notices and permits a real test:

- `NEXT_PUBLIC_SITE_URL`: approved HTTPS production origin. There is no deployment step in Stage 5.
- `CONTACT_PROVIDER=resend`.
- `CONTACT_FROM_EMAIL`: one approved mailbox on the verified sender domain. Do not use visitor input as From.
- `CONTACT_TO_EMAIL`: one approved enquiry recipient. Visitors cannot override it.
- `RESEND_API_KEY`: server-only key restricted to the approved sending domain where possible.
- `CONTACT_TOKEN_SECRET`: a private random secret of at least 32 characters, used for signed short-lived form sessions, HMAC IP buckets and payload idempotency. Generate/store it privately; do not paste it in documentation.
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`: authorized HTTPS Upstash database endpoint/token. The adapter validates the expected host and uses an atomic Lua INCR/EXPIRE counter. No database has been created. Use a separately approved equivalent adapter if choosing another durable service.
- `CONTACT_PRIVACY_APPROVED=true` only after final notices match real processors, transfers, logs, retention and rights handling. Existing notices describe an inactive preview and must be revised before activation.
- `CONTACT_DELIVERY_ENABLED=true` is the final explicit switch. All other prerequisites are still required; a missing/malformed value leaves delivery disabled.

Before deployment, authorize and run actual mail tests, check provider delivery/bounce events and the receiving inbox, inspect live forwarded IP behavior and distributed throttling, configure WAF protections, re-review privacy, and supply approved assets/business values. A mock provider's accepted result is not proof of delivery. None of these live checks has been claimed complete.

## Security and rate behavior

- The Node App Router endpoint supports GET status/challenge and POST JSON only; no delivery secrets enter the client bundle. API responses are no-store.
- POST requires an approved Origin. Localhost test origins are accepted only off Vercel; there is no wildcard CORS. On Vercel configure the intended origin rather than trusting forwarded host headers.
- Body streaming stops above 24,000 bytes; input fields have required/type/length/control-character checks, stable service/urgency allowlists and locale validation. Messages are sent as plain text. Subject and recipients are fixed server-side; visitor email is a validated reply-to.
- Signed sessions require a two-second fill interval and expire after 30 minutes. A hidden honeypot rejects populated bot fields without displaying success. These are abuse controls, not a guarantee against all bots; a CAPTCHA/WAF may be added after choosing an approved service.
- The rate store permits five send attempts per client IP per 15 minutes and twenty challenge requests. It stores a keyed hash of the IP, not raw enquiry content, with a 15-minute expiry. Vercel's overwritten x-forwarded-for supplies the IP; off Vercel all local requests share a local bucket. A rate-store outage fails closed. In-memory counters are deliberately not represented as production-safe distributed protection.
- Resend acceptance requires an HTTP success with a nonempty provider message ID. Only then does the UI state that the delivery service accepted the enquiry, without claiming inbox delivery or a booking. Failures/timeouts preserve entries; ambiguous failures never claim "nothing was sent". Retries from the same form retain a request UUID and keyed payload idempotency. A new page/session is a new submission.
- Security headers include nosniff, frame denial, restricted referrer/permissions, noindex and a baseline CSP. Next's static inline hydration/styles require unsafe-inline in this implementation; it is not a strict nonce CSP. HTTPS origins receive HSTS without an unapproved includeSubDomains policy. Provider requests occur server-side, so client connect-src remains self.
- No application code logs enquiry content or secrets, and no enquiry database is created. Hosting/provider logs and provider-side storage still need a real retention review. The final policy must cover rate-control data and actual mail processing.

## Assets, PDFs and verification

Use `asset-inventory.md` for paths, formats, aspect ratios and rights requirements. QR destination validation and genuine-photo crop acceptance remain pending. Approved PDFs are separate public assets; generated draft PDFs remain in verification only. Print CSS uses A4 with 16mm margins, grouped sections, embedded project fonts and draft marking on every page.

Local verification scripts live in `verification/stage-5/`. Provider/rate-store tests inject mocked transports and use example.invalid addresses; they never send real emails. Browser tests mock the API only when testing enabled form states. Temporary Playwright and PDF inspection tools are outside the project and are not production dependencies. `scripts/generate-map.py` regenerates dot data from the retained public-domain GeoJSON.
