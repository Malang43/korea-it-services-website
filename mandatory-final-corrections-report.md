# Mandatory final correction verification — 12 December 2026

Completed locally against the final correction brief. No commit, push or deployment. Existing release HEAD remains 4f34ba3f3ab30a6c90896cc38f581f552b260697; staging is empty. The selected enterprise layout and imagery are retained, with targeted changes to the requested sections.

Preview: [English](http://localhost:3001/) · [Korean](http://localhost:3001/ko/) · [focused screenshot gallery](http://localhost:3103/).

## Implemented corrections

| Requirement | Final behavior and evidence |
| --- | --- |
| Header and hero | Header retains Book an Engineer. Hero has Become a Partner and Get a Quotation, with icons and full-background hover feedback in both languages. Header/menu, footer, support and Contact retain partner access. |
| Services | Six featured image-and-icon cards on the homepage. View All Services opens the complete eight-card directory, including decommissioning and supply. Each image opens an interactive detail panel and each service has a working detail link. Rack & Stack retains its existing shared server-page anchor, preserving the URL set. |
| Homepage order | Header, hero, six services, South Korea coverage, Featured IT Engineers with integrated rates, How It Works, technology, contact/social and registered footer. Removed the redundant separate partnership invitation. |
| One engineer section | Four featured cards in a horizontally browsable carousel. View All Engineers opens the full ten-role directory. The old separate pricing strip and Engineer Categories / Engineer Pricing headings are absent from the rendered homepage. |
| Engineer cards | Neutral professional avatars, role IDs, title, level, location, description, skills, approved category rate, View Profile and Request This Engineer Type. Cards and buttons have hover feedback. Full-background hover applies without changing the selected layout. |
| Directory | All ten proposed slots are represented as clearly labeled service-role options: Seoul 5, Busan 2, Incheon 1, Gyeonggi-do 1, Pyeongtaek 1. Region shortcuts, skill/title search, service, level and hourly-budget filters work. Nested profile dialogs retain focus, trap Tab and restore focus on Escape. |
| M.A. draft | Private CV-based Desktop & Network Engineer draft, proposed Seoul/L2/$59, fourteen capabilities, no personal contacts or employers. Remains unpublished. ENG-001 is a generic service-role counterpart and does not claim to be M.A. |
| Ratings and completed orders | No real ratings or assignment counts are published because there are no approved individual profiles. A separate ignored local gallery demonstrates 4.9/4.7/4.5/4.3/3.8 and sample counts with explicit fictional-data labels. No fixtures are imported into the application. |
| Approved-profile workflow | Book This Engineer branch verified in isolated server-render/data tests and actual compiled booking UI using a browser-only synthetic fixture. ID/level/Seoul/rate/technical context, date/time/hours, Previous/Next retention, review and intercepted submission pass in EN/KO. No synthetic application record was added. |
| Pricing | L1 $39/hour, L2 $59/hour, L3 $79/hour. Conditional travel maximum $79 per site visit; the cap is not automatically charged. Rates remain shared across cards, pricing page, booking, quotation, calculator/download and bilingual emails. Homepage travel policy appears once below the engineer section. |
| Booking service categories | Added explicit AV/workplace, decommissioning and equipment/fiber selections with Korean labels and email translations; existing options and ordering are retained. |
| Partner / new enquiries | Existing ten-type bilingual partner application, equipment and retirement enquiries retain review/edit/consent/phone/manual-review behavior. Six success and eighteen failure/partial/rate-limit browser journeys pass with mocked delivery. |
| About and Contact | Business-first pages with professional introduction, quotation and partner actions, email/website/Seoul and registered-business details. Public brand Onsite IT Desk; legal name Onsite IT Support / 온사이트 아이티 서포트. Registration 477-76-00656 and Seoul were explicitly approved by the user in this conversation. No street address or unverified telephone number added. |
| Social links | Visible accessible LinkedIn/Facebook icons on About, Contact and footer, with hover feedback. LinkedIn company URL is direct. Facebook uses the previously browser-confirmed canonical public business page, not the sharing destination. No repeated social research or tracker was added. |

## Final verification

- Production build passes, generating 173 artifacts. Lint with zero warnings and TypeScript pass. Git diff whitespace check passes.
- Shared approved-pricing tests pass, including twelve bilingual rate combinations, server recomputation, multiplication, conditional travel cap and unknown-charge safeguards.
- Request/email tests pass: bounds, consent, HTML escaping, origin/body/honeypot controls, publication/delivery gates, dual messages, stable retries and full/partial provider failures. Twenty additional security cases pass.
- Phone tests pass for 245 supported countries, twelve valid cases and six invalid cases. Booking/quotation browser history, validation and retained data pass; twenty-four contact-layout checks pass. Existing mobile submit success/partial/failure/empty-429 cases pass.
- Both-language calculator, booking/quotation preselection and estimate downloads pass. Equipment/decommissioning service selections remain functional and bilingual.
- Fifty-six layout combinations pass without page overflow: four corrected routes, seven widths (360/390/768/1024/1366/1440/1920), two languages. All sixteen service-detail panels (eight per language), directory filters and nested keyboard focus pass.
- Zero automated WCAG 2/2.1/2.2 A/AA findings across twenty page samples, six enquiry-entry samples and four directory/nested-dialog states. Below-fold sections are rendered for accessibility analysis. Automated checks do not replace a full assistive-technology audit.
- All eighty generated sitemap URLs return 200 and exactly match the pre-correction eighty-URL set. All eighty-four content routes pass unique metadata, canonical, hreflang and JSON-LD validation. The older seventy-six URLs remain included. Crawler permissions, indexing gates, canonical origin and search-verification files are unchanged. Local preview intentionally remains noindex with its publication-gated preview sitemap.
- Before/after hashes verify preservation of unrelated pre-existing changes. No dependency versions, package lock, security/crawler configuration, DNS, production secrets, hosting plan or credits changed. No real email sent.

The focused gallery contains 152 current actual screenshots: EN/KO desktop/mobile home, six/all-eight services, all service hover/expanded states, integrated engineer cards and full directory, profile details, isolated ten-profile design demo and every demo-card hover, mock approved-profile booking workflow, partnership, business information and social icons. Full-page screenshots temporarily reveal below-fold content only for capture; Lighthouse runs use normal delivered CSS.

## Comparable Lighthouse measurements

Three cold-navigation runs per language/profile on the final production build, twelve runs total. Same existing audit harness, browser and desktop/mobile presets as the earlier local baseline; no Lighthouse-specific application behavior or hidden content. Baseline and final host conditions can vary, so the score difference is not attributed entirely to code changes. Historical scores supplied in chat used unknown conditions; the table uses the reproducible local baseline instead.

| Page / profile | Local baseline | Final median | Final samples | LCP median | TBT median | CLS median |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| English desktop | 76 | 97 | 97/98/95 | 0.79s | 79ms | 0.0002 |
| English mobile | 65 | 70 | 64/70/70 | 1.92s | 2538ms | 0.0000 |
| Korean desktop | 63 | 74 | 78/74/67 | 1.62s | 228ms | 0.0039 |
| Korean mobile | 60 | 63 | 65/62/63 | 1.93s | 5614ms | 0.0040 |

Only English desktop meets the requested threshold. Korean desktop and both mobile targets remain unmet. All twelve final Lighthouse runs report Accessibility 100 and Best Practices 100; SEO 69 reflects intentional local noindex restrictions, which were preserved.

Actual final traces show style/layout dominates remaining CPU cost: representative mobile style/layout about 4.52s EN and 10.26s KO, versus script evaluation about 1.01s EN and 1.28s KO. A large initial layout remains, especially Korean; mobile simulation amplifies its blocking impact. Native below-fold rendering containment, lazy images/panels, server-rendered static sections, local subset fonts and pause/reduced-motion behavior remain in place. Six rather than eight homepage service cards and four rather than ten initial engineer cards reduce initial DOM/image work; the remaining directory is rendered only when opened.

Final transferred totals are approximately 401KB EN mobile and 480KB KO mobile (earlier local baseline 464KB/594KB). Requests use the 49.8KB Latin or 124.4KB Korean font subset; the large Korean fallback is not requested in these runs. Image-delivery opportunities remain about 17KiB mobile / 23KiB desktop, and shared/framework JavaScript opportunities about 53KiB unused plus 14KiB legacy. These are secondary to layout costs in the measured traces. Mobile render-blocking estimate is about 0.42–0.43s. Image quality and the selected typography/animations were preserved; remaining work was not hidden or disabled for tests.

Raw reports, traces, medians and resource/main-thread diagnosis: verification/mandatory-corrections/lighthouse/ and verification/mandatory-corrections/performance-diagnosis.json.

## Remaining limits and approval

No individual profile has publication approval; public cards therefore remain service-role options, with Request This Engineer Type. M.A. needs separate profile-publication authorization. Demonstration ratings/orders do not represent real feedback or jobs. No real inbox-delivery test, production CDN benchmark, distributed edge-enforcement test or external penetration test was performed. The homepage is a compact scrollable layout; all sections do not fit simultaneously inside a laptop viewport, and no typography was shrunk to force that outcome.

The requested performance thresholds are only partly met, as shown above. Nothing has been committed, pushed or deployed. Production remains unchanged. Visual approval and current Netlify credit verification remain required by the user's latest deployment restriction.
