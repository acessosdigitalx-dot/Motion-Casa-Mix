"""Recorte da jarra a partir da foto de produto public/fotos/jarra_foto.png (cozinha, mão segurando um garfo).
1. silhueta pelo BiRefNet
2. corta tudo acima da boca da jarra (mão e garfo), seguindo a curva da borda
3. reconstrói (inpainting) o pedacinho da borda coberto pelos dedos/cabo
4. fica só o maior bloco (sai a tampa que está na bancada)
5. neutraliza o bege da cozinha visto através do vidro
Saída: public/recortes/jarra_produto.png"""
import os
import numpy as np
import cv2
from PIL import Image
from rembg import new_session, remove

ROOT = os.path.join(os.path.dirname(__file__), "..")
SRC = os.path.join(ROOT, "public", "fotos", "jarra_foto.png")
DST = os.path.join(ROOT, "public", "recortes", "jarra_produto.png")

# faixa de colunas onde a mão/cabo cruzam a borda, e a linha da frente da borda
HAND_X = (512, 668)
FRONT_LIP_Y = 352

img = Image.open(SRC).convert("RGB")
rgb = np.array(img)
H, W = rgb.shape[:2]
m = np.array(remove(img, session=new_session("birefnet-general"), post_process_mask=False))[..., 3].astype(np.float32) / 255

# 1) borda de trás da boca da jarra (medida na foto): parábola com vértice em (540, 306)
RIM = (540.0, 306.0, 0.000714)
top = RIM[1] + RIM[2] * (np.arange(W) - RIM[0]) ** 2

yy, xx = np.mgrid[0:H, 0:W]
above = yy < top[xx] - 1
# o bico fica fora da parábola: preserva a silhueta original à esquerda
spout = xx < 400
cut = above & ~spout
m[cut] = 0

# 2) só o maior bloco (jarra)
n, lab, st, _ = cv2.connectedComponentsWithStats((m > 0.5).astype(np.uint8))
big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
keep = cv2.dilate((lab == big).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
m = m * keep

# 3) dedos e cabo do garfo dentro da faixa da borda -> reconstrução
hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
lum = rgb.mean(2)
skin = (hsv[..., 0] < 25) & (hsv[..., 1] > 45) & (hsv[..., 2] > 90)
dark = lum < 95
band = (xx >= HAND_X[0]) & (xx <= HAND_X[1]) & (yy >= top[xx] - 4) & (yy <= FRONT_LIP_Y)
defect = band & (skin | ((rgb[..., 0].astype(int) - rgb[..., 2]) > 40))  # o cabo escuro fica: vira um talher dentro da jarra
defect = cv2.dilate(defect.astype(np.uint8), np.ones((5, 5), np.uint8))
fixed = cv2.inpaint(rgb, defect * 255, 6, cv2.INPAINT_TELEA)
# restos de pele colados na borda de cima: somem (alfa 0) em vez de reconstruir
warm = (rgb[..., 0].astype(int) - rgb[..., 2]) > 25
edge = (xx >= HAND_X[0]) & (xx <= HAND_X[1]) & (yy < top[xx] + 12) & warm
edge = cv2.dilate(edge.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
m[edge] = 0
m = cv2.GaussianBlur(m, (0, 0), 0.6)

# 4) neutraliza o bege da cozinha através do vidro (mantém rótulo vermelho e pele fora)
f = fixed.astype(np.float32)
gray = f.mean(2, keepdims=True)
sat = f.max(2) - f.min(2)
k = np.clip((60 - sat) / 40, 0, 1)[..., None] * 0.75  # só tons pouco saturados
f = f * (1 - k) + gray * k
# leve frescor azulado no vidro claro
bright = np.clip((gray - 170) / 70, 0, 1) * k
f = f + bright * np.array([-4, 0, 6], np.float32)

out = np.dstack([f.clip(0, 255), m * 255]).astype(np.uint8)
im = Image.fromarray(out, "RGBA")
im = im.crop(im.getbbox())
im.save(DST, optimize=True)
print("ok", DST, im.size)
