# Production asset provenance

| Files | Source and rights |
| --- | --- |
| `public/fonts/pretendard/PretendardVariable.woff2` | Pretendard 1.3.9, Kil Hyung-jin; SIL Open Font License 1.1, retained in adjacent LICENSE.txt. Original file is unmodified. |
| `LocalLatinSubset.woff2`, `LocalKoreanSubset.woff2` | Project-generated derivatives with renamed internal family/instance records respecting the reserved name. Same OFL; see SUBSET-NOTICE.txt and scripts. |
| `src/data/world-land-dots.json`, `public/images/world-land.svg` | Generated from Natural Earth 1:110m public-domain land, not reference-site artwork. Source/notice: public/licenses/natural-earth.txt. City routes and SVG composition are project code. |
| `public/images/social/ko/*.png` | Fifteen project-generated typographic Korean social cards using the licensed font and approved display text; no reference photograph/logo. Regenerate if identity/content changes. |
| English social image endpoints | Project-generated text/layout in Next image response routes; no third-party project photo or reference logo. |

Natural Earth source: https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson ; terms: https://www.naturalearthdata.com/about/terms-of-use/ . Raw geographic input remains local at `verification/stage-5/natural-earth-land.geojson`; download it separately to regenerate dots. Committed dots/SVG suffice for an npm build.

Original reference screenshots/raw evidence remain local and excluded from Git. During Stage 9, the owner explicitly authorized all listed original assets and confirmed the required rights. Nine project photographs, the portrait, red logo and browser icons are now included locally; see the inventory below. The owner separately requested that business details remain pending, so the QR and three original PDFs are retained only as private verification evidence and are not shipped. Case attribution, credentials, contact destinations and service guarantees remain unconfirmed.

## Owner-authorized Stage 9 assets

Authorization was given in the Stage 9 conversation on 28 November 2026 (Asia/Karachi), before incorporation. No additional public licence is asserted; the basis is the owner's explicit permission and rights confirmation. Source/download/output SHA-256 records remain locally in `verification/stage-9/asset-downloads.json` and `optimized-assets.json`.

| Local files | Original source | Processing |
| --- | --- | --- |
| `public/images/projects/*.webp` (nine files) | Nine named `_astro/*.jpg` originals on https://kurotech.io; exact file/URL/hash mapping in `public/licenses/approved-assets.json` | Original dimensions/aspect ratios retained; WebP quality 85; metadata stripped; existing source redactions retained. No generated project photographs. |
| `public/images/team/approved-founder.webp` | https://kurotech.io/images/usman-asim.jpg | 256×320 WebP; no identity, biography or credential claim adopted. |
| `public/images/brand/approved-logo.png` | https://kurotech.io/brand/logo.png | Original 1600×1600 PNG reduced to 320×320 for 32px/80px display; no recreated artwork. |
| `public/icons/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Same original root filenames on https://kurotech.io | Authorized originals; SVG inspected for executable/external content; Apple PNG 180×180. |

The three PDF originals and contact QR are authorized for reuse as assets, but their business-content publication is explicitly pending. Do not move them from private verification into `public/` or activate their destinations without the owner's further confirmation. Existing independent social images and licensed fonts remain in use; no original social artwork was copied.
