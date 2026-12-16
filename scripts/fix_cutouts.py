"""Ajustes finos nos recortes gerados por extract_cutouts.py.
- chaleira_produto: remove o pedaço do card de preço e reconstrói a alça (inpainting)
- jarra_produto: remove o círculo de detalhe e a seta amarela
- tacas_preco: recorta o card com máscara geométrica (o fundo azul confunde o recorte automático)
- tacas_produto: devolve o pé da taça da direita (coberto pelo card na arte) e tira o resto da etiqueta
- ventilador_preco: recorta o card pela cor do fundo claro (o recorte automático perdeu a ponta direita)
Rode na escala original (antes de upscale_cutouts.py)."""
import os
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), "..")
R = os.path.join(ROOT, "public", "recortes")
A = os.path.join(ROOT, "public", "artes")


def load(name):
    return np.array(Image.open(os.path.join(R, f"{name}.png")).convert("RGBA"))


def save(name, arr):
    im = Image.fromarray(arr, "RGBA")
    im = im.crop(im.getbbox())
    im.save(os.path.join(R, f"{name}.png"), optimize=True)


def inpaint(arr, hole):  # noqa: unused helper kept for future fixes
    """Reconstrói RGB e alfa dentro de `hole` (bool HxW)."""
    m = (hole * 255).astype(np.uint8)
    rgb = cv2.inpaint(arr[..., :3].copy(), m, 9, cv2.INPAINT_TELEA)
    a = cv2.inpaint(arr[..., 3].copy(), m, 9, cv2.INPAINT_TELEA)
    out = arr.copy()
    out[..., :3][hole] = rgb[hole]
    out[..., 3][hole] = a[hole]
    return out


def locate(cut, art_box, art_name):
    """Posição (x, y) do recorte dentro da arte original (template matching)."""
    art = np.array(Image.open(os.path.join(A, art_name)).convert("RGB"))
    x0, y0, x1, y1 = art_box
    region = cv2.cvtColor(art[y0:y1, x0:x1], cv2.COLOR_RGB2GRAY)
    h, w = cut.shape[:2]
    tpl = cv2.cvtColor(cut[h // 4 : h // 4 + 80, w // 4 : w // 4 + 120, :3].copy(), cv2.COLOR_RGB2GRAY)
    res = cv2.matchTemplate(region, tpl, cv2.TM_CCOEFF_NORMED)
    _, _, _, (mx, my) = cv2.minMaxLoc(res)
    return x0 + mx - w // 4, y0 + my - h // 4


def chaleira():
    arr = load("chaleira_produto")
    h, w = arr.shape[:2]
    ox, oy = locate(arr, (322, 448, 822, 952), "chaleira.jpg")
    yy, xx = np.mgrid[0:h, 0:w]
    ax, ay = xx + ox, yy + oy  # coordenadas na arte
    hsv = cv2.cvtColor(arr[..., :3], cv2.COLOR_RGB2HSV)
    sat = hsv[..., 1]
    card = (ax >= 762) & (ay > 660) & (ay < 840) & (sat > 80)
    card = cv2.dilate(card.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool) & (ax >= 758)
    arr[..., 3][card] = 0
    # resíduo do brilho amarelo do card no vão da alça
    glow = (ax >= 728) & (ay > 650) & (ay < 850) & (hsv[..., 0] > 8) & (hsv[..., 0] < 40) & (sat > 60)
    arr[..., 3][glow] = 0
    # redesenha o trecho da alça que o card escondia
    S = 4
    m = Image.new("L", (w * S, h * S), 0)
    d = ImageDraw.Draw(m)
    outer = [(793, 615), (797, 650), (798, 690), (795, 740), (782, 790), (757, 832), (735, 852)]
    inner = [(706, 842), (726, 800), (742, 752), (748, 700), (746, 640), (742, 615)]
    d.polygon([((x - ox) * S, (y - oy) * S) for x, y in outer + inner], fill=255)
    m = np.array(m.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.7))).astype(np.float32) / 255
    # emenda suave com a alça original (topo e lado esquerdo)
    ramp = np.clip((ay - 648) / 22, 0, 1) * np.clip((ax - 738) / 18, 0, 1)
    ramp = np.where(ay > 846, np.clip((852 - ay) / 6, 0, 1) * ramp, ramp)
    # cor: preto da alça com reflexo fino perto da borda externa
    base = np.array([13, 14, 18], np.float32)
    edge = np.zeros((h, w), np.float32)
    for (x1, y1), (x2, y2) in zip(outer[:-1], outer[1:]):
        for t in np.linspace(0, 1, 40):
            cx, cy = x1 + (x2 - x1) * t - ox - 7, y1 + (y2 - y1) * t - oy
            edge = np.maximum(edge, np.exp(-((xx - cx) ** 2 + (yy - cy) ** 2) / (2 * 2.5 ** 2)))
    col = base[None, None, :] + edge[..., None] * np.array([38, 40, 46], np.float32)
    a0 = arr[..., 3].astype(np.float32) / 255
    w_col = np.where(a0 < 0.5, m, m * ramp)[..., None]
    arr[..., :3] = (arr[..., :3] * (1 - w_col) + col * w_col).clip(0, 255).astype(np.uint8)
    arr[..., 3] = (np.maximum(a0, m * np.clip((ay - 640) / 4, 0, 1)) * 255).astype(np.uint8)
    save("chaleira_produto", arr)


def jarra():
    arr = load("jarra_produto")
    h, w = arr.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    # círculo de detalhe (canto inferior direito)
    arr[..., 3][(xx > 335) & (yy > 432)] = 0
    # seta amarela sobre o vidro: só recompõe a cor, mantendo o alfa
    hsv = cv2.cvtColor(arr[..., :3], cv2.COLOR_RGB2HSV)
    arrow = (xx > 250) & (xx < 330) & (yy > 380) & (yy < 440) & (hsv[..., 0] > 10) & (hsv[..., 0] < 40) & (hsv[..., 1] > 70)
    arrow = cv2.dilate(arrow.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool)
    m = (arrow * 255).astype(np.uint8)
    arr[..., :3] = cv2.inpaint(arr[..., :3].copy(), m, 7, cv2.INPAINT_TELEA)
    save("jarra_produto", arr)


def tacas_preco():
    x0, y0, x1, y1 = 618, 1056, 1012, 1274
    art = Image.open(os.path.join(A, "tacas.jpg")).convert("RGB").crop((x0, y0, x1, y1))
    S = 4  # supersampling para borda lisa
    m = Image.new("L", ((x1 - x0) * S, (y1 - y0) * S), 0)
    d = ImageDraw.Draw(m)
    def rr(a, b, c, e, r):
        d.rounded_rectangle([(a - x0) * S, (b - y0) * S, (c - x0) * S, (e - y0) * S], radius=r * S, fill=255)
    rr(632, 1110, 997, 1260, 75)  # cápsula azul com borda luminosa
    rr(711, 1068, 957, 1128, 19)   # etiqueta "Por apenas"
    m = m.resize((x1 - x0, y1 - y0), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.8))
    out = art.copy()
    out.putalpha(m)
    out = out.crop(out.getbbox())
    out.save(os.path.join(R, "tacas_preco.png"), optimize=True)


def tacas_produto():
    arr = load("tacas_produto")
    h, w = arr.shape[:2]
    pad = 60
    arr = np.pad(arr, ((0, 0), (0, pad), (0, 0)))
    w += pad
    yy, xx = np.mgrid[0:h, 0:w]
    a = arr[..., 3]
    # resto amarelo da etiqueta "Por apenas"
    hsv = cv2.cvtColor(arr[..., :3], cv2.COLOR_RGB2HSV)
    blob = (xx > 700) & (yy > 360) & (hsv[..., 0] > 10) & (hsv[..., 0] < 40) & (hsv[..., 1] > 80)
    blob = cv2.dilate(blob.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(bool) & (xx > 700) & (yy > 360)
    a[blob] = 0

    def stem_center(x0, x1, y):
        cols = np.where(a[y - 6 : y + 6, x0:x1].max(0) > 128)[0]
        return x0 + (cols.min() + cols.max()) / 2

    # fim da haste da taça da direita
    rows = [y for y in range(300, h) if a[y, 740:840].max() > 128]
    y_end = max(rows)
    yb = y_end - 14
    mc = stem_center(400, 520, yb)
    rc = stem_center(740, 840, yb)
    dx = int(round(rc - mc))
    half = 135
    src = arr[yb:h, int(mc) - half : int(mc) + half].copy()
    dst = arr[yb:h, int(mc) - half + dx : int(mc) + half + dx]
    sa = src[..., 3:4].astype(np.float32) / 255
    da = dst[..., 3:4].astype(np.float32) / 255
    # emenda suave nas primeiras linhas
    fade = np.clip((np.arange(src.shape[0]) - 2) / 12, 0, 1)[:, None, None]
    sa = sa * fade
    out_a = sa + da * (1 - sa)
    out_rgb = (src[..., :3] * sa + dst[..., :3] * da * (1 - sa)) / np.maximum(out_a, 1e-6)
    dst[..., :3] = out_rgb.clip(0, 255).astype(np.uint8)
    dst[..., 3:4] = (out_a * 255).astype(np.uint8)
    save("tacas_produto", arr)


def ventilador_preco():
    x0, y0, x1, y1 = 672, 528, 1084, 816
    art = np.array(Image.open(os.path.join(A, "ventilador.jpg")).convert("RGB").crop((x0, y0, x1, y1)))
    hsv = cv2.cvtColor(art, cv2.COLOR_RGB2HSV)
    v = hsv[..., 2].astype(np.int32)
    sat = hsv[..., 1].astype(np.int32)
    bg_like = ((v > 200) & (sat < 40)).astype(np.uint8)
    # fundo = região clara ligada às bordas do recorte
    n, lab = cv2.connectedComponents(bg_like, connectivity=4)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(border))
    card = (~bg).astype(np.uint8)
    # fica só o maior bloco (o card); descarta pedaços do ventilador e da fita
    n, lab, stats, _ = cv2.connectedComponentsWithStats(card, connectivity=8)
    big = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    card = (lab == big).astype(np.uint8)
    card = cv2.morphologyEx(card, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    alpha = cv2.GaussianBlur(card.astype(np.float32) * 255, (0, 0), 0.9)
    out = np.dstack([art, alpha.clip(0, 255).astype(np.uint8)])
    save("ventilador_preco", out)


if __name__ == "__main__":
    import sys
    todo = sys.argv[1:] or ["chaleira", "jarra", "tacas_preco", "tacas_produto", "ventilador_preco"]
    for name in todo:
        globals()[name]()
    print("ok")
