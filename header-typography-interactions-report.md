# Header, typography and premium interactions

Date: 10 December 2026 (Asia/Karachi). Local implementation only. No commits, pushes or deployment.

[Open the updated visual review](verification/premium-redesign/additional/review.html). [Open the local website](http://localhost:3000/).

## Implemented across both languages

The shared header is dark navy with a larger existing company mark, readable navigation, a consistent 16px type treatment, About restored, and EN/KR language switching. Services, Coverage, Pricing, Industries, Resources and About remain accessible. Only the dedicated **Book an Engineer →** CTA links to booking; there is no duplicate booking navigation item or quotation CTA in the header. The language switch on booking/quotation pages remains a language switch and is excluded from the CTA count.

Desktop header height is 82px plus its border; mobile is 72px plus its border, with a 76px tablet variant. Navigation switches to an accessible scrollable menu below 1280px to avoid compressing labels. Existing keyboard dismissal, focus return and outside-click behavior are preserved. Dropdown links use a navy surface, visible background hover, border highlight and rotating chevron.

`src/app/enterprise.css` supplies a shared responsive type and interaction system after the earlier template CSS in both locale layouts. Existing local font files and font configuration are unchanged.

| Role | Desktop responsive range | Mobile |
| --- | --- | --- |
| Homepage h1 | 56–72px at normal desktop widths | 36–44px |
| Internal h1 | 44–56px at laptop/desktop widths | 30–38px |
| Section h2 | 36–44px at laptop/desktop widths | 26–32px |
| General h3 | 24–30px at laptop/desktop widths | 22px |
| Service/industry card heading | 22–26px at normal desktop widths | 20–22px |
| Primary body text | 16–18px | 16px |
| Navigation | 15–16px | 16px |
| Buttons and form inputs | 16px | 16px |
| Form labels | 16px | 16px |
| Footer links/text | 15px | 15px |

Tablet sizes interpolate between the mobile and desktop scales. Captions, breadcrumbs and supporting labels are generally 14px. Compact diagram labels remain sized for their SVG geometry. Booking stage titles use a dedicated 30–40px scale. Print uses a separate legible point-based scale.

Primary buttons change from electric blue/white to cyan/navy on hover and keyboard focus, with restrained shadow, arrow movement and pressed treatment. Secondary buttons change their full background and text colors. Disabled buttons have a distinct gray state. Transitions use 210ms and reduced-motion overrides suppress motion.

Service cards change navy background, cyan border, icon colors and arrow position together, with small elevation. Industry/resource/project/capability and pricing card surfaces receive related light-blue interactions. Region buttons, map halos, filters, country selectors, FAQ summaries, inline actions and footer links have coordinated hover/focus/active treatments. Static progress indicators remain non-clickable; real Previous, Next and review-edit controls receive the button treatment.

The homepage retains one South Korea map. A duplicate description beneath each service hero was removed; the same text remains in the hero. Technical capability lists, useful preparation details, FAQs, indexed URLs and qualifications remain intact. No business metrics, people or availability claims were invented.

## Validation and evidence

- Final production build, lint and explicit TypeScript checks pass. Only subprocess build settings supplied the existing approved origin/indexing flags; environment files and hosting settings were not edited.
- All 80 English/Korean pages were measured at 360, 390, 768, 1024, 1440 and 1920px: **480 layouts**, no page overflow, visible text clipping, header overlap, small primary paragraphs or incorrect header CTA counts. Intentionally hidden anti-spam controls are excluded from visual clipping checks; 36 affected form layouts were re-rendered with that exclusion. Their security behavior remains tested.
- Browser assertions verify visible full-background changes and stable dimensions for the booking CTA, navigation item and service card. Keyboard Escape, mobile dropdown behavior and reduced motion pass.
- Axe WCAG 2 A/AA and 2.1 AA checks found zero violations on the sampled English/Korean homepages, booking/quotation entry pages, booking contact stage, desktop mega menu, mobile navigation, pricing page, English/Korean service pages and open country selector.
- Existing browser tests pass across 80 routes. Booking/quotation navigation, retained field/consent state, international numbers, review edits, one POST from a duplicate final click and browser Back/Forward pass. Existing success/partial/failure/429 submission cases are mocked; no real email was sent.
- API/email regression tests, pricing checks, twelve valid and six invalid phone cases, and twenty additional security cases pass. npm audit reports zero findings. Existing request tokens, rate rules, request size restrictions, fixed email recipients, escaping, consent gates and provider settings are retained.
- All 76 sitemap URLs match production. robots.txt and Naver verification match byte-for-byte. Canonicals, en/ko/x-default hreflang, structured-data JSON and one h1 pass across all 80 pages. No DNS, search-account, secrets or hosting changes.

Raw evidence: [typography audit](verification/premium-redesign/additional/typography-audit.json), [interactions/accessibility](verification/premium-redesign/additional/interaction-results.json), [booking/home accessibility](verification/premium-redesign/browser-results.json), [security cases](verification/premium-redesign/additional/security-results.json), [screenshot manifest](verification/premium-redesign/additional/screenshot-manifest.json).

Automated checks do not replace a manual assistive-technology review. Screenshots use mock data and approved existing images. The originally named reference PNG and CV remain unavailable. Owner review and approval are required before any deployment; none was performed.

## Current typography/header laboratory performance

Fresh Lighthouse confirmation runs on the final production build, after the other browser checks finished:

| Route | Profile | Performance | LCP ms | TBT ms | CLS |
| --- | --- | ---: | ---: | ---: | ---: |
| / | desktop | 97 | 757 | 115 | 0.0001 |
| / | mobile | 68 | 1824 | 4530 | 0 |
| /book-engineer/ | desktop | 99 | 591 | 83 | 0.0036 |
| /book-engineer/ | mobile | 73 | 1110 | 1618 | 0 |

The first confirmation mobile homepage run scored 97 for accessibility because offscreen intrinsic-height placeholders caused a target-spacing finding. Other confirmation runs scored 100 for accessibility; best practices and SEO scored 100 throughout. A mobile interactive-section layout correction and subsequent checks are recorded below. Current desktop performance scores are 97 for the homepage and 99 for booking; mobile scores are 68 and 73. Earlier desktop readings during regression work were 84 and 87, so confirmation measurements were taken after the other browser jobs finished. Both sets of raw evidence are retained in `verification/premium-redesign/additional/performance/` and `performance-confirmation/`.

These are single local laboratory readings, not field Core Web Vitals or a proven cross-device improvement. Mobile main-thread blocking remains a material performance limitation. The shared stylesheet adds about 17 KB of uncompressed CSS; no dependencies, fonts, external scripts or animation libraries were added for this supplement. Existing route-level form loading and image optimization remain.

## Final mobile target-spacing correction

The original `content-visibility: auto` shortcut used an 800px intrinsic placeholder for every homepage section. After increasing typography, offscreen service cards could extend beyond that estimate during automated hit-testing and obscure the measured area of coverage controls. The final CSS keeps real mobile layout bounds for interactive service, coverage, gallery, industry, resource and FAQ sections; desktop offscreen rendering is preserved. This changes rendering strategy, not visible design, content or booking logic.

After the correction, English/Korean homepage checks at 360, 390, 412, 768 and 1440px find **zero WCAG 2.2 AA violations**, including target size. All 80 pages at 360/390px were rechecked and merged with the unchanged wider-layout evidence: 480 total page/width cases remain passing. The mobile screenshot was refreshed. [WCAG 2.2 results](verification/premium-redesign/additional/wcag22-targets.json).

The final homepage-only Lighthouse recheck reports:

| Profile | Performance | Accessibility | Best practices | SEO | LCP ms | TBT ms | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| desktop | 97 | 100 | 100 | 100 | 722 | 128 | 0.0001 |
| mobile | 65 | 100 | 100 | 100 | 1835 | 4114 | 0 |

These readings supersede the homepage scores in the earlier confirmation table. Booking rendering was unchanged by the homepage-only correction; its confirmation scores remain 99 desktop/73 mobile. The final homepage performance score is 97 desktop/65 mobile. Mobile main-thread blocking and Speed Index remain limitations; no field Core Web Vitals or universal performance improvement is claimed. This limitation is explicit for owner review before deployment. Raw final homepage reports are under `verification/premium-redesign/additional/performance-layout-fix/`.

Release follow-up: the owner subsequently authorized a single release after final passing checks. This document records the local redesign review; consult redesign-release-verification-report.md for final regression, deployment and live evidence.
