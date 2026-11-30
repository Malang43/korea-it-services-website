# Pricing update report

Prepared 30 November 2026.

## Actual before and after

The complete active source, route registry, existing bilingual service-pricing copy, package configuration and project documentation were searched before editing. There was no dedicated pricing route, numeric approved rate configuration or existing calculator. Existing `fieldPricing` in `src/content/english-pages.ts` and `pricing` in `src/content/korean.ts` describe written quotations and agreed call-out/half-day/full-day scope. Historical reference material notes removed pricing tables from an unrelated earlier reference-company version; it is not an approved Koreatech rate schedule.

| Engagement | Before (USD) | After (USD) | USD 20 reduction |
| --- | --- | --- | --- |
| Standard full-day engineering, all services | No approved numeric rate; quotation required | No approved numeric rate; quotation required | Not applied; approved starting rates required |
| Hourly onsite support | Quotation required | Quotation required | Not applicable |
| Half-day support | Quotation required | Quotation required | Not applicable |
| Remote support | Quotation required | Quotation required | Not applicable |
| Additional hours | Quotation required | Quotation required | Not applicable |
| Travel, weekend and holiday work | Project confirmation required | Project confirmation required | Not applicable |

**Approval required:** supply the approved current full-day rate for each applicable service and support mode, and the agreed working-day duration. Only then can each standard full-day rate be reduced by exactly USD 20. No zero, invented starting rate, sample rate, discount or tax/travel policy is published. Hourly, half-day and travel prices have not been changed.

## Implemented behavior

- `/pricing/` and `/ko/pricing/` provide branded responsive pricing cards, quotation options and a client-side estimate builder. Navigation, footer, equivalent language switching, SEO metadata and social images include both routes.
- `src/lib/pricing.ts` is the sole numeric pricing source. Every current rate is `null`, explicitly meaning unapproved, not zero. Cards, calculation and exports read this source. Text-only legacy pricing guidance remains quotation-based; no duplicate numeric schedule exists.
- Customers select all nine service categories, onsite/remote mode, every named nationwide region or other region, hourly/half-day/full-day unit, engineers, working days, daily base hours for hourly work, additional hours per engineer per day, weekend/holiday and travel needs. Onsite-only travel is disabled/reset when remote is selected.
- Base cost, staffing, duration, additional-hour charges, weekend/travel requirements and estimated USD total are shown. Unknown rates produce “Quotation required,” never a misleading numeric total. Zero additional hours correctly shows USD 0 additional-hour cost, not a free base service.
- For future approved standard rates: base = rate × engineers × days, with base hours per day also multiplied for hourly engagements. Additional hours = approved additional-hour rate × daily additional hours × days × engineers. Weekend/travel requests always require quotation until their charging basis is approved. No arbitrary surcharge or long-term discount is inferred.
- Quantities must be finite whole numbers: 1–50 engineers, 1–365 working days, 1–24 hourly base hours, 0–24 additional daily hours. Hourly base plus additional hours cannot exceed 24 per day. Empty, negative, fractional and out-of-range inputs block estimate export and never generate negative totals. Full-day/half-day hours remain explicitly subject to agreement.
- Copy and plain-text download include the chosen service, mode, region, quantities, schedule options, known costs and nonbinding disclaimer. The quote button opens the existing contact page; users keep the estimate for discussion. No estimate data is sent, persisted remotely or put into a URL. Email stays disabled.
- USD is used throughout. No KRW exchange-rate source, tax rate, VAT inclusion, minimum call-out, expense allowance, invoice terms or cancellation policy has been invented.

## Nationwide positioning

The bilingual homepage and pricing page now include a lightweight original South Korea SVG schematic and region list: Seoul, Incheon, Gyeonggi-do, Suwon, Daejeon, Daegu, Busan, Ulsan, Gwangju, Jeju and other South Korean regions. Availability, travel costs and scheduling require project confirmation. No city office, resident engineer or guaranteed response-time claim is introduced. Service structured data identifies South Korea; no repetitive city landing pages were created.

## Validation

`node scripts/verify-pricing.mjs` exercises arithmetic with clearly synthetic, unpublished fixture rates; it also verifies unapproved-rate propagation, invalid quantities, hourly limits, unknown charges, negative configuration and indexing gates. Fixture values do not establish approved business rates.

Final lint, TypeScript, build and browser results are recorded in `netlify-migration-report.md`. Local evidence includes both-language downloads and desktop/tablet/mobile screenshots; it remains ignored by Git.
