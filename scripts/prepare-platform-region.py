"""Project NGII/UNGEGN's Pyeongtaek reference point with the existing UTM map.
Province selection uses the existing Suwon marker as a representative location.
"""
import json
from pathlib import Path
from pyproj import Transformer
root=Path(__file__).resolve().parent.parent
cities=json.loads((root/'src/data/korea-cities.json').read_text(encoding='utf-8'))
project=Transformer.from_crs('EPSG:4326','EPSG:32652',always_xy=True)
a,b=cities['Seoul'],cities['Jeju'];ax,ay=project.transform(a['lon'],a['lat']);bx,by=project.transform(b['lon'],b['lat'])
scale=(a['point'][0]-b['point'][0])/(ax-bx);ox=a['point'][0]-ax*scale;oy=a['point'][1]+ay*scale
x,y=project.transform(127.11,36.99)
data={'Pyeongtaek':{'longitude':127.11,'latitude':36.99,'point':[round(x*scale+ox,2),round(-y*scale+oy,2)],'source':'https://ungegn.un.org/dashboard/cities/details?crM49=410&id=2628','coordinateProvider':'National Geographic Information Institute, Republic of Korea, through UNGEGN','projection':'EPSG:32652, same uniform scale as korea-coast.svg'}}
(root/'src/data/platform-korea-points.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
print(data)
