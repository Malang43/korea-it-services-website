# Smart Hand versus Smart Hands — pre-implementation diagnostic

Recorded 22 December 2026 before source changes. Evidence: `evidence/production-baseline.json`, `source-before.json`, competitor captures and search-batch JSON files.

## Verified findings

- Public HTTP crawl: all 116 discovered public English/Korean URLs returned 200. Only the two privacy pages have noindex. The homepage and Smart Hands page have index/follow metadata and self-referencing canonicals. This establishes crawlability at this observation, not Google index inclusion.
- Production homepage title already contains **Smart Hands** (plural). The site is not simply targeting the singular by mistake. Homepage H1 is “Enterprise IT Support. On Demand in South Korea.” It does not mention Smart Hands.
- `/services/remote-smart-hands/` already covers both terms and uses plural Smart Hands in its title and H1. Preserve this URL. No singular duplicate is justified.
- Its actual meta description is “Onsite IT Desk connects your remote technical team with local hands-on support.” The `platform-seo.ts` first-sentence override discards the authored search description. The resulting snippet omits the service phrase, country and booking context.
- SNS Korea publishes `/smart-hands.php` and a homepage with country and service in its title and H1. Its service page has task, deliverable and customer question sections. These are observed relevance signals; they do not establish a causal ranking advantage.
- Current robots policy allows search crawlers through the wildcard rule and blocks GPTBot. Simulated search user-agent responses are recorded separately; they cannot establish access for verified crawler IPs.

## Hypotheses, not demonstrated causes

The weaker service snippet, broad homepage heading, competition for the plural commercial intent, differing search locations/languages, recent releases, crawl timing and external authority may contribute. Broad singular searches can have different intent. None proves why a particular Google result changed. Canonical selection, query cannibalization, external-link strength and index coverage require data beyond public HTML.

## Unavailable evidence and required validation

No authorized Search Console connector or export is available in this session. Do not report clicks, impressions, CTR, average position, selected canonicals, last crawl or index coverage as measured. Export query × page × country × device for the latest complete 7/28/90 days and preceding equal periods; compare exact singular/plural queries and close variants separately. Inspect the homepage, service URL and all 20 profile URLs. Record user-declared and Google-selected canonicals, last crawl, rendered HTML and exclusion reason. Do not request indexing until the approved release is live.

Search tool runs: 22 December 2026; English/Korean query language; network location and underlying engine undisclosed; no device viewport. Results are discovery observations, **not Google rank positions or independent AI recommendations**. Batched results cannot be assigned to an individual query without separate testing.

## Evidence-supported local changes

1. Keep the existing service URL and bilingual alternates; restore deliberately authored descriptions for all seven affected services.
2. Put onsite IT support, Smart Hands and South Korea in the homepage title and visible H1 without changing the design system.
3. Strengthen the existing Smart Hands page with answer-first definitions, task boundaries, access preparation and related service links; keep approved prices, profiles and manual confirmation conditions.
4. Use the same reviewed metadata in page structured data. Preserve crawler training policy, indexing approval gates and production configuration.

This report is a diagnostic with unresolved Google-specific causes, not a claim that the observed ranking difference has been conclusively explained.

## Individual-query supplement

During the same audit, 50 exact non-branded queries were also submitted individually. See search-benchmark.csv and query-01 through query-50 evidence. These observations do not establish before/after ranking changes or Google rank positions.

| Query | Own URL retrieved | Competitor URL samples |
| --- | --- | --- |
| Smart Hand | Not observed in returned sample |  |
| Smart Hands | Not observed in returned sample |  |
| Smart Hand Korea | Not observed in returned sample |  |
| Smart Hands Korea | Not observed in returned sample | https://snskoreatech.com/ko/contact.php; https://snskoreatech.com/ko/clients.php; https://snskoreatech.com/ |
| Smart Hands South Korea | Not observed in returned sample | https://snskoreatech.com/; https://www.snskoreatech.com/smart-hands.php; https://www.rebootmonkey.com/en/south-korea/smart-hands |
| Smart Hands Seoul | Not observed in returned sample |  |
| Smart Hands services Korea | Not observed in returned sample | https://www.rebootmonkey.com/en/south-korea/smart-hands; https://www.rebootmonkey.com/en/south-korea/seoul/smart-hands; https://www.rebootmonkey.com/en/smart-hands/south-korea |
| Smart Hands support Korea | Not observed in returned sample | https://snskoreatech.com/ko/contact.php; https://www.snskoreatech.com/clients.php; https://snskoreatech.com/ko/clients.php |
| Smart Hands IT support | Not observed in returned sample |  |
| Smart Hands engineer Korea | Not observed in returned sample |  |
| Smart Hands technician Korea | Not observed in returned sample | https://snskoreatech.com/ko/; https://www.rebootmonkey.com/de/remote-hands/seoul; https://www.rebootmonkey.com/en/south-korea/remote-hands |
| Data center Smart Hands Korea | Not observed in returned sample | https://blueit.kr/services/smart-hands-data-center/; https://www.rebootmonkey.com/en/smart-hands/south-korea; https://www.rebootmonkey.com/en/remote-hands/south-korea |
| Remote Hands Korea | Not observed in returned sample | https://www.rebootmonkey.com/fr/remote-hands/seoul; https://www.rebootmonkey.com/en/south-korea/smart-hands |
| Remote Hands Seoul | Not observed in returned sample | https://www.rebootmonkey.com/en/south-korea/seoul/remote-hands |
| Remote and Smart Hands Korea | Not observed in returned sample | https://snskoreatech.com/ko/ |
| Onsite Smart Hands Korea | Not observed in returned sample | https://www.snskoreatech.com/smart-hands.php; https://snskoreatech.com/ko/contact.php |
| Onsite IT Support Korea | Not observed in returned sample |  |
| On-site IT Support Korea | Not observed in returned sample | https://www.snskoreatech.com/; https://snskoreatech.com/; https://www.snskoreatech.com/about.php |
| IT Field Services Korea | Not observed in returned sample | https://www.blueit.kr/; https://itisitinc.com/; https://blueit.kr/ |
| IT Engineer Dispatch Korea | Not observed in returned sample |  |
