# Engineer cards and global typography — source ready, runtime acceptance pending

The source correction replaces legacy compact-card rules that forced11–13px copy, a two-line summary clamp, narrow four-column cards and a24px price. Those explicit rules were the reason earlier broad typography settings did not reliably enlarge the card elements. The currently running production build also cannot show unbuilt source changes.

Implemented across the shared homepage/directory cards: compact portrait-and-identity header, full readable summary, prominent internal classification, location, language/proficiency chips, existing approved skill badges, aligned rate/actions, and removal of the New Profile fallback. Desktop uses three cards with the existing keyboard-accessible horizontal controls, or the responsive directory grid. Mobile cards remain scrollable with clear booking actions. Photographs use contain sizing within the compact portrait area to avoid cutting off faces. Names, individual roles, photos, rates and booking destinations remain intact. Lee is first and Deep second.

Classification names: L1 — IT Support Engineer; L2 — Technical Specialist; L3 — Senior Technical Specialist, with Korean equivalents. These are internal service tiers, not SFIA levels or certifications. Classification presentation is shared across cards, mini-CV popups, standalone profiles and booking selections.

Proficiency configuration now supports all eight requested descriptive labels. Lee: Korean Native, English Expert. Deep: English Native, Korean Expert, including Korean in his owner-approved working languages. Other engineers retain their confirmed working languages without invented levels. `engineer-language-approval-table.csv` is the single consolidated table for remaining approvals. Proficiency descriptions are not represented as language certificates.

Measured in actual browser computed styles on offline source-rendered fixtures at1920×1080,1440×900,1366×768 and390×844, in both languages, checking all ten cards at every viewport:

| Element | Desktop computed size |
|---|---|
| Engineer name |24px, bold|
| Role |17px|
| Classification |14px|
| Location |15px|
| Language/proficiency |14px|
| Biography |16px|
| Skill badge |14px|
| Button |16px|
| Hourly price |32px|
| Visible header navigation/actions |15px|

Mobile names are23px and roles16px; the other listed minima are preserved. The existing shared responsive16–18px primary-body and larger section-heading rules remain in place. The approved trust configuration and functional systems were not modified.

Evidence: `verification/card-typography/offline/results.json` and eight screenshots. These are **offline source-rendered browser measurements**, not acceptance of the owner-run production server. Eight actual pre-change homepage screenshots at the requested desktop/mobile viewports are retained in `verification/card-typography/before/`.

After the one consolidated owner rebuild, run `node scripts/verify-engineer-card-typography.mjs` for actual rendered card/navigation measurements and screenshots, `node scripts/capture-card-review.mjs after` for normal homepage screenshots, and the prepared full navigation, responsive layout, accessibility, forms/CMS read-only and SEO acceptance checks. Do not mark complete until actual current-build navigation passes.

Design references: Field Nation's [technician profile guidance](https://fieldnation.com/getting-started-technicians) and [profile improvement guide](https://fieldnation.com/resources/improve-your-profile) informed the photo, summary and skill hierarchy. [SFIA responsibilities](https://sfia-online.org/en/sfia-9/responsibilities) distinguishes responsibility/autonomy through seven levels; no equivalence to this site's three internal tiers is asserted. The Upwork homepage could not be retrieved by the web tool; its official [profile essentials guide](https://support.upwork.com/hc/en-us/articles/360016252373-How-to-build-your-freelancer-profile-the-essentials) was reviewed instead, informing the concise role/summary, skills, rate and honest language-level presentation. No claim of a completed Upwork homepage visual study is made.

The Supabase read-only audit is documented separately in `current-blog-publication-status.md`, with the complete actual calendar in `current-live-blog-calendar.csv`. No database record was modified.

No commits, pushes, deployments, purchases, article approvals/publication, real emails or credential changes were performed.
