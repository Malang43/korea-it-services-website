# Security audit — Stage 6

The registry recovered: `npm audit --json` completed with **zero reported vulnerabilities** (443 dependency entries in npm's report). Evidence: `verification/stage-6/npm-audit.json`. This is a point-in-time advisory check, not proof that software has no vulnerabilities. No audit fix, force upgrade or new project dependency was introduced. Browser/Lighthouse/axe and font tooling are temporary outside-repository tools; generated font/map assets are checked-in build inputs.

## Reviewed controls

The existing Node contact endpoint uses server-only provider credentials, gated delivery/privacy approval, fixed recipient/sender, validated reply-to, plaintext messages, bounds/allowlists, a streamed 24 KB limit, JSON-only requests, exact Origin checks and no permissive CORS. Signed expiring challenges, minimum elapsed time, a honeypot and durable Redis counters provide layered spam resistance. Per-IP keys are HMAC-derived with expiry; failed rate storage closes delivery. Provider idempotency uses request ID plus normalized payload. Errors are generic and enquiry bodies are not logged by application code. Resend acceptance is not proof of inbox delivery.

Ten server/config groups were rerun with mocked provider/rate-store transports. Browser form checks use explicitly intercepted responses. Real service credentials, Redis/WAF behavior, delivery and privacy practices remain untested. Challenges are not single-use CAPTCHA tokens; sophisticated abuse can acquire fresh challenges or rotate IPs. Off-Vercel development deliberately shares one local rate bucket rather than trusting caller IP headers. Vercel proxy/header trust and rate-store atomic behavior need genuine deployment tests before delivery opens.

Response headers include CSP, frame denial, nosniff, referrer policy, restricted camera/microphone/geolocation permissions and noindex while gated. HSTS activates only for a configured HTTPS origin, without includeSubDomains or preload. CSP uses self-only resources with data/blob image support and denies objects/framing; inline scripts/styles remain allowed for static Next hydration. It is **not a strict nonce/hash CSP**. A stricter policy requires separate measured engineering and deployment testing. Do not weaken the policy to accommodate unreviewed tracking scripts.

## Secrets, privacy and deployment

Only `.env.example` exists; no real credentials were supplied. `.env*`, `.vercel`, node_modules and build outputs are ignored. Use server-only Vercel variables for private values, never NEXT_PUBLIC. Public business/origin settings intentionally appear in rendered output. Static pages and indexing variables require rebuilds. No enquiry database or application body logging is implemented, but hosting/provider access logs and processor retention still require owner review. The draft privacy notices must reflect actual processors, retention and rights before activation.

Noindex is a search signal, not authentication. Public previews can disclose draft content if deployment protection is not enabled. Review Vercel project permissions, preview protection, secret rotation, provider domain verification, recipient access and incident handling before launch. Do not commit `.env.local` or live enquiry logs. Future image/PDF uploads must be screened for client identifiers and metadata.

Remaining security work: live endpoint/proxy/rate-store tests; inbox/bounce/idempotency checks under explicit authorization; privacy approval; hosting configuration and TLS review; repeat advisory scan close to release. No penetration-test, legal-compliance or exhaustive security certification is claimed.
