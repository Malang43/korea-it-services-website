# SEO production launch checklist

7 December 2026. **Search launch is not approved and indexing must remain disabled.** This SEO code release is separate from publication approval. The existing automatic email integration remains in service.

## Before the consolidated push

- Preserve rollback commit `7ebf77e31bf11f90ee9c9a3243c0cbfc49685077`.
- Review the diff for scope: metadata, schema, publication policy, bilingual editorial content and associated font/social assets only; pricing copy changes do not alter calculation logic.
- Run lint, TypeScript, production build, pricing/publication policy tests, mocked email tests, browser route checks, mocked form regressions and accessibility checks.
- Verify all 80 content routes, matching locales, exact canonicals, one H1, valid JSON-LD, image alt attributes and internal links.
- Confirm `SEARCH_LAUNCH_APPROVED` is absent or false. No email configuration, account, DNS or analytics changes are needed.

## Deployment verification

The single SEO commit should deploy through the existing main-branch Netlify integration. Verify the served `build-commit` meta value matches the pushed commit, not merely the GitHub branch tip. Verify 80 content routes, three new Korean social images, noindex metadata and headers, empty sitemap and no sitemap advertisement in robots. Check the booking and quotation pages without submitting unnecessary requests. A deployment hash alone does not prove every email has been delivered; this task uses mocked regressions and preserves the delivery code.

## Owner approvals before indexing

1. Approve the final English and Korean content, actual business identity and all public photographs/experience claims. Obtain native Korean editorial review if required by the business.
2. Review the existing privacy notice against the live collection of customer data, hosting and email processors, retention and contact rights. The legal-draft page remains noindex, but noindex is not a privacy or legal compliance control. This SEO task does not claim to provide legal review.
3. Verify the existing consent, recipient, anti-spam, rate-limit and manual confirmation behavior remains appropriate for public enquiries. Do not weaken any email gate just to enable search.
4. Explicitly approve search launch. Only then set all three approval variables true in Netlify Production and rebuild, following [the exact setup guide](google-naver-bing-setup-guide.md).
5. Verify eligible production pages have `index, follow`, no global noindex response header, and the sitemap contains 76 canonical URLs. Privacy/contact duplicates and private endpoints remain excluded. Preview/branch builds must still return noindex even with inherited approvals.
6. Complete ownership verification in the owner's search accounts, submit the approved sitemap, inspect priority pages and monitor actual indexing and errors. No search engine inclusion or ranking guarantee is made.

## Rollback

To stop search publication, set `SEARCH_LAUNCH_APPROVED=false` in Production and rebuild. Confirm noindex headers/meta and an empty sitemap. Engines may retain already indexed URLs until recrawled; use their authorized removal tools if urgent.

To revert the implementation, restore the previous successful Netlify deploy, or create a normal reviewed revert commit for this consolidated SEO commit. Do not reset shared main history or overwrite unrelated local reports. Reverting to the prior commit restores its hardcoded indexing lock. The email integration is unchanged in either version. Do not change working email environment variables for an SEO rollback.

Delivery status and any verification limitations are reported in the final task response and technical audit; account-only search metrics and DNS ownership remain manual owner actions.
