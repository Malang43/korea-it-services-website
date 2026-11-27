"""Generate the English Latin/navigation subset of the existing OFL font.
Korean pages retain the complete original font. No design metrics are changed.
Requires fonttools[woff]; build output is checked in, no runtime dependency.
"""
from pathlib import Path
from fontTools import subset
root = Path(__file__).resolve().parent.parent
options = subset.Options()
options.flavor = 'woff2'
options.layout_features = ['*']
font = subset.load_font(str(root / 'public/fonts/pretendard/PretendardVariable.woff2'), options)
# The original OFL reserves "Pretendard"; rename all derivative name records.
for record in font['name'].names:
 text = record.toUnicode()
 if (record.nameID in (1,2,3,4,6,16,17,18,20,21,22,25) or record.nameID >= 256) and 'Pretendard' in text:
  replacement = text.replace('Pretendard', 'LocalLatinSubset')
  record.string = replacement.encode(record.getEncoding())
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=list(range(0x250)) + list(range(0x2000,0x2070)) + list(range(0x20a0,0x20d0)) + list(range(0x2190,0x2200)) + list(map(ord,'한국어')))
subsetter.subset(font)
subset.save_font(font, str(root / 'public/fonts/pretendard/LocalLatinSubset.woff2'), options)
