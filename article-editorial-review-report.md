# Editorial review:30 complete bilingual articles

15 December2026. The package contains **30 complete English articles and30 complete Korean counterparts**, approximately23,223 English words in total. These are fully written articles, not briefs. The original eight were expanded while retaining their slugs;22 new original articles address the requested remaining subjects. All records remain unscheduled drafts in the development CMS.

## Research and intent

Preparation reused `competitor-research-report.md`, the50-domain public sample, `master-keyword-library.csv`, commercial keyword implementation, keyword-to-page mapping, the100-URL reconciliation, approved engineer profiles and the existing editorial calendar. No competitor crawl, paid keyword/backlink research or invented search-volume estimate was added. `blog-keyword-mapping.csv` assigns distinct bilingual primary terms, related terminology, metadata and canonical URLs.

Articles explain selection, readiness, work orders, diagnosis, handover or buying decisions. Existing service pages retain transactional service descriptions. Closely related topics are differentiated: rack execution versus pre-install readiness; international partner evaluation versus dispatch operations; import/shipping versus exact spare-part sourcing; network vendor preparation versus a generic switch cutover. No new thin location pages or fabricated offices were created.

## Length and substance

English counts range from567 to929 words, including introductions and headings. Seventeen articles reach800 words or more; other focused answers are shorter rather than padded, and two technical pieces are close to800. Counts per article are in `30-day-blog-content-plan.csv` and `verification/blog-monthly/content-validation.json`. The600-word IMAC explanation, for example, covers the actual install/move/add/change/dispose boundaries without adding an unrelated technical tutorial. There is no claim that every article contains1,500 words.

Every Korean article carries the corresponding technical responsibilities, examples, stop conditions and next steps. Automated checks confirm Korean text in each heading and paragraph and reject encoding replacement runs; they do not certify human translation quality. A Korean enterprise-IT reviewer should read every version for terminology, tone and substantive equivalence. The corrected encoding issue in nine supplementary passages was caught before import and is absent from the validated imported package.

## Editorial choices and commercial accuracy

- Attribution is `Onsite IT Desk Editorial`. Approved engineers are relevant links, not invented authors, reviewers or certification holders.
- Hypothetical situations are explanations, not customer case studies. No personal experience, completed project, testimonial, response SLA, vendor partnership or guaranteed stock was invented.
- Pricing references are checked against `src/lib/pricing.ts`: standard L1 USD39/hour, L2 USD59/hour, L3 USD79/hour; approved individual rates retained; applicable travel capped atUSD79 per eligible visit, with actual charges confirmed. Package proposals are not described as approved products. No new surcharge or discount was introduced.
- All30 use approved existing WebP assets with descriptive bilingual alternative text. They are identified as illustrative and not presented as customer-project evidence.
- Body paragraphs use natural contextual internal links;134 localized link occurrences passed route checks. Every engineer ID also matches a relevant approved service category. The related-reading component includes only approved, due articles and excludes drafts/future content.
- H1 is the article title and sections use H2 without skipping levels. These drafts do not need artificial H3 subheadings; no heading level is added solely for keyword repetition. Article and BreadcrumbList structured data, canonical and bilingual hreflang use the existing reader. Unscheduled previews do not fabricate `datePublished`.
- Metadata, primary terms and source records exist for both languages; there is no hidden meta-keywords tag or public keyword dump. Direct answers appear near the relevant section headings. Different topics use different section organization; no repeated generic introduction or conclusion was generated.

## Source verification

All15 distinct reference URLs returned HTTP200 in the local verification batch. The register contains official Microsoft, Cisco/Meraki, Dell, NIST, Fluke Networks, CISA and Korea Customs material, plus clearly labeled first-party pricing/booking/partner terms. Exact URLs, response status, final URL and timestamps are in `verification/blog-monthly/reference-verification.json`.

HTTP200 establishes retrieval, not endorsement or complete editorial verification. Confirm the relevant model, product version, customer deployment mode and current organizational policy before approving technical instructions. Import/shipping articles direct product-specific compliance and tax questions to the responsible importer/broker instead of inventing legal advice. Industrial work explicitly preserves the IT/OT and qualified-safety boundaries.

## Preview and acceptance evidence

Open `verification/30-day-blog-preview/gallery.html` for all60 private article previews and2 resource hubs. They render the actual article component, including contextual anchors, images, metadata review fields, Article/BreadcrumbList JSON and escaping checks. These saved-file previews are clearly marked private/offline; they do not prove live Netlify delivery or indexation. Source HTML is escaped, and unsafe link schemes do not become anchors.

`verification/blog-monthly/content-validation.json` records metadata, source/reference presence, text encoding, unique slugs/titles/primary intents, existing internal destinations, image files and synthetic1/7/30 daily scheduling. Approval-only empty-date records stay private, dates changed after approval invalidate the digest, and withdrawing a synthetic due article removes it. The synthetic approvals exist only in test memory; no actual CMS record was approved.

`verification/blog-monthly/import-acceptance.json` proves the real development import: eight preserved identities revised,22 inserted,30 draft records read back field-for-field, zero approved/scheduled/published and zero approved-projection records. The pre-import backup remains under ignored `verification/cms-backups/`. Later normal edits must use the protected editor and revision checks rather than rerunning the one-time import.

The focused rebuilt-interface check passed:30 unscheduled drafts, seven/all/clear selection, six bilingual previews, matching metadata/alt text, contextual links, mobile overflow checks and60 draft HTTP404 routes. Eight actual interface screenshots are in `verification/blog-monthly/browser/gallery.html`; the ledger is `verification/blog-monthly/browser/results.json`. No JavaScript/hydration errors or database changes occurred. Prior14 database and12 local HTTP/cache acceptance checks remain valid baseline evidence; they were not relabeled as new30-article browser tests. Actual Netlify runtime/cache and production XML are later release checks.

## Required human decisions

Review each article's scope, factual usefulness, Korean readability, source currency, image appropriateness, engineer relevance and conversion action. Confirm commercial statements with the business representative. Approve a real launch-relative first-publication date only after editorial and production authorization. `article-publication-schedule.csv` is an inactive offset plan, not an active queue. No article approval is implied by automated checks, successful import or a local preview.
