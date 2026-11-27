# Production asset provenance

| Files | Source and rights |
| --- | --- |
| `public/fonts/pretendard/PretendardVariable.woff2` | Pretendard 1.3.9, Kil Hyung-jin; SIL Open Font License 1.1, retained in adjacent LICENSE.txt. Original file is unmodified. |
| `LocalLatinSubset.woff2`, `LocalKoreanSubset.woff2` | Project-generated derivatives with renamed internal family/instance records respecting the reserved name. Same OFL; see SUBSET-NOTICE.txt and scripts. |
| `src/data/world-land-dots.json`, `public/images/world-land.svg` | Generated from Natural Earth 1:110m public-domain land, not reference-site artwork. Source/notice: public/licenses/natural-earth.txt. City routes and SVG composition are project code. |
| `public/images/social/ko/*.png` | Fifteen project-generated typographic Korean social cards using the licensed font and approved display text; no reference photograph/logo. Regenerate if identity/content changes. |
| English social image endpoints | Project-generated text/layout in Next image response routes; no third-party project photo or reference logo. |

Natural Earth source: https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson ; terms: https://www.naturalearthdata.com/about/terms-of-use/ . Raw geographic input remains local at `verification/stage-5/natural-earth-land.geojson`; download it separately to regenerate dots. Committed dots/SVG suffice for an npm build.

Original reference screenshots/raw evidence remain local and excluded from Git. No reference-company photo, logo, portrait, QR or PDF is included. Approved replacement assets and case publication permissions remain required. Independently written implemented page content retains explicit pending/reference attribution; source-inspired descriptions are not verified company case evidence or legal authorization to publish business claims.
