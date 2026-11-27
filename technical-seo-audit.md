# Technical SEO audit — Stage 6

Scope: 30 English/Korean HTML routes, local production build, 27 November 2026. This is a technical preparation audit, not authorization to publish. See `page-seo-inventory.csv`, `keyword-map.csv` and machine-readable evidence in `verification/stage-6/`.

## Implemented

- One allowlist supplies 15 page pairs. Each page has server-rendered content, one meaningful H1, page-specific title/description, canonical, Open Graph and Twitter card. English search summaries are now concise instead of reusing long hero paragraphs. Three case-study search titles are shorter; visible headings remain unchanged.
- Canonical and social URLs resolve against `NEXT_PUBLIC_SITE_URL`. Each locale canonicalizes to itself; reciprocal en/ko and English x-default alternatives remain page-specific. Neither locale canonicalizes wholesale to the other. HTML language is en or ko. No automatic browser-language redirect is introduced.
- Shared entity graph supplies Organization, bilingual WebSite, localized WebPage/AboutPage/ContactPage and BreadcrumbList. Actual service pages additionally reference Service with a stable ID/provider. All relationships use the configured origin. No LocalBusiness, Review, AggregateRating or unverified address/credentials are added.
- A custom bilingual global 404 handles unmatched routes in the existing multiple-root-layout architecture. The installed Next guide requires the experimental `globalNotFound` flag for this convention. Actual status, noindex and navigation are tested; retest this experimental convention when upgrading Next.
- Existing trailingSlash redirects use 308. There are no invented legacy-URL redirects or blanket redirects hiding missing pages.
- Sitemap generation includes all 30 eligible page URLs with en/ko/x-default alternatives **only after publication approval**. No invented lastModified dates, priorities or change frequencies. API, social-image endpoints and verification files are not sitemap pages.

## Deliberate indexing policy

`src/lib/indexing.ts` is shared by metadata, sitemap and response headers. Public indexing requires all of:

1. A production build (`NODE_ENV=production`).
2. Neither Vercel preview nor development environment.
3. `SEARCH_INDEXING_APPROVED=true`.
4. `CONTENT_PUBLICATION_APPROVED=true`.
5. An explicit valid HTTPS origin in `NEXT_PUBLIC_SITE_URL`, without credentials, path, query, fragment or loopback hostname.

Both approval flags remain false/unset. Current HTML and response headers retain noindex/follow. Current sitemap is intentionally empty and robots omits its discovery directive. Crawling remains allowed so compliant engines can read noindex; robots disallows API and verification paths. This is not access control: use Vercel deployment protection for private drafts.

The same production gate applies outside Vercel. Changing origin/approval variables requires rebuilding; do not reuse a preview build as an indexable production artifact. Synthetic tests exercise the approved branch without serving an indexable site. The fixture origin is deliberately `example.invalid` and must never be deployed.

## Content and linking review

Existing visible section order, service terminology, FAQs, tables and context links remain intact. The service overview owns broad field-support queries; office retainers, GPU deployment, retirement and vendor coordination have separate intent. Work detail pages target individual project topics rather than competing as broad service landing pages. Each page has incoming internal links; equivalent-language links add discovery but do not replace contextual service/case links.

Recurring navigation, scope caveats and footer copy are expected template duplication. English/Korean equivalents are translations with reciprocal alternatives, not duplicate pages to collapse. Case narratives remain attributed to the reference and pending publication permission; these must not be marketed as verified company evidence. Privacy and capability documents remain explicit drafts. Do not add FAQ schema merely because a list of questions exists; no rich-result entitlement is claimed.

## Remaining launch blockers

The default canonical origin remains localhost:3000, intentionally different from the test server on 3001. An owner-approved live Vercel domain is required before deployment; the reference domain must not be substituted. Authorized project imagery, logo/favicon, QR and PDFs are missing. Existing image placeholders communicate that fact and are not counted as genuine project evidence. Static Korean social art must be regenerated if the company branding changes. Business identity, coverage/commitments, case rights and legal policy need approval. Review final metadata against approved facts before enabling either indexing flag.

Automated checks establish local syntax, reciprocal links, response behavior and graph relationships; they do not establish search-engine canonical selection, indexing, rich results or rankings. Those require a live approved deployment and owner accounts.
