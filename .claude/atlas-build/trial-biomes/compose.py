"""compose.py — the biome trial's side-by-side sheets: python3 -I compose.py <shots dir> <out dir>
Each sheet: rows light / dark, columns today's Atlas (where shot) and the three palettes, every shot at half size."""
import sys, os
from PIL import Image, ImageDraw, ImageFont
SH, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
try: font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22)
except Exception: font = ImageFont.load_default()
SHEETS = [("med-117", "Mediterranean, 117 CE, 3 km/px", ["current", "sage", "atlas", "paper"]),
          ("med-today", "Mediterranean, today, 3 km/px", ["current", "sage", "atlas", "paper"]),
          ("select-117", "Roman Empire selected, 117 CE, 3 km/px", ["current", "sage", "atlas", "paper"]),
          ("nile-levant", "Nile valley and Levant, today, 1 km/px", ["sage", "atlas", "paper"]),
          ("alps", "Alps, today, 0.5 km/px", ["sage", "atlas", "paper"])]
LABEL = {"current": "today's Atlas (height tint)", "sage": "A  sage", "atlas": "B  atlas", "paper": "C  paper"}
for stem, title, cols in SHEETS:
    ims = [[Image.open(os.path.join(SH, f"{stem}-{c}-{t}.png")).convert("RGB") for c in cols] for t in ("light", "dark")]
    w, h = ims[0][0].width // 2, ims[0][0].height // 2
    top, lab, gap = 44, 34, 8
    sheet = Image.new("RGB", (len(cols) * (w + gap) + gap, top + 2 * (lab + h + gap)), (250, 250, 250))
    d = ImageDraw.Draw(sheet); d.text((gap, 10), title + "  (rows: light, dark theme)", fill=(20, 20, 20), font=font)
    for r, row in enumerate(ims):
        for c, im in enumerate(row):
            x, y = gap + c * (w + gap), top + r * (lab + h + gap)
            d.text((x, y + 4), LABEL[cols[c]] + ("" if r == 0 else "  — dark"), fill=(20, 20, 20), font=font)
            sheet.paste(im.resize((w, h), Image.LANCZOS), (x, y + lab))
    sheet.save(os.path.join(OUT, f"compare-{stem}.png"), optimize=True)
    print(stem, sheet.size)
