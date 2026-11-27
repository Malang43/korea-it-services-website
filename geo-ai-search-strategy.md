# GEO and AI search strategy

Current status: unpublished, noindex preview. No citation, ranking, recommendation or crawler ingestion has occurred as part of this work.

The site already offers accessible server-rendered service descriptions, scope tables, static customer questions, process explanations, contact routes and localized internal links. Stage 6 connects consistent Organization/WebSite/page/service identifiers. Keep entity identity and actual service boundaries consistent across visible text, metadata, JSON-LD, documents and both languages. Only publish verified coverage, credentials, statistics and response promises supplied through the business checklist.

## Crawler decisions

The wildcard robots group allows public page crawling, including Googlebot, Bingbot, OAI-SearchBot and PerplexityBot, while excluding nonpublic API/verification paths. Noindex still prevents this unfinished build from being eligible for indexing. No bot-specific allow group accidentally overrides the nonpublic-path restrictions. Actual production CDN/firewall reachability remains untested; a robots allowance alone does not establish access.

- OpenAI distinguishes OAI-SearchBot for search from GPTBot for training; ChatGPT-User represents user-initiated visits. Search and training controls can be selected independently. The current wildcard policy does not introduce a training opt-out; ask the owner to decide training policy before publication. No need to allow training to qualify for search. [Official crawler documentation](https://developers.openai.com/api/docs/bots).
- Googlebot controls Google Search access, including Search AI features. Google provides separate generative-AI controls, including Google-Extended for non-Search uses and training; review the current owner controls at launch rather than assuming a single directive covers Gemini and Search. [Google controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls), [Search AI guidance](https://developers.google.com/search/docs/appearance/ai-features).
- Bing's search guidance also covers Copilot discovery; readable content, crawlable links, clear entities and original evidence matter. Verify Bingbot access on the live host. [Bing guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a).
- PerplexityBot surfaces linked search results and is documented separately from user fetches; it is not a foundation-model training crawler. Check published IP ranges against future WAF rules rather than trusting a spoofable user-agent alone. [Perplexity crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers).

Official documentation was consulted during this audit. Recheck policies and IP lists when launching; crawler behavior and product controls can change. No application firewall allowlist has been deployed locally.

## Content work requiring approval

Replace pending company identity, contacts and operating facts with approved bilingual statements. Supply genuine photographs and documented case outcomes with client permission; keep source attribution until rights and facts are approved. Customer answers should state scope, exclusions, prerequisites and handover evidence concisely. Avoid adding location lists, guarantees or artificial question blocks just to repeat keywords. Preserve the useful existing distinction between smart hands, recurring office IT, GPU installations, retirement and AI integration.

After launch, inspect server/CDN logs for verified search crawler traffic, monitor search impressions/clicks and referral traffic, and manually review whether cited content is accurate. Treat referral attribution and apparent AI visibility as incomplete observations, not a comprehensive measurement of recommendations. There are no invented visibility benchmarks or search volumes.

## llms.txt decision

Do not publish a parallel company fact sheet while identity and evidence are unapproved. llms.txt remains an optional experimental supplementary format, not an indexing/ranking requirement or replacement for HTML, robots, sitemaps or structured data. If later requested, generate a short bilingual link directory from the same route/content source and maintain it with the site. It cannot grant citation guarantees or override bot policies. This stage deliberately adds no llms.txt file.
