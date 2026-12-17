# Balanced corporate design and SEO release — 17 December 2026

The owner's latest color correction supersedes the yellow-led recommendation in the consolidated brief. White and warm neutrals remain the main surfaces; technical blue and graphite provide corporate structure. Muted gold is limited to the hero booking action, heading emphasis and small details. Emergency support uses a quiet green surface, profiles stay white, and the footer is graphite. The 60/30/10 direction is a visual hierarchy, not a pixel-count claim.

## Design and existing behavior

- Preserve the approved laptop/location-pin logo, compact bilingual navigation, partner action, engineer identities, pricing and manual booking confirmation.
- Replace the generated hero and service previews with existing licensed stock and owner-approved technical photography. The hero carries a visible stock-photo credit; provenance remains in the existing image inventory and asset license document.
- Use open service rows, a warm-neutral engineer area, a graphite three-step process, an editorial resources list and a two-column booking brief/checklist. These layouts avoid repeating one card treatment throughout the page.
- Keep technical blue booking buttons, white outlined secondary actions and green WhatsApp buttons. Gold buttons have dark text.
- Retain the ten complete bilingual CVs, distinct biographies, technical skill explanations, FAQs, genuine qualification safeguards and related service links. Lee remains first, Deep second. Their confirmed secondary language now displays the complete **Advanced Professional** label; native/advanced badges retain separate accessible colors. No unconfirmed proficiency or employer claims were added.
- Add crawlable engineer-name links and coverage-page links to all ten profiles, preserving popup previews and engineer-specific booking URLs. Clarify the independent network model.
- Add a keyboard-operable technology animation pause/resume control. Pause on focus/hover and honor reduced motion. Preserve immediate access to server-rendered content.

## SEO corrections

- Remove only the two public contact routes from the explicit response-header noindex list and contact from the shared page eligibility exclusion. Production launch gates and private/admin/API/verification/privacy exclusions remain intact. Both contact pages consequently enter the eligible bilingual sitemap.
- Keep sitemap publication request-driven. The expected pre-publication sitemap contains **104** canonical public URLs; all thirty published article pairs plus the populated hubs would produce **166**. Synthetic due/future checks verify the transitions without changing actual CMS schedules.
- Add representative crawlable images to resource Article JSON-LD. Complete the original checklist/network-readiness guide dates using their 28 November repository publication inventory; retain 7 December dates for later field guides. Only explicitly material page changes receive new sitemap dates, not every page on deployment.
- Point RSS discovery and visible links at the final `/blog/feed.xml` and `/ko/blog/feed.xml` URLs, avoiding trailing-slash redirects.
- Preserve canonicals, reciprocal EN/KO/x-default alternates, profile Person/ProfilePage markup, public URL identities and intentional redirects.

## Acceptance evidence

Evidence is local under `verification/balanced-release/` and the existing verification directories. It is excluded from Git and production tracing.

- Production build and TypeScript pass; full lint passes. Exact-secret scan reports zero exposed files; production dependency audit reports zero vulnerabilities.
- Browser acceptance: twenty bilingual profile pages, twenty profile popups, fourteen service pages, bilingual customer booking routes and protected admin entry; 153 review captures. The final focused check additionally verifies filtering, keyboard pause, mobile menu, ten coverage links, CTA alignment and reduced motion.
- Accessibility: 36 route/viewport axe WCAG A/AA checks report no violations; final updated homepage checks also pass. Automated results are not a complete accessibility certification.
- Built-page audit: 106 pages, no broken internal links, fragment failures, missing image alt attributes or orphan pages. HTTP audit: 106 bilingual routes with unique titles, one H1, correct canonical/alternates, valid JSON-LD, direct RSS and unauthorized CMS denial.
- Visual inspection uses actual browser screenshots at 1440, 1280, 768 and 390 pixels in both languages, with before/after captures. Local browser LCP/CLS are laboratory observations; production comparison and the deployment receipt belong in the post-release report. INP and field Core Web Vitals are not established by these tests.
- Real CMS read-only check: revision 29, thirty approved and scheduled bilingual pairs, first publication **18 December 2026, 09:00 Asia/Seoul**, continuing Tuesday/Friday at 09:00. No articles were imported, rescheduled or published early.
- Isolated synthetic same-build HTTP test passes scheduled bilingual publication, hub/RSS updates, future/draft exclusion and withdrawal. No real CMS writes or emails occurred.
- Authenticated Netlify readiness: existing site/repository/main branch confirmed, 300 included credits / zero used, automatic top-ups disabled, no exceeded limits. Existing production Supabase, publication, indexing and administrator configuration verified without changes.

## Production and Dot handoff

This commit is intended for the owner's already-authorized single Git push and automatic Netlify production deployment. The final local report records the observed production commit/deployment IDs, live sitemap/contact results and post-deployment screenshots. No DNS, mail, domain ownership or external verification settings are part of this release.

Dot should rerun Google Search Console live tests for both contact pages after the verified deployment, then request indexing once for each if eligible. Reassess the twenty-two engineer directory/profile URLs after recrawl; eligibility does not establish indexing. After the first scheduled pair is due, verify public article/hub/feed/sitemap visibility and reciprocal alternates. Preserve existing accepted priority requests rather than mass-resubmitting pages or image assets.

## Reference review

Reviewed the requested [GoTo site](https://www.goto.com/), [GoTo brand guidelines](https://brandpad.io/goto-brand-guidelines/), [Field Nation](https://fieldnation.com/), [Caterpillar](https://www.cat.com/) and [Kyndryl services](https://www.kyndryl.com/us/en/services). The resulting identity uses corporate hierarchy, concise service navigation, technical photography and restrained accent contrast; it does not reuse proprietary artwork, layouts or copy.

Dot's source audit: [Onsite IT Desk SEO and Google Indexing Tracker](https://chatgpt.com/space/page_16666bd1a0b08191bbf8a86067055cef).
