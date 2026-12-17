"""Original article-specific layouts with owner/licensed photos and the official mark."""
import json, textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps
from fontTools.ttLib import TTFont
root=Path(__file__).resolve().parent.parent
work=root/'verification/blog-refinement';work.mkdir(parents=True,exist_ok=True)
font=TTFont(root/'public/fonts/pretendard/PretendardVariable.woff2');font.flavor=None;font.save(work/'social-font.ttf')
articles=json.loads((root/'content/articles.json').read_text(encoding='utf-8'))
for locale in ['en','ko']:
 folder=root/'content/blog-social'/locale;folder.mkdir(parents=True,exist_ok=True)
 for article in articles:
  im=Image.new('RGB',(1200,630),'white');draw=ImageDraw.Draw(im)
  photo=Image.open(root/('public'+article['image'])).convert('RGB');photo=ImageOps.fit(photo,(460,630),method=Image.Resampling.LANCZOS);im.paste(photo,(740,0))
  mark=Image.open(root/'public/images/brand/onsiteitdesk-logo.png').convert('RGBA');mark.thumbnail((60,60));im.paste(mark,(46,34),mark)
  f=lambda size:ImageFont.truetype(str(work/'social-font.ttf'),size)
  draw.text((120,47),'ONSITE IT DESK',font=f(28),fill='#142438')
  draw.text((50,133),'현장 IT 인사이트' if locale=='ko' else 'FIELD GUIDES & INSIGHTS',font=f(20),fill='#005FCC')
  title=article[locale]['title'];size=43
  while True:
   lines=[];line=''
   units=list(title) if locale=='ko' else title.split(' ')
   for unit in units:
    test=line+(' ' if line and locale=='en' else '')+unit
    if draw.textlength(test,font=f(size))>640 and line:lines.append(line);line=unit
    else:line=test
   lines.append(line)
   if len(lines)<=6:break
   size-=2
  draw.multiline_text((50,185),'\n'.join(lines),font=f(size),fill='#142438',spacing=13)
  draw.rectangle((50,552,690,556),fill='#005FCC');draw.text((50,577),'한국 현장 IT 지원' if locale=='ko' else 'Local Engineers. Global IT Support.',font=f(19),fill='#475569')
  im.save(folder/(article['slug']+'.webp'),quality=86,method=6)
(root/'src/content/blog-social-slugs.json').write_text(json.dumps([a['slug'] for a in articles],indent=2)+'\n',encoding='utf-8')
print('Generated 60 original bilingual 1200x630 WebP sharing images; no article approvals.')
