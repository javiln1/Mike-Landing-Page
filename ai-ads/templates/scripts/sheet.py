# Contact sheet: one labelled thumbnail per frame file, 8 per row.
#   python3 scripts/sheet.py <font.ttf> <out.png> <label=frame.png> ...
import sys
from PIL import Image, ImageDraw, ImageFont

font_path, out, *items = sys.argv[1:]
font = ImageFont.truetype(font_path, 20)
font.set_variation_by_axes([800])
tw, th, pad, lab, cols = 270, 480, 8, 30, 8
rows = (len(items) + cols - 1) // cols
sheet = Image.new("RGB", (cols * (tw + pad) + pad, rows * (th + lab + pad) + pad), (17, 17, 17))
d = ImageDraw.Draw(sheet)
for i, item in enumerate(items):
    label, path = item.split("=", 1)
    x, y = pad + (i % cols) * (tw + pad), pad + (i // cols) * (th + lab + pad)
    sheet.paste(Image.open(path).convert("RGB").resize((tw, th)), (x, y + lab))
    d.text((x + 2, y + 4), label, fill=(238, 238, 238), font=font)
sheet.save(out)
