# Required asset inventory

Status: project font, original typographic social graphics and the licensed geographic derivation are available. The real company/project assets below remain missing or unapproved. No reference logo, protected photograph, portrait, QR or document was downloaded. Empty slots remain explicit placeholders in both languages.

File names below are proposed stable destinations, not claims that files exist. Dimensions are recommended delivery sizes; aspect ratio/frame is the layout requirement. Supply rights/source, publication permission, alt/caption approval and required redactions with each file.

| Required filename | Format / recommended size | Pages using it (English and Korean) | Destination / configuration | Status |
| --- | --- | --- | --- | --- |
| `approved-logo.svg` | Authorized square SVG; transparent background; readable at 32x32 and 80x80 | Header/footer on all 30; capability document | `public/images/brand/`; `BRAND_LOGO_PATH` | Missing |
| `favicon.svg` (optionally `favicon.ico`) | SVG square; ICO with 16/32/48px; optionally 180px Apple artwork in a later metadata review | All pages/browser tab | `public/icons/`; `BRAND_FAVICON_PATH` | Missing; current empty data icon avoids broken requests |
| `patch-panel-closeout.webp` | 4:3 landscape; at least 1600x1200 | Home gallery, field report, work index and Catalyst case (3:4 crop) | `public/images/projects/`; `HOME_CABLING_PHOTO_PATH` | Missing |
| `switch-stack-closeout.webp` | 4:3 landscape >=1600x1200; ideally original portrait too for 3:4 case crop | Home, field report, Catalyst case | `public/images/projects/`; `HOME_SWITCH_PHOTO_PATH` | Missing |
| `network-equipment-inventory.webp` | 4:3 landscape >=1600x1200; allow 4:5 decommissioning crop | Home and decommissioning | `public/images/projects/`; `HOME_EQUIPMENT_PHOTO_PATH` | Missing |
| `retired-rack-servers.webp` | 4:5 portrait >=1200x1500 | Decommissioning gallery | `public/images/projects/`; `PHOTO_RACK_SERVERS_PATH` | Missing |
| `server-before-removal.webp` | 3:4 portrait >=1200x1600; allow 4:5 decommissioning and 4:3 card crops | Decommissioning, work index, server case; narrow 212px desktop figure | `public/images/projects/`; `PHOTO_SERVER_RACK_PATH` | Missing |
| `staged-power-stack-parts.webp` | 3:4 portrait >=1200x1600 | Catalyst case | `public/images/projects/`; `PHOTO_STAGED_PARTS_PATH` | Missing |
| `catalyst-9300-units.webp` | 3:4 portrait >=1200x1600 | Catalyst case | `public/images/projects/`; `PHOTO_SWITCH_UNITS_PATH` | Missing |
| `ups-network-card.webp` | 4:3 landscape >=1600x1200 | Cable-connectivity case | `public/images/projects/`; `PHOTO_UPS_NETWORK_PATH` | Missing |
| `catalyst-3650-rear.webp` | 4:3 landscape >=1600x1200 | Cable case and work index | `public/images/projects/`; `PHOTO_STACK_REAR_PATH` | Missing |
| `approved-founder.webp` | 4:5 portrait >=640x800; original photograph, not generated person | AI engineering; 128x160 frame | `public/images/team/`; `FOUNDER_PORTRAIT_PATH` | Missing |
| `capability-statement-en.pdf` | Searchable/tagged PDF, A4; approved content/brand/contact details; embedded fonts | English capability page, document actions/footer | `public/downloads/`; `CAPABILITY_PDF_EN_PATH` | Missing; local generated draft is not published here |
| `capability-statement-ko.pdf` | Searchable/tagged A4 PDF; embedded Korean font | Korean capability page, document actions/footer | `public/downloads/`; `CAPABILITY_PDF_KO_PATH` | Missing; local generated draft is not published here |
| `company-brochure-en.pdf` | Searchable A4 PDF; final approved company/service copy | Shared footer, vendors, about | `public/downloads/`; `BROCHURE_PDF_PATH` | Missing |
| `contact-qr.png` | Square PNG >=512x512; full quiet zone; tested at 128x128 display size | Contact sidebar, hidden below 768px | `public/images/contact/`; `CONTACT_QR_PATH` | Missing; must encode approved contact destination |

## Available assets

| Asset | Dimensions / source | Current usage / limits |
| --- | --- | --- |
| Pretendard Variable | Existing `public/fonts/pretendard/PretendardVariable.woff2` and its OFL licence | English/Korean UI; embedded in tested print PDFs. No new web font was added |
| English homepage social graphic | 1200x630, original typography at `/home-share-image/` | Uses configured display name |
| 14 English page social graphics | 1200x630 at `/page-share-image/{slug}/` | Original typography; name/title follow config/content |
| 15 Korean social PNGs | 1200x630 in `public/images/social/ko/` | Stage 4 original artwork using licensed Pretendard; existing branding; regenerate when display names change |
| World land dots | 2,871 dots derived from Natural Earth 1:110m land, public domain | `src/data/world-land-dots.json`; 1000x433.8 responsive SVG; no map SDK or remote tiles |
| Natural Earth notice | `public/licenses/natural-earth.txt` | Source and public-domain terms recorded; raw input and checksum retained in Stage 5 evidence |

## Review-only outputs

`verification/stage-5/capability-en-draft.pdf` and `capability-ko-draft.pdf` are actual Chrome-generated review PDFs. They contain pending business information and draft markings; do not move them to public downloads as approved assets. Rasterized PDF pages and affected-page screenshots are verification evidence, not reusable company photographs.

Configured files must be placed under `public/`, then referenced by root-relative paths in `.env.local`. Missing document paths render unavailable spans; missing photo paths render labeled frames. Path validation rejects traversal, external hosts, queries, fragments and encoded/backslash paths. The actual delivered file, format, content and crop still require inspection after it is supplied. Multiple crops of one source must be reviewed; a single wide source cannot always satisfy a narrow portrait crop accurately.

Natural Earth usage is permitted by its [public-domain terms](https://www.naturalearthdata.com/about/terms-of-use/). The city routes are illustrative and do not assert offices, clients or service coverage.
