# Compact homepage implementation report

Final local corrections: 11 December 2026. Production remains unchanged at 08e900da8c8e8cb3b15ee0a5d35ba439f84e3c0e. Existing unrelated local changes were preserved. No push, deployment, hosting/DNS change, purchase or credential edit was performed.

## Approved pricing

The initial configuration had no numeric rates, which conflicted with the reference image. The owner has now explicitly approved L1 USD 39/hour, L2 USD 59/hour and L3 USD 79/hour, plus applicable travel capped at USD 79 per site visit. See compact-homepage-pricing-approval.md for the approval and scope.

`src/lib/pricing.ts` is the single pricing source. The homepage and role panels, pricing cards/calculator, booking and quotation forms, estimate downloads and bilingual business/customer emails consume it. Hourly labour uses the chosen level, hours and engineer quantity. Planner working days are also multiplied. Request emails recompute from validated fields; no client-provided total is trusted.

The travel cap is not automatically added as a fee. Exact travel, site visits, taxes, half-day/full-day arrangements, overtime and weekend terms require manual confirmation. No unapproved fixed-day duration or premium was invented. Numeric totals stay unknown when unapproved charges apply. Existing legacy Standard/Senior/recommend requests remain valid; new requests can select L1/L2/L3 directly.

## Homepage and interactions

- The selected light enterprise design retains a slim header, compact hero, four-panel grid and contact strip in English and Korean.
- All six primary service cards have distinct new optimized WebP imagery and matching Lucide professional icons: headset, layers/rack, network, server, monitor and video. Photos are illustrative, not employee profiles.
- No old homepage project photographs, worldwide map or photo gallery is rendered. Existing photos needed on service/project pages remain available.
- Only the South Korea map is rendered, using the existing Natural Earth coastline and sourced coordinates. Its markers and region selector support keyboard operation. City requests carry location context; markers do not imply an office, assigned engineer or instant availability.
- Rates are large, 26-28px figures beside the role information. Roles show capabilities through animated native dialogs with approved rates, travel policy and booking actions. No names, ratings, reviews, fake badges or fabricated availability were added.
- Buttons, navigation, service imagery, price rows, role cards, coverage links and contact actions have coordinated hover/focus states. Dialogs provide explicit focus wrapping, Escape dismissal, close controls and trigger-focus restoration. Reduced motion is respected.
- Book an Engineer and Get a Quotation remain beside one another in the hero; booking is also in the header, and requests are accessible in every detail panel.
- Important content remains server-rendered. Dedicated service links, existing pages and bilingual metadata are retained.

At 1366x768 the hero stays approximately 44px, service headings 16px and main supporting text 16px. The contact strip fits without a document overflow lock. Larger desktop sizes retain the same typography scale. Smaller browser heights, mobile and zoomed views scroll naturally.

## Mobile performance corrections

The active Korean font subset was regenerated for the homepage, pricing, forms and pricing/email terminology. The original complete font remains as a unicode-range fallback for uncommon characters. The homepage now uses approximately 120KB of Korean font data rather than also downloading the approximately 2MB fallback. This preserves Korean coverage and typography.

Compact homepage headings use normal wrapping rather than the inherited balanced-heading algorithm, avoiding unnecessary layout work in a dense interface. Existing responsive image sizes, hero preloading and lazy service imagery remain. No animation library or runtime dependency was added. Production Lighthouse comparisons and raw network evidence are in verification/compact-homepage/final-review.

## Preserved functionality and SEO

The existing API origin checks, token/anti-spam safeguards, consent, duplicate protection, provider retries, acknowledgement/business email delivery paths and international telephone input are preserved. Email presentation now includes trusted pricing; sending configuration is untouched. Booking Previous/Next, review, history and entered-data retention remain in place.

All 76 production sitemap URLs, service/location pages, canonical/hreflang metadata, structured data, verification files, robots logic and crawler permissions remain. Local review uses the existing indexing safeguards; production indexing settings were not changed.

## Local review and evidence

- Interactive English: http://localhost:3001/
- Interactive Korean: http://localhost:3001/ko/
- Final visual gallery: http://localhost:3100/final-review/
- Local HTML: verification/compact-homepage/final-review/index.html

The gallery includes updated desktop/mobile layouts, every primary service hover and expanded detail in both languages, all three role/price states, navigation/CTA/contact hover states, pricing calculator/form screenshots and sample email previews. The original three-theme comparison is retained as historical review evidence.

Seven original images were generated with the built-in imagegen tool and saved under public/images/compact/*.webp. The prompt set and source paths are recorded in verification/compact-homepage/image-prompts.json. No additional images were generated for these corrections; no competitor assets were copied. Existing Sharp was used for WebP encoding.

Local production builds and preview child processes receive the documented public origin https://onsiteitdesk.com without editing environment files. No secret is written into the review gallery. Optional browser and Lighthouse tooling stays outside application dependencies.
