"""Generate projection-consistent dotted land from public-domain Natural Earth 110m.
Source GeoJSON is retained in verification/stage-5/natural-earth-land.geojson.
No geospatial runtime dependency or third-party map request is required.
"""
import json
from pathlib import Path

source = json.loads(Path("verification/stage-5/natural-earth-land.geojson").read_text(encoding="utf-8"))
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
for row in range(64):
    y = 6 + row * 6.7
    lat = 85 - y / 433.8 * 145
    for col in range(149):
        x = 4 + col * 6.7
        lon = ((x - 585) % 1000) / 1000 * 360 - 180
        if any(x0 <= lon <= x1 and y0 <= lat <= y1 and inside(lon, lat, poly[0]) and not any(inside(lon, lat, hole) for hole in poly[1:]) for x0, x1, y0, y1, poly in bounded):
            dots.append([round(x, 1), round(y, 1)])
Path("src/data/world-land-dots.json").write_text(json.dumps(dots, separators=(",", ":")), encoding="utf-8")
print(f"Generated {len(dots)} land dots from {len(polygons)} Natural Earth polygons.")
