# Post-deployment monitoring

Audit: 22 December 2026. Public HTTP/search observations are evidence, not Google ranking or index-inclusion proof. Search location and underlying engine are undisclosed; query language is explicit. Verified findings, hypotheses, unavailable data, implemented work and outstanding work are separated below. Production accounts, data and configuration were not modified.

## Baseline and cadence

Keep the captured public baseline and 50-query observation settings. Start the impact clock on the actual approved deployment date, not on this local audit. Use [monitoring template](monitoring-template.csv) at baseline, +7, +14, +30, +60 and +90 days. Record the actual release SHA/deployment, content change dates and publishing changes as confounders.

## Measurement method

Export GSC for complete 7/28/90-day windows and the preceding comparable period. Segment query × landing page × South Korea/other countries × device; separate English/Korean and brand/non-brand. Use exact singular and plural filters plus variants, preserve zero-data rows and report clicks, impressions, CTR and average position with sample context. Do not average row CTRs or positions without appropriate denominators. GSC latency and privacy omissions must be documented.

Inspect all 20 profile URLs and key service URLs for actual index status and selected canonical. For independent AI tests, retain the same query, location, language, interface/model and session state, save cited URLs and distinguish business mentions from citations. Match inquiry/booking events to organic sessions only if approved analytics supports attribution; avoid logging personal form content.

## Decisions / limits

Watch for crawl/index regressions immediately; compare meaningful query and inquiry trends at 30–90 days. Do not attribute a changed search result solely to this edit or guarantee AI recommendations. No monitoring automation or account change was created.
