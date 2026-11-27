"""Generate projection-consistent dotted land from public-domain Natural Earth 110m.
Source GeoJSON is retained in verification/stage-5/natural-earth-land.geojson.
No geospatial runtime dependency or third-party map request is required.
"""
import json
import math
from pathlib import Path

root = Path(__file__).resolve().parent.parent
source = json.loads((root / "verification/stage-5/natural-earth-land.geojson").read_text(encoding="utf-8"))
projection = json.loads((root / "src/data/world-map-projection.json").read_text(encoding="utf-8"))
polygons = []
for feature in source["features"]:
    geometry = feature["geometry"]
    polygons.extend(geometry["coordinates"] if geometry["type"] == "MultiPolygon" else [geometry["coordinates"]])

def inside(x, y, ring):
    hit = False
    for i, (xi, yi) in enumerate(ring):
        xj, yj = ring[i - 1]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            hit = not hit
    return hit

bounded = [(min(p[0] for p in poly[0]), max(p[0] for p in poly[0]), min(p[1] for p in poly[0]), max(p[1] for p in poly[0]), poly) for poly in polygons]
dots = []
for row in range(math.ceil(projection["height"] / 5.4)):
    y = 3 + row * 5.4
    lat = projection["northLatitude"] - y / projection["height"] * projection["latitudeSpan"]
    for col in range(math.ceil(projection["width"] / 6.2)):
        x = 3 + col * 6.2 + (row % 2) * 3.1
        if x >= projection["width"] or y >= projection["height"]:
            continue
        lon = ((x - projection["longitudeOffset"]) % projection["width"]) / projection["width"] * 360 - 180
        if any(x0 <= lon <= x1 and y0 <= lat <= y1 and inside(lon, lat, poly[0]) and not any(inside(lon, lat, hole) for hole in poly[1:]) for x0, x1, y0, y1, poly in bounded):
            dots.append([round(x, 1), round(y, 1)])
(root / "src/data/world-land-dots.json").write_text(json.dumps(dots, separators=(",", ":")), encoding="utf-8")
print(f"Generated {len(dots)} land dots from {len(polygons)} Natural Earth polygons.")
