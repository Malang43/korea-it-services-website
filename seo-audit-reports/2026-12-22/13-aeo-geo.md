# AEO and GEO assessment

Audit: 22 December 2026. Public HTTP/search observations are evidence, not Google ranking or index-inclusion proof. Search location and underlying engine are undisclosed; query language is explicit. Verified findings, hypotheses, unavailable data, implemented work and outstanding work are separated below. Production accounts, data and configuration were not modified.

## Official documentation reviewed

- [Google AI optimization guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): conventional crawl/index eligibility, helpful content and visible evidence remain central.
- [OpenAI bots](https://developers.openai.com/api/docs/bots): search and training controls are separate.
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers): review documented search/fetch controls and published network identities.
- [Anthropic bots](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler): distinguish Claude-SearchBot, Claude-User and training crawler controls.
- [Bing guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a): URL was consulted, but returned only a JS shell; detailed current guidance was unavailable in that capture.

## Verified / implemented

Robots permits the public site through the wildcard group, excludes API/admin/verification routes and blocks GPTBot. This policy was preserved. Production metadata is index/follow on service/profile pages. User-agent simulations are in baseline evidence; a successful simulation does not prove a verified crawler IP can bypass CDN rules. Readable HTML includes headings, rates, booking conditions, service content and profiles. New definitions and task boundaries are visible content. Schema copy is aligned with reviewed metadata.

## Hypotheses and unavailable data

Clear answers and consistent entity references may improve retrieval; citations and independent recommendations are not guaranteed. No CDN console, verified-bot request logs or authenticated AI product tests were available. llms.txt is optional, not a search requirement; no file was added merely to imply guaranteed discovery. Existing training permissions were not broadened.

## Outstanding

Review CDN logs for the officially published crawler networks, verify index/snippet eligibility through Search Console/Bing, and maintain authentic third-party references. Do not add explicit bot groups that accidentally override the wildcard private-path exclusions.
