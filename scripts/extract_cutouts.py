"""Recorta os elementos das artes oficiais (public/artes) em PNG transparente (public/recortes).
Requer: pip install rembg onnxruntime  (modelo birefnet-general em ~/.u2net)
Uso: python3 scripts/extract_cutouts.py [nome ...]"""
import os, sys
from PIL import Image, ImageFilter
from rembg import new_session, remove

ROOT = os.path.join(os.path.dirname(__file__), "..")
ART = os.path.join(ROOT, "public", "artes")
OUT = os.path.join(ROOT, "public", "recortes")
LOGO_SRC = sys.argv[-1] if sys.argv[-1].endswith(".png") else None

# (nome de saída, arquivo de origem, caixa x0, y0, x1, y1 na arte 1086x1448)
JOBS = [
    ("ventilador_produto", "ventilador.jpg", (360, 300, 710, 948)),
    ("ventilador_preco", "ventilador.jpg", (672, 530, 1076, 820)),
    ("ventilador_selo", "ventilador.jpg", (60, 515, 378, 835)),
    ("panela_produto", "panela.jpg", (248, 425, 838, 862)),
    ("panela_preco", "panela.jpg", (688, 556, 1066, 822)),
    ("panela_selo", "panela.jpg", (56, 612, 268, 822)),
    ("chaleira_produto", "chaleira.jpg", (322, 448, 822, 952)),
    ("chaleira_preco", "chaleira.jpg", (742, 606, 1040, 822)),
    ("tacas_produto", "tacas.jpg", (72, 640, 1014, 1150)),
    ("tacas_preco", "tacas.jpg", (622, 1062, 1008, 1258)),
    ("jarra_produto", "jarra.jpg", (130, 480, 600, 1240)),
    ("jarra_detalhe", "jarra.jpg", (436, 872, 676, 1110)),
    ("jarra_preco", "jarra.jpg", (676, 886, 1058, 1088)),
    ("unidades_100", "jarra.jpg", (616, 1082, 1066, 1222)),
    ("lockup_inauguracao", "panela.jpg", (140, 18, 946, 402)),
]

def run(session, img):
    cut = remove(img, session=session, post_process_mask=True)
    return cut

def main():
    os.makedirs(OUT, exist_ok=True)
    only = [a for a in sys.argv[1:] if not a.endswith(".png")]
    session = new_session("birefnet-general")
    for name, src, box in JOBS:
        if only and name not in only:
            continue
        img = Image.open(os.path.join(ART, src)).convert("RGB").crop(box)
        cut = run(session, img)
        cut = cut.crop(cut.getbbox() or (0, 0, *cut.size))
        cut.save(os.path.join(OUT, f"{name}.png"), optimize=True)
        print("ok", name, cut.size, flush=True)
    if LOGO_SRC and (not only or "logo" in only):
        img = Image.open(LOGO_SRC).convert("RGB").crop((190, 200, 890, 620))
        cut = run(session, img)
        cut = cut.crop(cut.getbbox())
        cut.save(os.path.join(OUT, "logo_casamix.png"), optimize=True)
        print("ok logo", cut.size)

if __name__ == "__main__":
    main()
