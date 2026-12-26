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
subsetter.populate(unicodes=list(range(32,256)) + [0xD55C,0xAD6D,0xC5B4,0x2013,0x2014,0x2018,0x2019,0x201C,0x201D,0x2022,0x2026,0x2212,0x20AC,0x20A9,0x2122,0x2713,0x25CF,0x25C7])
subsetter.subset(font)
subset.save_font(font, str(root / 'public/fonts/pretendard/LocalLatinSubset.woff2'), options)
