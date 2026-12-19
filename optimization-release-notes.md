# Production optimization release — 19 December 2026

The owner authorized implementation, push and normal production deployment. This release changes presentation, request intake and article date semantics. Production CMS data, schedule timestamps, environment settings, pricing, engineer identities, profile slugs and portraits are preserved.

Changes:

- Shared desktop header/content/hero widths and fluid gutters, with a 1920px reading canvas and existing compact mobile gutters.
- One reusable coverage component on home and interior pages. Natural Earth 1:10m geographic boundaries replace the prior map illustration; all 53 polygons fit the projected extent. Coordinates and boundaries share the same Mercator transform. Seoul, Incheon and Busan are marked from confirmed public engineer records; Gyeonggi-do is identified in the region selector. Other cities require availability confirmation. Markers are not offices or facilities.
- Single-page booking intake: engineer or matching assistance, name, email, telephone/WhatsApp number, actual service location and project requirements. Company and date are optional. Existing engineer rates, query selection, privacy consent, international phone validation, challenge/honeypot, origin checks, stable retry identity and notifications remain. Unknown hours/headcount stay blank and produce no fabricated price total. The quotation flow remains separate.
- Booking dependency trace: RequestForm → /api/contact/ → validateRequest → emailTemplates → existing notification provider. This route does not insert booking records into Supabase. Supabase article integration and existing records remain intact; no migration is required.
- Five authentic infrastructure photographs now show more varied equipment. Three-second carousel, watermark and responsive derivatives remain; subtle CSS tonal adjustments preserve originals. Controls are discreet, keyboard accessible and respect reduced motion. Public photo descriptions replace owner/editorial wording.
- Technology strip restores its duplicated, continuous CSS loop, with no normal scrollbar. Hover, keyboard focus, global pause and reduced-motion behavior remain available.
- 24/7 wording now describes request intake, with assignment, dispatch and response subject to confirmation.
- Public article revisions use explicit publicModifiedAt, set by server editorial logic only after substantive changes to previously public content. Draft saves/approval/scheduling updatedAt values are not public revisions. With no verified public revision, visible update dates, Article.dateModified and OG modified time are omitted; sitemap lastmod uses actual publication. Existing approval digests remain compatible when the optional field is absent. All existing publication timestamps are retained.

Graphify:

A local code-only AST graph was built from src, excluding environment files, private sources, generated builds and dependencies. Queries/importers traced booking, validation, article rendering, sitemap and entity dependencies. Incremental refresh processed 24 changed code files and retained 174 unchanged files. The resulting graph contains 841 nodes and 2,966 edges. Graphify's synthetic benchmark estimated 11.1× less query context than reading the whole corpus; actual session token savings were not measured. No new optimizer or paid service was installed. Graph artifacts remain local in graphify-out.

SEO / AEO / GEO:

Existing Organization, Service, Person, ProfilePage, Article and Breadcrumb graphs, verified sameAs links, contextual service/engineer/article links, canonical and EN/KO alternates are retained and tested. All 20 profile URLs remain unchanged. Robots permits search crawling through the general rule while retaining the existing separate GPTBot training policy. No speculative AI files, duplicate pages, unsupported authority claims or indexing submissions were added.

Daily publication is preserved: 18 December 2026–16 January 2027, 09:00 Asia/Seoul, both languages together; Tuesday/Friday policy from 19 January. Additional approved bilingual topics will be needed after the original 30. This release does not rewrite CMS approvals or recreate scheduling.

Validation evidence is in verification/optimization, with the existing profile suite in verification/phase2. Tests include TypeScript, full lint, production build, 20 profile / 14 service checks, 92 responsive checks, 34 profile/service accessibility scans, the 12 requested widths in both languages, bilingual single-page mocked submissions, quotation/calculator regressions, date/history and schedule guards, actual Chrome/Edge at 100/125/150% browser display-scale emulation, link checks, structured data and performance observations. Firefox is not installed. Physical Windows display settings and manual browser zoom were not changed; native OS configurations are not claimed tested. No real customer notification or unwanted production booking is created by tests.

Map provenance: [Natural Earth data](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/), [public-domain terms](https://www.naturalearthdata.com/about/terms-of-use/). Pinned source URL, SHA-256, projection and attribution are recorded in public/licenses/korea-service-coverage.json. Regeneration uses scripts/prepare-service-map.py and the downloaded source at verification/optimization/ne-countries.geojson.

Screenshots: verification/optimization/before-home-{390,768,1366,1920}.png and after-home-{en,ko}-{width}.png, plus after-map-{en,ko}.png and after-booking-{en,ko}.png. Final production receipts and findings are recorded separately in optimization-release-report.md after deployment.

Dot follow-up: continue the existing Search Console request/quota work; inspect recrawled article dates and profile canonical/indexing reports. Supply verified project evidence and additional reviewed bilingual topics rather than creating repetitive SEO pages. Rankings, indexing and AI citations are not guaranteed.
