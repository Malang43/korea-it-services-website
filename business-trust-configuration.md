# Business platform trust section

The shared English/Korean footer and About page use the same `BusinessVerification` component. The section contains four compact platform cards with neutral backgrounds, borders, responsive layout and lightweight CSS hover effects. No third-party widget scripts or animations are loaded.

Account status recorded from the latest owner update:

- Google Business Profile: verified and owner-managed; direct public listing URL pending.
- Clutch: active Free Profile. Neither Clutch Verified nor Premier Verified has been purchased.
- GoodFirms: active Free Partner account with the standard Verified label reported in the dashboard. PRO verification has not been purchased.
- TechBehemoths: active public company profile. The reported gray checkmark does not establish entitlement to the blue verification badge.
- Bing Places: postal PIN pending; excluded from verified-platform presentation.

These account details are maintained in the tracker, not displayed as internal approval or pending-verification messages on the website. No awards, ratings or certifications are added to structured data.

Configuration: `src/lib/external-authority.ts`.

- `publicCompanyProfiles` contains the confirmed Clutch and TechBehemoths public company URLs.
- `pendingCompanyProfiles` accepts the exact Google Business Profile and GoodFirms public URLs when supplied. Until then, their cards have no invented destination and are not clickable. All four cards can become clickable once those two URLs are available.
- `platformLogoPaths` contains the genuine Google and GoodFirms assets already obtained. Set the empty Clutch and TechBehemoths entries to local public paths only after authorized official artwork is available, for example `/images/platforms/clutch.svg` and `/images/platforms/techbehemoths.svg`. Empty entries use neutral interface icons, not simulated platform logos or badges.

The Google asset is the authentic Google G identity, not a fabricated Google Business Profile verification badge. Images have descriptive platform-logo alt text. Organization `sameAs` receives only confirmed public profile URLs, together with the existing official social profiles; review-submission links and account dashboards are excluded.

Pending acceptance: one consolidated owner-run production build and actual browser checks for this refinement. No separate deployment is required or authorized.
