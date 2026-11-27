"""Render the licensed map's identical dots as a cacheable SVG image layer."""
import json
from pathlib import Path
root = Path(__file__).resolve().parent.parent
dots = json.loads((root/'src/data/world-land-dots.json').read_text())
circles = ''.join(f'<circle cx="{x}" cy="{y}" r="1.15"/>' for x,y in dots)
(root/'public/images/world-land.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 433.8"><!-- Natural Earth public domain; see /licenses/natural-earth.txt --><g fill="white">'+circles+'</g></svg>',encoding='utf-8')
