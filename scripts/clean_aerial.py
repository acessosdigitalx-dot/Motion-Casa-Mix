"""Gera public/fundo/aereo_gurupi.jpg: quadro aéreo do vídeo de localização sem o texto "EM BREVE".
Uso: ffmpeg -ss 0.4 -i "public/media/CASAMIX localizacao motion v1.mp4" -frames:v 1 /tmp/aereo.png
     python3 scripts/clean_aerial.py /tmp/aereo.png"""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import uniform_filter1d

src = sys.argv[1]
out_path = os.path.join(os.path.dirname(__file__), "..", "public", "fundo", "aereo_gurupi.jpg")
im = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
H, W, _ = im.shape
y0, y1 = 120, 590  # faixa do céu com o texto
top = uniform_filter1d(im[100:118].mean(0), 121, axis=0)
bot = uniform_filter1d(im[592:612].mean(0), 121, axis=0)
sky = im.copy()
for y in range(y0, y1):
    t = (y - y0) / (y1 - y0)
    t = t * t * (3 - 2 * t)
    sky[y] = top * (1 - t) + bot * t
mask = np.zeros((H, W), np.float32)
mask[y0:y1] = 1
m = np.asarray(Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14))).astype(np.float32)[..., None] / 255
res = im * (1 - m) + sky * m
os.makedirs(os.path.dirname(out_path), exist_ok=True)
Image.fromarray(res.clip(0, 255).astype(np.uint8)).save(out_path, quality=92)
print("ok", out_path)
