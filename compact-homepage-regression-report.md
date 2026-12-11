# Compact homepage regression report

Final local corrections, 11 December 2026. Owner-approved pricing: L1 USD 39/hour, L2 USD 59/hour, L3 USD 79/hour; applicable travel capped at USD 79 per site visit. Production remains unchanged. No real customer email or enquiry was sent.

## Results

| Requirement / check | Result |
|---|---|
| Pricing approval conflict | Original numeric rates were null. Explicit owner approval in this chat resolves the conflict; see compact-homepage-pricing-approval.md. |
| Single pricing source | Homepage, capabilities, pricing/calculator, booking/quotation, estimate exports and both email languages use src/lib/pricing.ts. |
| Approved-rate arithmetic | All three levels, quantity/hour multiplication, both request kinds and both languages passed. Twelve customer/business email combinations verify server-recomputed prices. |
| Travel policy | USD 79 is a ceiling per applicable site visit, not an automatically charged fee. No engineer-count multiplier or invented visit count is applied. |
| Unknown charges | Half-day/full-day terms, overtime, taxes, weekend premiums and actual travel remain subject to manual confirmation; incomplete totals stay unknown. |
| Legacy requests | Standard/Senior/recommend requests remain valid; no artificial numeric category mapping was introduced. |
| Six service cards | Six distinct new WebP images and six matching professional icons confirmed in both languages and all tested viewports. Zero broken images. |
| Removed old homepage elements | Zero old gallery or worldwide-map elements rendered. Existing project assets and interior pages retained. |
| Main CTA access | Book an Engineer and Get a Quotation visible in the hero; booking also in the header. Detail panels retain request and full-service actions. |
| Expanded mobile panels | Centered, bounded dialog; heading, prices, close and action buttons remain visible. Technical detail scrolls in its own keyboard-focusable region. All six mobile service dialogs verified. |
| Keyboard/accessibility | English/Korean home and open dialogs at desktop/mobile: zero axe WCAG 2.0/2.1 A/AA violations. Focus wrapping, Escape, focus return, map keyboard selection and mobile menu passed. |
| Reduced motion and zoom | Transitions disabled with prefers-reduced-motion. At a 683px CSS viewport (1366px at 200% zoom), no horizontal overflow and natural scrolling remain. |
| Booking regression | English/Korean booking and quotation, browser Back/Forward, Previous/Next, step validation, phone/data retention and 24 contact layouts passed. |
| Mocked submissions | Booking/quotation success, partial acknowledgement, provider failure and empty-body GET/POST rate-limit handling passed. All email requests intercepted. |
| Existing request/mail tests | Consent, bounds, no-profile fallback, HTML escaping, origin/body-size/honeypot safeguards, activation guards, dual emails, stable retries and provider failures passed. |
| Telephone validation | 245 supported countries, 12 valid cases and 6 invalid cases passed. Optional WhatsApp behavior retained. |
| Security | Additional 20 contact-security checks passed. Fourteen production-artifact browser checks: no CSP violations, console errors or overflows. Secrets, sending configuration, DNS and hosting unchanged. |
| SEO | All 80 route titles, metadata, canonical and hreflang tags match the baseline; one h1 per page and structured data retained. |
| Sitemap | All 76 URLs from the actual live production sitemap return 200 locally. Sitemap/robots/indexing source unchanged; local preview retains its existing indexing safeguard. |
| TypeScript / lint / build | Passed type checking, ESLint with zero warnings, and production build (165 generated pages/assets). |
| Visual evidence | Eighteen bilingual layout captures plus 119 interaction captures, form/calculator screenshots and eight synthetic customer/business email previews. |

## Desktop fit and readable typography

| Viewport | English contact strip bottom | Korean contact strip bottom |
|---|---:|---:|
| 1366x768 | 764px | 750px |
| 1440x900 | 769px | 750px |
| 1536x864 | 776px | 753px |
| 1920x1080 | 1078px | 1053px |

Main desktop hero headings remain 44-60px; service titles 16px; primary body copy 16px; approved price figures 26-28px. Secondary dashboard labels are smaller. At 1366x680, the English page scrolls approximately 84px naturally rather than shrinking typography or locking document overflow. At 360px, 390px, 430px and 768px widths, no horizontal overflow or image failures were detected.

## Mobile performance corrections

Regenerating the Korean subset removes the approximately 2MB full-font download from the current homepage. The complete original font remains available for uncommon characters. No image was removed from the selected design, typography was preserved, and no runtime dependency was added. Homepage headings avoid inherited balanced wrapping. A layout-containment experiment was measured but not shipped because its timings were inconsistent.

Lighthouse results use three runs per language/device on comparable local production servers with the same Chromium and profiles. Raw reports, traces and measured font requests are saved under verification/compact-homepage/final-review. Shared-machine CPU timings remain variable, and mobile main-thread work is still an area for future profiling. No hosting-injected overhead is attributed without measurement; local comparisons exclude Netlify injection.

## Final visual review

- Gallery: http://localhost:3100/final-review/
- English interactive homepage: http://localhost:3001/
- Korean interactive homepage: http://localhost:3001/ko/
- Local HTML: verification/compact-homepage/final-review/index.html

The gallery includes each service hover and expanded detail, continued mobile capabilities, engineer and rate hover states, navigation, both CTA styles, coverage selection, contact links, pricing forms/calculators and bilingual emails. All requests remain subject to manual confirmation. No deployment has been performed.

## Final measured comparison against the preliminary compact design

Medians of three runs per language/profile:

| Language / device | Score before / after | Transfer before / after | LCP after | TBT after |
|---|---|---|---|---|
| EN / desktop | 94 / 99 | 347KB / 351KB | 0.68s | 47ms |
| EN / mobile | 68 / 70 | 382KB / 386KB | 1.76s | 2329ms |
| KO / desktop | 96 / 97 | 2532KB / 477KB | 0.65s | 117ms |
| KO / mobile | 69 / 71 | 2567KB / 512KB | 1.93s | 2015ms |

Korean mobile page transfer fell from about 2.57MB to 0.51MB (approximately 80%). Mobile median blocking time improved from 2837ms to 2329ms in English and 3057ms to 2015ms in Korean. Mobile scores remain 70-71, so the report does not characterize mobile performance as fully solved. English transfer increased by approximately 4KB for approved pricing and accessible detail controls. Final mobile CLS was zero in the median sample. The pricing page handoff only carries valid approved hourly quantities; unapproved daily arrangements and durations beyond the request limit open a fresh manual quotation rather than inventing daily hours.
