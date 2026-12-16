"""Gera sprites de fumaça procedurais (PNG RGBA) em public/fx/.
Uso: python3 scripts/gen_smoke.py   (determinístico: seeds fixas)"""
import numpy as np
from PIL import Image, ImageFilter
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "fx")
N = 512

def fractal_noise(rng, size, octaves=6):
    acc = np.zeros((size, size), np.float32)
    amp, tot = 1.0, 0.0
    for o in range(octaves):
        cells = 3 * (2 ** o)
        grid = rng.random((cells + 1, cells + 1)).astype(np.float32)
        img = Image.fromarray((grid * 255).astype(np.uint8)).resize((size, size), Image.BICUBIC)
        acc += amp * (np.asarray(img, np.float32) / 255.0)
        tot += amp
        amp *= 0.55
    return acc / tot

def make(seed, stretch=1.0):
    rng = np.random.default_rng(seed)
    n = fractal_noise(rng, N)
    n2 = fractal_noise(rng, N, 4)
    y, x = np.mgrid[0:N, 0:N].astype(np.float32) / N - 0.5
    # contorno irregular: raio modulado por ruído
    ang = np.arctan2(y, x)
    wob = 1 + 0.18 * np.sin(ang * 3 + seed) + 0.1 * np.sin(ang * 5 + seed * 2)
    r = np.sqrt((x / stretch) ** 2 + y ** 2) / (0.42 * wob)
    fall = np.clip(1 - r, 0, 1) ** 1.6
    dens = np.clip((n * 0.75 + n2 * 0.45) - 0.28, 0, 1) * 1.6
    a = np.clip(fall * dens * 1.25, 0, 1)
    shade = 0.82 + 0.18 * n  # leve variação de luminosidade
    rgb = np.stack([shade * 255, shade * 250, shade * 245], -1)
    img = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), "RGBA")
    return img.filter(ImageFilter.GaussianBlur(2.2))

for i, (seed, st) in enumerate([(11, 1.0), (23, 1.15), (37, 0.9), (51, 1.3)]):
    make(seed, st).save(os.path.join(OUT, f"smoke_{i + 1}.png"), optimize=True)
print("ok")
