# Accessibility audit — Stage 6

Scope: local production build, relevant WCAG 2.2 AA checks, Chrome/Playwright and axe-core. This is not a complete WCAG conformance certification or a human screen-reader evaluation.

## Corrections

Small eyebrow labels previously used #C92D24 on #111111 (axe measured 3.49:1). Dark hero/worldwide contexts now use the existing brighter brand #EF382E. Body text, backgrounds, spacing, weights and geometry remain unchanged. Light-background red labels retain the darker accessible red. This is a deliberate limited contrast correction to the approved design.

The language link's accessible name now includes its visible language label before its explanatory wording. The decorative LOGO placeholder is hidden from the accessibility tree while retaining its visible pending frame; the brand link's spoken name matches the actual company label. No unauthorized artwork was added. Lighthouse's earlier label/name mismatch findings are resolved.

## Actual checks

- Axe scans all 30 desktop routes using WCAG 2 A/AA, 2.1 AA, 2.2 AA and best-practice tags. Final violations and incomplete/manual-review items are retained in `verification/stage-6/results.json`.
- Six representative English/Korean pages were scanned at 390×844 with navigation closed and open (12 additional axe states), recorded in `interaction-results.json`.
- All 30 pages were checked at desktop/tablet/mobile for H1 count, heading sequence, correct language, image alternatives, console errors and page-wide overflow. Heading levels do not skip from H1 to H3.
- Keyboard tests on the six representative mobile pages exercise the skip link, visible focus outline, main anchor, menu activation/first-link focus and Escape return. All 30 mobile routes also exercise opening/closing navigation. This is an in-flow disclosure, not a modal dialog: no focus trap is appropriate.
- Overflowing field-service tables are keyboard-scrollable named regions with captions and scoped row/column headers. Original Stage 5 table checks cover the other shared table variants. The About tablet correction remains in the shared CSS and all-page geometry regression passes.
- Bilingual form tests verify labels, required/email validation, linked error summary, focus, retained values, loading, throttling and mock accepted/new enquiry states. The inactive production form cannot submit. No actual email was sent.
- Reduced-motion emulation stops both map route and pulse animations. Buttons retain visible focus, explicit names and native semantics; disabled contact/document actions identify missing configuration instead of creating fake destinations.
- Touch layouts retain 44px menu controls and 56px bottom contact cells; adjacent small language/header links have spacing. Automated mobile rules and visual review supplement this, but do not certify every physical touch target or every focus-obscuration scenario.

## Remaining manual acceptance

Run NVDA with Chrome/Firefox and VoiceOver with Safari/iOS using both language voices; verify Korean pronunciation, reading order, table navigation, live status announcements and validation timing. Test 200% text/zoom and 400% reflow, short-height menus, sticky header/bottom bar focus visibility, high-contrast/forced-colors and actual touch devices. A 390px viewport check is not equivalent to testing every zoom/browser combination.

Axe retains incomplete color-contrast items for transparent/decorative/overlapping contexts that need human judgment. They are not silently counted as passes. Review the original map's small location labels, ghost lettering (decorative/aria-hidden), pending photograph text, disabled controls and eventual authorized logo/images. Genuine assets need meaningful Korean/English alt and final contrast/crop review. There are no fabricated company photographs to describe.

Lighthouse accessibility scores are documented in `performance-audit.md`; high scores cannot establish full conformance. Preserve these checks when replacing placeholders or activating delivery.
