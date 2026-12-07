# On-page SEO improvement report

7 December 2026. Baseline production commit: `7ebf77e31bf11f90ee9c9a3243c0cbfc49685077`. Initial production inventory: 74 content routes. New inventory: 80 content routes (40 per locale). Indexing remains disabled.

## Implemented changes

- Homepage title and H1 now explicitly describe Korea onsite IT and field engineering; the premium structure and both primary CTAs remain.
- Booking and quotation metadata distinguish transactional intent and pending manual confirmation. No form behavior or delivery code changed.
- All nine service categories have localized Korea-focused titles, existing technical tasks/use cases, preparation and acceptance guidance, exclusions, both request CTAs and a work-order resource link. Existing service-specific capability text remains the substantive source; generic preparation text does not invent capabilities.
- Five industry pages explain distinct customer coordination responsibilities: overseas vendors, MSPs, enterprises, data center operators and integrators.
- One service-area hub and two substantive preparation guides were added in both languages. No mass city pages or unsupported country expansion.
- Stale disabled-enquiry statements were removed from active FAQ, contact metadata and pricing copy. Pricing calculations and email handling were untouched.
- Korean titles use Korean company branding. Existing English/Korean canonicals and language alternates are retained.
- Breadcrumb schema now includes real parent pages; guides have Article schema and indexes use CollectionPage. Organization has a real email ContactPoint and Korean alternate name. No fabricated ratings, offers, addresses or dates.
- Draft privacy content and the duplicate contact entry point stay noindex even after a future approved launch.

## Representative metadata, before and after

| Route | Previous title | Revised title | Revised description |
|---|---|---|---|
| /book-engineer/ | Book an Engineer \| Onsite IT Support | Book an IT Engineer in Korea \| Onsite IT Support | Request an onsite engineer in South Korea. Share your service, location and preferred schedule; availability and scope require manual confirmation. |
| /get-quotation/ | Get a Quotation \| Onsite IT Support | IT Support Quotation Korea \| Onsite IT Support | Request a project quotation for onsite IT support, smart hands or infrastructure work in South Korea. Scope, travel and pricing are confirmed individually. |
| /pricing/ | South Korea IT Support Pricing & Estimate \| Onsite IT Support | IT Support Pricing in Korea \| Onsite IT Support | Plan onsite and remote IT support in South Korea. Prepare a nonbinding estimate request; rates, travel, scope and availability need a confirmed quotation. |
| / | IT Infrastructure & Onsite Engineering in South Korea \| Onsite IT Support | Onsite IT Support Korea \| Smart Hands & IT Engineers | Onsite IT support, smart hands, network installation and field engineering in South Korea for international businesses, MSPs and enterprise IT teams. |
| /services/ | IT Infrastructure Services \| Onsite IT Support | IT Infrastructure Services \| Onsite IT Support | Explore nine technical services for enterprise infrastructure, onsite engineering and workplace IT in South Korea. |
| /insights/ | Insights & Resources \| Onsite IT Support | Insights & Resources \| Onsite IT Support | Practical preparation guides for onsite IT work, network change windows and responsible equipment handovers in Korea. |
| /insights/onsite-project-checklist/ | Preparing an Onsite IT Work Order \| Onsite IT Support | Preparing an Onsite IT Work Order \| Onsite IT Support | A practical checklist for equipment details, access requirements, change control and technical handover before an onsite IT visit. |
| /insights/network-change-readiness/ | Network Change & Rollback Readiness \| Onsite IT Support | Network Change & Rollback Readiness \| Onsite IT Support | Prepare port maps, remote access, test criteria and rollback decisions before a network migration window. |
| /service-areas/ | New page | Onsite IT Support Service Areas in South Korea \| Onsite IT Support | Plan onsite IT work in Seoul, Incheon, Gyeonggi-do and other South Korean regions. Site access, travel and engineer availability require confirmation. |
| /insights/smart-hands-vs-remote-hands/ | New page | Smart hands vs remote hands in Korea \| Onsite IT Support | Choose a practical support scope for a remotely managed site, without relying on ambiguous service labels. |
| /insights/rack-and-stack-readiness/ | New page | Rack and stack preparation checklist \| Onsite IT Support | Plan equipment, rack access, cabling and acceptance before a supervised server installation. |
| /services/onsite-it-field-engineering/ | Onsite IT Field Engineering \| Onsite IT Support | Onsite IT Field Engineering Korea \| Onsite IT Support | Practical onsite assistance for deployments, incidents and scheduled maintenance. Connect your remote engineering team with the equipment and people at your South Korean site. |
| /services/network-infrastructure/ | Network Infrastructure Services \| Onsite IT Support | Network Infrastructure Services Korea \| Onsite IT Support | Installation and physical troubleshooting for enterprise networks. Work is coordinated with your network engineers, with agreed port mappings, connectivity checks and change controls. |
| /services/server-data-center/ | Server & Data Center Services \| Onsite IT Support | Server & Data Center Services Korea \| Onsite IT Support | Physical server and rack support for planned installation and maintenance tasks. Confirm equipment, access requirements and the operating procedure before the visit. |
| /services/remote-smart-hands/ | Remote Hands & Smart Hands \| Onsite IT Support | Remote Hands & Smart Hands Korea \| Onsite IT Support | Eyes, hands and technical coordination at your South Korean site. Follow an agreed runbook, share observations and support remote engineers without extending access beyond the authorized scope. |
| /services/desktop-euc-support/ | Enterprise Desktop & EUC Support \| Onsite IT Support | Enterprise Desktop & EUC Support Korea \| Onsite IT Support | Practical support for workplace computers, peripherals and operating systems. Prepare devices and investigate user issues within your organization's deployment and access policies. |
| /services/microsoft-endpoint-support/ | Microsoft Enterprise & Endpoint Support \| Onsite IT Support | Microsoft Enterprise & Endpoint Support Korea \| Onsite IT Support | Support for Microsoft workplace environments and device deployment. Investigate enrollment, configuration and compliance issues alongside the administrators responsible for your tenant. |
| /services/it-asset-lifecycle/ | IT Asset Lifecycle Management \| Onsite IT Support | IT Asset Lifecycle Management Korea \| Onsite IT Support | Accountable handling of workplace and infrastructure equipment, from inventory checks and provisioning to recovery and decommissioning support. |
| /services/structured-cabling-migration/ | Structured Cabling & Network Migration \| Onsite IT Support | Structured Cabling & Network Migration Korea \| Onsite IT Support | Physical connectivity support for network changes. Confirm patching plans, cable labels, test steps and rollback criteria with your engineering team before work begins. |
| /services/av-workplace-technology/ | AV & Workplace Technology \| Onsite IT Support | AV & Workplace Technology Korea \| Onsite IT Support | Meeting-room surveys, equipment checks and documentation to help specialist AV teams plan work with accurate local information. |

The initial post-build crawl found no duplicate titles, missing H1s, missing image alt attributes or broken internal content links. Title length was under 71 characters for every audited route; this is a readability check, not a search-engine hard limit or a ranking guarantee. Essential content and structured data were available with JavaScript disabled. Final production verification is performed after the consolidated push.
