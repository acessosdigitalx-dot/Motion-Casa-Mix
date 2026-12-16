"""Amplia os recortes 2x (Lanczos + nitidez leve) para os cards de preço ficarem nítidos em tamanho grande.
Rode depois de extract_cutouts.py e fix_cutouts.py. Arquivos já ampliados ficam listados em .ampliados.txt."""
import glob, os
from PIL import Image, ImageFilter

R = os.path.join(os.path.dirname(__file__), "..", "public", "recortes")
LOG = os.path.join(R, ".ampliados.txt")
done = set(open(LOG).read().split()) if os.path.exists(LOG) else set()
for f in sorted(glob.glob(os.path.join(R, "*.png"))):
    name = os.path.basename(f)
    if name in done:
        continue
    im = Image.open(f).convert("RGBA")
    big = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    rgb = big.convert("RGB").filter(ImageFilter.UnsharpMask(radius=2.2, percent=70, threshold=2))
    out = rgb.convert("RGBA")
    out.putalpha(big.getchannel("A"))
    out.save(f, optimize=True)
    done.add(name)
    print(name, out.size)
open(LOG, "w").write("\n".join(sorted(done)) + "\n")
