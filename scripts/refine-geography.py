"""Offline Natural Earth map preparation. See map-design-and-geography-report.md.
Requires pyshp, shapely, pyproj; source zips stay in ignored verification evidence.
"""
import json
import math
from pathlib import Path
import shapefile
from shapely.geometry import shape
from shapely import transform
from pyproj import Transformer

root = Path(__file__).resolve().parent.parent
evidence = root / 'verification/netlify-final-refinement'
reader = shapefile.Reader(str(evidence/'geodata/ne_10m_admin_0_countries'))
korea = next(s for s in reader.shapeRecords() if s.record.as_dict()['ADM0_A3'] == 'KOR')
utm = Transformer.from_crs('EPSG:4326', 'EPSG:32652', always_xy=True)
land = transform(shape(korea.shape.__geo_interface__), utm.transform, interleaved=False)
# Keep detailed mainland, Jeju and visible coastal islands. Simplify in metres.
polys = [p.simplify(180, preserve_topology=True) for p in land.geoms if p.area > 800000]
primary=sorted(polys,key=lambda p:p.area,reverse=True)[:2]  # mainland and Jeju
x0=min(p.bounds[0] for p in primary); y0=min(p.bounds[1] for p in primary)
x1=max(p.bounds[2] for p in primary); y1=max(p.bounds[3] for p in primary)
# Fit mainland + Jeju at ONE scale, retaining their actual relative position.
scale = min(320/(x1-x0), 490/(y1-y0))
def project(lon, lat):
    x,y = utm.transform(lon,lat)
    return [round(110+(x-x0)*scale,2), round(48+(y1-y)*scale,2)]
def ring_path(ring):
    coords = [[round(110+(x-x0)*scale,2),round(48+(y1-y)*scale,2)] for x,y in ring.coords]
    return 'M'+'L'.join(f'{x},{y}' for x,y in coords)+'Z'
paths = [ring_path(p.exterior)+''.join(ring_path(h) for h in p.interiors) for p in polys]
places=shapefile.Reader(str(evidence/'places/ne_10m_populated_places'))
names=['Seoul','Incheon','Suwon','Daejeon','Daegu','Busan','Ulsan','Gwangju','Jeju']
cities={r['NAME']:{'lon':r['LONGITUDE'],'lat':r['LATITUDE']} for r in places.records() if r['ADM0NAME']=='South Korea' and r['NAME'] in names}
entity=next(iter(json.loads((evidence/'sejong.json').read_text(encoding='utf8'))['entities'].values()))
assert entity['labels']['en']['value']=='Sejong'
sejong=entity['claims']['P625'][0]['mainsnak']['datavalue']['value']
cities['Sejong']={'lon':sejong['longitude'],'lat':sejong['latitude']}
for city in cities.values(): city['point']=project(city['lon'],city['lat'])
(evidence/'korea-geography.json').write_text(json.dumps({'projection':'WGS84 / UTM zone 52N (EPSG:32652)','source':'Natural Earth 1:10m admin_0 countries and populated places; Sejong: Wikidata Q20929 (CC0)','paths':paths,'cities':cities},separators=(',',':')),encoding='utf8')
print(f'Korea: {len(paths)} coast polygons, {len(cities)} sourced city coordinates')
(root/'src/data/korea-cities.json').write_text(json.dumps(cities,separators=(',',':')),encoding='utf8')
(root/'public/images/korea-coast.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 600"><!-- Natural Earth 1:10m; EPSG:32652; see /licenses/natural-earth.txt --><g fill="#d4e7f8" stroke="#8aafcf" stroke-width="0.7" fill-rule="evenodd">'+''.join(f'<path d="{p}"/>' for p in paths)+'</g></svg>',encoding='utf8')

# World: Equal Earth, with the same projection for dots and city anchors.
world = Transformer.from_crs('EPSG:4326','+proj=eqearth +lon_0=150 +datum=WGS84 +units=m +no_defs',always_xy=True)
wx=17243959.062; wy=8392927.598
def wp(lon,lat):
    x,y=world.transform(lon,lat)
    return [round((x/wx+1)*500,2),round((1-y/wy)*243.35,2)]
source=json.loads((root/'verification/stage-5/natural-earth-land.geojson').read_text(encoding='utf8'))
polygons=[]
for f in source['features']:
    geom=f['geometry']; polygons.extend(geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']])
def inside(x,y,ring):
    hit=False
    for i,(xi,yi) in enumerate(ring):
        xj,yj=ring[i-1]
        if (yi>y)!=(yj>y) and x<(xj-xi)*(y-yi)/(yj-yi)+xi: hit=not hit
    return hit
bounded=[(min(x for x,y in p[0]),max(x for x,y in p[0]),min(y for x,y in p[0]),max(y for x,y in p[0]),p) for p in polygons]
inverse=Transformer.from_crs('+proj=eqearth +lon_0=150 +datum=WGS84 +units=m +no_defs','EPSG:4326',always_xy=True)
dots=[]
for row in range(87):
    py=3+row*5.5
    for col in range(167):
        px=3+col*6+(row%2)*3
        lon,lat=inverse.transform((px/500-1)*wx,(1-py/243.35)*wy)
        if not math.isfinite(lon) or abs(lat)>85: continue
        check=wp(lon,lat)
        if abs(check[0]-px)>1 or abs(check[1]-py)>1: continue
        if any(a<=lon<=b and c<=lat<=d and inside(lon,lat,p[0]) and not any(inside(lon,lat,h) for h in p[1:]) for a,b,c,d,p in bounded): dots.append([px,py])
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 486.7"><!-- Natural Earth public domain, Equal Earth central meridian 150E --><g fill="white">'+''.join(f'<circle cx="{x}" cy="{y}" r="1.05"/>' for x,y in dots)+'</g></svg>'
(root/'public/images/world-equal-earth.svg').write_text(svg,encoding='utf8')
coords={'London':[-.1276,51.5072],'Frankfurt':[8.6821,50.1109],'Dubai':[55.2708,25.2048],'Bengaluru':[77.5946,12.9716],'Singapore':[103.8198,1.3521],'Sydney':[151.2093,-33.8688],'San Francisco':[-122.4194,37.7749],'New York':[-74.006,40.7128],'Seoul':[126.997785,37.568295]}
(root/'src/data/world-equal-earth.json').write_text(json.dumps({'projection':'Equal Earth, central meridian 150E','width':1000,'height':486.7,'cities':{k:wp(*v) for k,v in coords.items()}},separators=(',',':')),encoding='utf8')
print(f'World: {len(dots)} dots, shared Equal Earth projection')
