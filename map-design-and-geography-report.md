# Map design and geography

1 December 2026.

## South Korea

The rough manually drawn polygon and oval Jeju were replaced with public-domain [Natural Earth 1:10m admin_0 countries](https://naturalearth.s3.amazonaws.com/10m_cultural/ne_10m_admin_0_countries.zip). The KOR feature is projected offline with **WGS84 / UTM zone 52N, EPSG:32652**, preserving one scale for mainland, coastal islands and Jeju. Topology-preserving simplification uses a 180m tolerance. Fifty-two visible coast polygons over 0.8 km² are retained. The viewport is fitted to the mainland and Jeju; remote offshore territory may fall outside it. This is a service-planning visualization, not a legal boundary reference or navigation chart. No invented provincial boundaries are drawn.

Coordinates for Seoul, Incheon, Suwon, Daejeon, Daegu, Busan, Ulsan, Gwangju and Jeju come directly from [Natural Earth 1:10m populated places](https://naturalearth.s3.amazonaws.com/10m_cultural/ne_10m_populated_places.zip). Sejong uses the CC0 coordinate statement in [Wikidata Q20929](https://www.wikidata.org/wiki/Q20929): 36.487002° N, 127.282234° E. City centers are geographic references, not office addresses. Natural Earth coordinates may differ from city-hall coordinates; they have not been manually guessed.

`src/data/korea-cities.json` contains both longitude/latitude and projected anchors. `public/images/korea-coast.svg` supplies the coastline without shipping its paths as hydrated JavaScript. Markers use the same transform as the coast. Labels are deliberately displaced to separate dense capital-area cities; leader lines lead back to the actual projected positions. Jeju keeps its true outline and relative location; it is neither enlarged nor moved into an inset.

Gyeonggi-do is a province, not a city. Selecting it highlights Suwon as an explicitly labeled provincial reference and asks for the actual site address. “Other South Korean regions” remains available without inventing an additional city marker. All required locations appear in the region controls and estimate builder, including Sejong.

Map groups support Enter/Space, visible focus, accessible names and pressed states. Equivalent HTML buttons have 44px minimum height. A live text panel provides regional planning information and a quotation link. The same availability, scheduling, travel and no-permanent-office caveats are present in English and Korean. There is no map tile service, SDK, geolocation request or external runtime data call.

## Global network

The existing Natural Earth 110m land geometry is retained as the source and regenerated as **Equal Earth, central meridian 150° E**. Land-dot sampling and every city marker use that same transform. The Pacific-centered view communicates international coordination with Seoul while avoiding the old high-latitude equirectangular stretching. Source geometry is generalized at 110m, appropriate to an illustrative world view; the Korea map uses the finer 10m source.

`public/images/world-equal-earth.svg` has 3,614 land dots. `src/data/world-equal-earth.json` stores the projected city anchors. London/Frankfurt labels are offset separately, the Seoul target is emphasized, route weights are subdued, and motion is slower and paused outside the visible section. Reduced-motion settings remove it. On narrow screens, a labeled scroll region keeps labels readable without page-level horizontal overflow.

International connections remain explicitly illustrative: no office, verified client location, completed project or international service guarantee is asserted.

## Licensing and reproducibility

[Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/) place its vector and raster data in the public domain. Wikidata structured data is CC0. Attribution and source URLs are included in `public/licenses/natural-earth.txt` and `ASSET_LICENSES.md`.

`scripts/refine-geography.py` reproduces both assets using pyshp, shapely and pyproj. Downloaded archives and shape files remain in ignored `verification/netlify-final-refinement/`; the existing world source is under ignored `verification/stage-5/`. These are offline development dependencies, not browser/server runtime dependencies. The small Korean font subset includes the added location names and UI copy.

## Final hosted geography verification

Commit 655fd7f is now served by Netlify. Both live SVGs return 200, are Brotli encoded, and match the verified release bytes: korea-coast.svg SHA-256 94abca45d0ef4342d56746fad3650797b4de93b7ca3f33f72fb8edff0029ebd2; world-equal-earth.svg SHA-256 872a375b3f1620d8aa3e5d58eceba6183213d4888e9ab7293ca75cace0a0b23d. All ten live city anchors match the coordinate dataset. An independent EPSG:32652 forward-projection check confirms one uniform scale and placement residual below 0.05 SVG units, allowing coordinate rounding.

Actual rendered English/Korean label bounds were checked at 1440, 1366, 768, 390 and 360px: no overlaps. All ten city dots respond to pointer selection in both languages, and keyboard/button alternatives pass. Mainland and Jeju shapes, marker placement and global map were inspected in live screenshots. The viewport and generalized-boundary limitations above still apply. No map source was edited and no deployment was triggered during final verification.
