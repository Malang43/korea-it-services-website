"""Original Korean text artwork using the project's OFL-licensed Pretendard font.
Export route definitions to verification/enterprise-platform/routes.json first.
No third-party photography or source CV content is used.
"""
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from pathlib import Path
import json
root=Path(__file__).resolve().parent.parent
work=root/'verification/enterprise-platform'; work.mkdir(parents=True,exist_ok=True)
font_path=work/'social-font.ttf'
font=TTFont(root/'public/fonts/pretendard/PretendardVariable.woff2');font.flavor=None;font.save(font_path)
for page in json.loads((work/'routes.json').read_text(encoding='utf-8')):
 image=Image.new('RGB',(1200,630),'#071b31');draw=ImageDraw.Draw(image)
 draw.rectangle((0,618,1200,630),fill='#0665ef')
 draw.text((80,85),'ONSITE IT DESK',font=ImageFont.truetype(str(font_path),32),fill='#71d4f5')
 draw.text((80,145),'LOCAL ENGINEERS. GLOBAL IT SUPPORT.',font=ImageFont.truetype(str(font_path),18),fill='#abc7df')
 title=page['title']['ko'].replace('온사이트 IT 지원','Onsite IT Desk');title_font=ImageFont.truetype(str(font_path),54)
 lines=[];line=''
 for char in title:
  if draw.textlength(line+char,font=title_font)>1040: lines.append(line);line=''
  line+=char
 lines.append(line)
 draw.multiline_text((80,245),'\n'.join(lines),font=title_font,fill='#ffffff',spacing=15)
 draw.text((80,520),'대한민국 · English & 한국어 · onsiteitdesk.com',font=ImageFont.truetype(str(font_path),24),fill='#b7cde1')
 target=root/'public/images/social/ko'/((page['slug'].replace('/','--') or 'home')+'.png')
 image.save(target,optimize=True)
print('Generated',len(json.loads((work/'routes.json').read_text(encoding='utf-8'))),'Korean sharing images with approved public branding.')
