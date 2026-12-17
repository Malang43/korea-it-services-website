16 December2026 addendum: the owner has now supplied the original logo. Favicon, Apple icon, Organization schema and social-card branding are implemented locally; see official-logo-favicon-release-report.md. Earlier missing-source statements below are historical. Active header/footer and email logo references have now also been corrected; the final visible-mark runtime and email-layout checks passed; no rebuild remains pending. Uniform photography is unchanged.

# Branded engineer hero and official-logo review — 12 December 2026

The new branded illustrative hero is implemented locally. Official-logo replacement is pending the original approved asset; it has not been approximated. Nothing committed, pushed or deployed.

[English preview](http://localhost:3001/) · [Korean preview](http://localhost:3001/ko/) · [current branding screenshot gallery](http://localhost:3104/) · [previous corrections evidence](http://localhost:3103/).

## Hero image completed

Generated using the built-in imagegen tool: one field engineer working on realistic rack-mounted network equipment, navy reflective workwear with silver strips, protective bump cap, organized blue cabling and restrained cinematic lighting. The jacket reads exactly **Onsite IT Desk**, with a smaller plain text patch on the cap. No manufacturer or invented official symbol was used. The image is explicitly captioned in both languages as AI-generated illustration, not an actual employee or evidence of completed work.

Desktop retains the selected text/action layout with the image at the right. On mobile, the same text and actions remain, followed by a fixed-height image area so neither hero copy nor buttons obscure the jacket branding. This intentionally makes the mobile hero taller; the rest of the layout is unchanged. Object-fit contain, safe padding and a restrained 1.5% transform protect the lettering and cap. Pause/reduced-motion controls work; the previous cross-fading secondary photograph was removed so it cannot cover the branded engineer. Image dimensions reserve space before loading.

Workspace assets (original and prior hero preserved):

- public/images/compact/branded-engineer-640.webp — 640×360, 30,766 bytes.
- public/images/compact/branded-engineer-960.webp — 960×540, 52,370 bytes.
- public/images/compact/branded-engineer-1440.webp — 1440×810, 91,358 bytes; current Next Image source with responsive srcset/sizes.
- verification/branding-update/branded-engineer-source.png — preserved generated master.
- verification/branding-update/generation-provenance.json — exact final prompt, built-in-tool mode and source paths.

WebP encoding uses the already installed sharp package, quality86, without new dependencies or external image hosting. The existing Next Image pipeline serves responsive optimized derivatives; 640/960 versions are also supplied as standalone assets. ASSET_LICENSES.md has an append-only provenance entry.

## Official logo limitation

Inspected the project branding files, existing attachment files and relevant locally supplied brand-named material. Available public assets are the project's geometric mark/wordmarks and existing email logo. A local Onsite IT Desk homepage concept image is a mockup, not a standalone approved high-resolution logo. The social screenshots do not provide an original reusable logo file. No original official logo could be verified from the supplied/local files.

Per the explicit fallback instruction, existing branding is retained. An original SVG or high-resolution transparent PNG is needed before substituting the official logo across these surfaces:

| Surface | Current retained state / pending work |
| --- | --- |
| Desktop/mobile headers and footer | Existing geometric mark and Onsite IT Desk wordmark retained. |
| About, Contact, booking and quotation pages | Existing shared header/footer branding retained; legal registered name stays Onsite IT Support. |
| Favicon and Apple icon | Existing SVG, ICO and PNG retained; screenshot clearly labeled retained, not updated official logo. |
| Support console | Existing headset interface and branding retained; official-logo insertion pending. |
| Booking confirmation | Existing page header/footer and acknowledgement interface retained; mocked screenshots supplied. |
| Bilingual business/customer email | Existing image asset and templates retained. The legacy image still reads Onsite IT Support, while public brand copy reads Onsite IT Desk. This visual inconsistency is explicitly pending the official source asset; no updated-official-email claim is made. |
| Social sharing previews | Existing graphics retained; original official-logo substitution pending. |
| Organization schema | Existing configured logo URL retained; no guessed logo URL or asset introduced. |
| Uniform small official logo | Plain company-name patch only; official-symbol placement pending the actual approved asset. |

No approximate official logo, screenshot-traced logo, fake staff identity, rating, job count or unsupported service claim was introduced.

## Verification completed

- Final production build passes (173 generated artifacts), lint passes with zero warnings and TypeScript passes.
- Fourteen responsive hero checks pass across EN/KO and widths360/390/768/1024/1366/1440/1920: no page overflow, decoded responsive image, contain framing, visible illustrative caption, pause and reduced-motion behavior.
- Zero automated WCAG2/2.1/2.2 A/AA findings in four complete homepage states (both languages, desktop/mobile). Below-fold content is rendered for accessibility analysis. Human assistive-technology auditing is not claimed.
- Approved pricing, twelve bilingual rate combinations, conditional travel cap, server recalculation, request validation/mail escaping/retry/failure/publication controls and twenty additional security cases pass. No real emails sent.
- Both-language booking confirmation browser journeys pass: ENG-001 role preselection, L2/$59, Seoul, two-hour estimate, date/time, Previous/Next retention, review and mocked submission. Four actual booking email-template previews (owner/customer × EN/KO) render locally with the existing email logo; desktop/mobile screenshots supplied. Preview HTML rewrites only the image host to localhost for inspection; production templates are unchanged.
- All84 content routes pass metadata, canonical/hreflang and structured-data checks. All80 sitemap URLs return200 and exactly match the pre-branding URL set. Preview stays noindex; crawler permissions, indexing guards and verification files are unchanged.
- Before/after hashes confirm only the authorized hero component, its stylesheet and image provenance entry changed among pre-existing files. All previous profile, partnership, company-information, phone, pricing, booking, quotation, security and SEO work is retained. No dependency, secret, DNS, hosting plan or credit changes. HEAD remains4f34ba3f3ab30a6c90896cc38f581f552b260697 and staging is empty.

## Final performance measurements

Same audit harness/browser and desktop/mobile presets as the preceding correction build; three runs per profile/language, twelve runs total. Normal delivered content, no Lighthouse-specific behavior or hidden test content. Shared-host variation applies; small changes are not attributed solely to the new image.

| Profile | Before branding | Final median | Final samples | LCP median | TBT median | CLS median |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| English desktop | 97 | 95 | 96/95/94 | 0.84s | 122ms | 0.0002 |
| English mobile | 70 | 70 | 57.99999999999999/70/70 | 1.70s | 2694ms | 0.0000 |
| Korean desktop | 74 | 80 | 80/78/83 | 1.49s | 179ms | 0.0040 |
| Korean mobile | 63 | 64 | 64/60/64 | 1.69s | 5191ms | 0.0000 |

All final Lighthouse samples report Accessibility100 and Best Practices100; SEO69 reflects intentionally retained local noindex restrictions. EN desktop meets90; KO desktop and both mobile targets remain unmet. Existing layout/main-thread limitations are not presented as solved.

Observed page transfer is about364KB EN and443KB KO, versus401KB/480KB before this image update on mobile. The removed secondary photograph, responsive new image and real mobile image placement affect initial image requests. This is a normal-page transfer comparison, not a claim that every byte reduction comes from image encoding. No hero image layout shift was observed in the final traces; other minor desktop document shifts remain in the table. Raw reports/traces are in verification/branding-update/lighthouse/.

## Review status

New illustrative hero: ready for visual review. Official logo, official favicon, uniform emblem and official email/social/schema logo replacement: pending the original approved asset. Existing logos were deliberately retained rather than approximated. No production inbox test, CDN benchmark or live deployment verification was performed. Visual approval remains required before any commit, push or deployment under the current instruction.
