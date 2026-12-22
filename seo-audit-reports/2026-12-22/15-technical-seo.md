# Technical SEO audit

Audit: 22 December 2026. Public HTTP/search observations are evidence, not Google ranking or index-inclusion proof. Search location and underlying engine are undisclosed; query language is explicit. Verified findings, hypotheses, unavailable data, implemented work and outstanding work are separated below. Production accounts, data and configuration were not modified.

## Production baseline

| Metric | Observed |
| --- | --- |
| Discovered URLs | 116 |
| HTTP 200 | 116 |
| Non-privacy noindex | 0 |
| Missing / multiple H1 | 0 |
| Duplicate titles | 0 |
| Duplicate descriptions | 0 |
| Images without alt | 0 |
| Self-canonical mismatch | 0 |

## Issues / severity / action

| Severity | Evidence / affected scope | Solution | Expected benefit |
| --- | --- | --- | --- |
| High | Seven platform service descriptions overwritten by first sentence; geography/service may disappear | Restore authored bilingual snippets (implemented) | Clearer commercial relevance; snippet rewriting still possible |
| Medium | Broad homepage H1; Smart Hands service H1 lacks country | Review existing visible headings (implemented) | Clearer page purpose |
| Medium | Page graph uses older route name/description | Share reviewed metadata (implemented) | Consistent machine-readable identity |
| Medium | Google query/index diagnostics unavailable | Obtain authorized GSC exports (outstanding) | Determine actual query/page and selected-canonical behavior |
| Low | GET /rss.xml returned 404; actual route registry is /blog/feed.xml | Use /blog/feed.xml and /ko/blog/feed.xml; do not invent an RSS fault | Correct audit target |
| Low | README describes older unpublished states although production is indexed | Use dated current evidence; reconcile docs separately | Avoid acting on stale historical release instructions |

## Coverage and limitations

Initial HTML, canonical/alternates, robots, sitemap, metadata, JSON-LD, links and response codes are captured. Local preview intentionally remains noindex with an empty sitemap; approved sitemap entries are tested as pure data. Existing URL paths are preserved with no redirect chain introduced. Blog feed and publication tests must use the actual route and production gates. No authenticated crawl-frequency, Google-selected canonical, soft-404 classification, CWV field data or CDN settings are claimed. Mobile layouts are tested at 390/768/1440 widths; this is not every device. A public HTTP 200 is not proof against a Google soft 404.

## Outstanding

Check all named Search Console states, CrUX field data and a full external backlink/crawl-depth export after access is available. Locally verified internal links should be rechecked against the approved production deployment.
