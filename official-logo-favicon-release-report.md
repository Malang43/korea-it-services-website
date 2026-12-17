# Official logo, favicon and sharing metadata

16 December 2026. The owner-supplied `onsiteitdesk-logo.png` is now the source for the favicon family, Apple Touch Icon, Organization logo and social-card branding. The1254 x1254 original is retained unchanged in the project root. Assets were resized and encoded directly with the installed Sharp library; no logo was recreated or traced. Source hash, generated dimensions and byte counts are in `verification/official-branding/asset-generation.json`.

## Release assets

| URL | Dimensions | Purpose |
|---|---|---|
| `/favicon.ico` |16,32,48,96,192,256 px entries | Stable browser/search favicon |
| `/icons/favicon.ico` | Identical ICO bytes | Compatibility for the previously used URL |
| `/icons/favicon-48.png` |48 x48 | PNG favicon |
| `/icons/favicon-96.png` |96 x96 | PNG favicon |
| `/icons/favicon-192.png` |192 x192 | Large PNG icon |
| `/icons/favicon-512.png` |512 x512 | High-resolution icon |
| `/icons/apple-touch-icon.png` |180 x180 | Apple Touch Icon |
| `/images/brand/onsiteitdesk-logo.png` |512 x512 | Official Organization logo |

The previous geometric SVG favicon was removed. The previous ICO and Apple PNG were overwritten with the official artwork. Metadata uses one explicit icon family, shared across languages, and one Apple declaration. No additional automatic app icon files were added to compete with those declarations. Legacy favicon environment overrides cannot reintroduce the retired artwork through the shared helper; environment files and secrets were not edited. The older asset-generation script now invokes the official-logo generator instead of regenerating the retired mark.

Organization JSON-LD now uses a512px ImageObject with absolute URL, dimensions and the company name. This also applies to the existing article publisher Organization graph. Official logo metadata is independent of an obsolete logo environment override. Business identity, public directory references, canonicals, hreflang, prices and indexing approval gates remain intact.

## Social sharing

Existing `/home-share-image/` and English page-sharing routes now include the official logo while retaining page-specific titles and existing copy. All42 existing Korean raster cards have the logo in an unused top corner; Korean typography, dimensions and URL paths are preserved. No translation was rasterized again. The older English metadata helper now addresses the actual `en--` route convention rather than an incomplete route name.

Engineer photograph previews and article featured images remain primary. An official branded card is included as an additional sharing image. Blog pages also explicitly declare the common favicon family. These changes do not publish articles or alter their approval state. Preview the generated cards in `verification/official-branding/gallery.html`.

## Completed local checks

`node --conditions=react-server scripts/verify-official-branding.mjs` passed:

- Six declared icon resources exist, with correct PNG dimensions and file signatures.
- All six ICO directory entries decode at the declared sizes; both ICO URL files are identical.
- All106 localized standard-page metadata results use the same official icon declarations, preserving canonical configuration.
- Organization logo uses the official absolute512px image URL.
- Existing robots rules allow the homepage, favicon/icon and logo paths while retaining private-path and GPTBot training restrictions.
- Three actual sharing handlers render PNG responses at1200 x630 with the official logo visibly present. All42 Korean cards retain1200 x630 dimensions.

TypeScript and focused ESLint pass. PNG and social previews were inspected visually. This is local source/file/handler evidence, not a claim of production deployment, Googlebot visits or a changed Google search result.

## HTTP/browser verification - core scope passed

The owner rebuilt and started the server. `node scripts/verify-official-branding-runtime.mjs` passed the following checks without any agent-started server:

- Eight asset URLs under each of Googlebot and Googlebot-Image user-agent strings:16 HTTP200 results, correct MIME types and byte equality with the generated assets.
- Eight representative EN/KO homepage, service, engineer and blog pages: five unique icon alternatives, one Apple icon, Organization logo where the graph is present, and sharing metadata.
- Five served social-image URLs: HTTP200, PNG content type,1200 x630 dimensions and visible logo pixels.
- JavaScript/hydration errors and the actual local robots response.

The HTTP ledger `verification/official-branding/runtime.json` is passed:16 bot-agent asset responses,8 metadata pages,5 social images and zero JavaScript/hydration errors. User-agent simulations demonstrate local accessibility only; production Netlify firewall behavior and actual crawler visits require evidence after the consolidated release. The local preview intentionally retains its noindex headers; production launch/indexing approvals have not been weakened.

## Consolidated release follow-up

No commit, push, deployment, subscription, paid API or production credit was used. Existing website functionality, profiles, CMS, scheduling, pricing, booking and quotation flows were preserved. The active-reference review also identified the old shared header/footer mark and email artwork. The shared mark now uses the official image within its existing SVG sizing box, retaining responsive dimensions and adjacent wordmark text. Booking/quotation email templates now reference the official logo as a square64px image; delivery logic and provider configuration are unchanged. All mocked request/email regressions pass with no real emails sent. Eight updated mocked email previews and139 source files were checked; no retired logo paths remain active. Unreferenced legacy artwork and historical provenance documents are retained. Generated uniform photography was not altered. The owner completed that rebuild. Final `--brand-mark` runtime acceptance passed on all8 representative EN/KO pages. The additional layout/email check passed8 actual website viewport combinations and16 mocked email viewport combinations; logo dimensions are36px desktop,30px mobile and64px in email, square and undistorted. No horizontal overflow was observed. Twelve focused screenshots were captured and inspected in `verification/official-branding/layout-gallery.html`. `final-acceptance.json` records completion. No additional local rebuild is pending.

After the approved consolidated production release, verify the public icon/logo URLs and homepage HTML with the production hostname, then use the existing Search Console property to request a homepage recrawl if desired. Google controls whether and when the favicon appears; recrawling and processing may take days or weeks and display is not guaranteed. [Google favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search). Organization-logo eligibility is separate from a search favicon and does not guarantee a knowledge panel. [Google Organization documentation](https://developers.google.com/search/docs/appearance/structured-data/organization).
