# Enterprise graphical refinement

1 December 2026. Existing Koreatech Services Next.js site, navy / blue / cyan / white identity preserved.

## Baseline and prioritized corrections

The public Netlify baseline was inspected in Chrome using Playwright: all 70 English/Korean content routes returned 200 at 1440×900, 1366×768, 768×1024, 390×844 and 360×800. No initial page overflow was found. Titles/descriptions were unique, canonicals already pointed at Netlify, and noindex headers were present. Screenshots were inspected beyond response-code checks.

| Priority | Verified weakness | Implemented correction |
| --- | --- | --- |
| High | Korea map was an arbitrary polygon with oval Jeju and approximate locations | Natural Earth 10m coastline, actual Jeju, one projected geographic scale and sourced city anchors |
| High | Map had static region names without useful selection feedback | Marker and region-button selection, live region guidance, quotation link and availability/travel caveats; added Sejong |
| High | Privacy copy still named Vercel | English and Korean privacy copy now identifies Netlify; current README/environment origin updated |
| High | Service diagrams repeated generic orbit motifs | Nine original service-specific technical workflows added beside capabilities; approved photographic heroes retained |
| Medium | World map projection and labels lacked geographic/visual consistency | Equal Earth land dots and city anchors generated together; separated London/Frankfurt labels, clearer routes and Seoul marker |
| Medium | Full navigation had little room to grow around laptop widths | Tighter 1181–1400px spacing, protected CTA width, compact menu below 1181px and visible focus treatment |
| Medium | Estimator lacked clear grouping and selection context | Selectable engagement cards, service/location and staffing/schedule groups, live service/location context, sticky desktop summary and full-width quote CTA |
| Medium | Flat cards, repeated surfaces and abrupt interaction feedback | Shared radii/elevation, subtle border reveals, icon/card hover treatment, gallery focus/zoom, FAQ state styling and process hover feedback |
| Medium | Contact views checked an API whose delivery is source-locked off | Immediate disabled state; no contact availability API request while review lock is active |

## Scope and design decisions

No rebuild, identity change, customer claims, third-party animation framework, remote fonts, paid map API or new photo source was introduced. Shared rules live in `src/app/refinement.css` and are loaded after the established theme by both language layouts. All nine workflow compositions use original arrangements of existing Lucide icons: field work order/verification; router/firewall/switch topology; rack/hardware checks; remote team/local engineer; workplace troubleshooting; endpoint lifecycle; inventory/handling/handover; patch-panel connectivity; and meeting-room infrastructure.

The homepage retains its useful content hierarchy, hero photograph, service portfolio, engineering gallery, technology list, industries, process, FAQ and final CTA. Refinement improves balance, photo framing, spacing, card depth and section surfaces. Project photographs remain the same six sanitized publication files; no source photo or technical identifier was exposed. Lightbox contains the full publication copy rather than creating false technical evidence.

Map interaction works with keyboard, touch and region buttons, with text guidance available independently of marker precision. Decorative routes remain explicitly illustrative. Reduced-motion preferences disable transitions and animation. Mobile global geography can scroll inside its own labeled keyboard-focusable region instead of shrinking all labels to illegible sizes or overflowing the page.

No numeric price was introduced. Hourly, half-day, full-day, remote, additional hours, travel and weekend/holiday requirements remain quotation-based. Future approved rates stay centralized in `src/lib/pricing.ts`; no USD 20 reduction is applied without approved starting rates.

## Evidence

Representative before/local/final-live screenshots, map close-ups, mega-menu images and exported estimates are saved under ignored `verification/netlify-final-refinement/`. The `before/` set captures the original public Netlify site; `local/` captures the verified production build; `live/` now contains the verified deployed commit 655fd7f, including final English/Korean desktop, laptop and mobile screenshots. All 70 live routes passed five viewport checks each.

## Final live graphical review

The deployed Korea map, global map, calculator, Korean map and representative service/project/contact screenshots were visually inspected. Both geography SVGs match the release bytes; all nine distinct service diagrams are present. City labels do not overlap at the five requested widths. Normal-motion hover checks verified service-card elevation/shadow, photo zoom, process feedback, marker highlight and engagement selection in both languages; reduced-motion removes route animation. Compact/laptop navigation and gallery/FAQ interactions pass. No critical graphical defect was identified and no application change was made during this resumed verification. Final evidence is local-only under verification/netlify-final-refinement/live/.
