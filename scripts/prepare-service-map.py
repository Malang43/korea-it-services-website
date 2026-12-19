import json,math,hashlib
from pathlib import Path
source=Path('verification/optimization/ne-countries.geojson');data=json.loads(source.read_text(encoding='utf-8'));feature=next(f for f in data['features'] if f['properties']['ADM0_A3']=='KOR');polys=feature['geometry']['coordinates'];project=lambda lon,lat: (260+(lon-127.9)*72, 300-(math.log(math.tan(math.pi/4+math.radians(lat)/2))-math.log(math.tan(math.pi/4+math.radians(36)/2)))*4125.2961)
paths=[]
for polygon in polys:
 for ring in polygon:
  points=[project(lon,lat) for lon,lat,*_ in ring];assert all(0<=x<=560 and 0<=y<=600 for x,y in points), 'Geographic boundary clipped';paths.append('M'+'L'.join(f'{x:.2f},{y:.2f}' for x,y in points)+'Z')
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 600"><title>South Korea geographic boundaries</title><path fill="#edf3f6" stroke="#66869c" stroke-width="0.8" stroke-linejoin="round" fill-rule="evenodd" d="'+''.join(paths)+'"/></svg>'
Path('public/images/korea-service-coverage.svg').write_text(svg,encoding='utf-8')
cities=json.loads(Path('src/data/korea-cities.json').read_text());cities['Pyeongtaek']={'lon':127.1127,'lat':36.9921}
for city,value in cities.items():value['point']=[round(v,2) for v in project(value['lon'],value['lat'])]
Path('src/data/service-map-cities.json').write_text(json.dumps(cities,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
Path('public/licenses/korea-service-coverage.json').write_text(json.dumps({'dataset':'Natural Earth 1:10m Admin 0 Countries','version':'5.1.2 repository tag','source':'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_admin_0_countries.geojson','license':'Public domain','terms':'https://www.naturalearthdata.com/about/terms-of-use/','sourceSha256':hashlib.sha256(source.read_bytes()).hexdigest(),'projection':'Mercator; same transform for geographic boundary and city coordinates','polygons':len(polys),'note':'Generalized cartographic boundaries; service planning only. Markers are cities, not offices.'},indent=2),encoding='utf-8');print('Map:',len(polys),'polygons;',len(svg),'bytes')
