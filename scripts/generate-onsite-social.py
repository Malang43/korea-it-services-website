from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import json
font='C:/Windows/Fonts/malgun.ttf'
for page in json.loads(Path('verification/onsite-routes.json').read_text(encoding='utf-8')):
 im=Image.new('RGB',(1200,630),'#0b1426');d=ImageDraw.Draw(im);d.rectangle((0,618,1200,630),fill='#06b6d4');d.text((80,90),'ONSITE IT SUPPORT',font=ImageFont.truetype(font,30),fill='#67d6e7')
 text=page['title']['ko'];lines=[];line=''
 for c in text:
  if d.textlength(line+c,font=ImageFont.truetype(font,52))>1040:lines.append(line);line=''
  line+=c
 lines.append(line)
 d.multiline_text((80,225),'\n'.join(lines),font=ImageFont.truetype(font,52),fill='white',spacing=16)
 d.text((80,500),'South Korea | English & Korean',font=ImageFont.truetype(font,25),fill='#b4c5dc')
 im.save('public/images/social/ko/'+(page['slug'].replace('/','--') or 'home')+'.png')
