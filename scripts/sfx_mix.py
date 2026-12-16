"""Monta a trilha de SFX (sons reais do Mixkit em assets/sfx) a partir de scripts/sfx_eventos.json.
Uso: python3 scripts/sfx_mix.py   -> public/media/sfx_casamix.wav (-18 LUFS, entra no vídeo por cima da narração)
Para mudar volume/tempo de um som, edite o JSON e rode de novo; depois renderize."""
import json, os, subprocess, sys, tempfile
import numpy as np

ROOT = os.path.join(os.path.dirname(__file__), "..")
SR = 48000


def load(p):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", p, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


cfg = json.load(open(os.path.join(ROOT, "scripts", "sfx_eventos.json")))
dur = cfg["duration"]
out = np.zeros((int(dur * SR) + SR, 2), np.float32)
cache = {}
for ev in cfg["events"]:
    sid = str(ev["id"])
    if sid not in cache:
        a = load(os.path.join(ROOT, cfg["dir"], f"{sid}.wav"))
        cache[sid] = a / (np.abs(a).max() + 1e-9)
    a = cache[sid][int(ev.get("src_start", 0) * SR):]
    a = (a[: int(ev["max_len"] * SR)] if "max_len" in ev else a).copy()
    fo, fi = int(ev.get("fade_out", 0.04) * SR), int(ev.get("fade_in", 0) * SR)
    if fo and len(a) > fo:
        a[-fo:] *= np.linspace(1, 0, fo)[:, None]
    if fi and len(a) > fi:
        a[:fi] *= np.linspace(0, 1, fi)[:, None]
    env = np.abs(a).max(1)
    on, pk = np.argmax(env > env.max() * 0.1), np.argmax(env)
    ref = {"on": on, "pk": pk, "start": 0}[ev.get("align", "on")]
    pos = int(ev["t"] * SR) - ref
    if pos < 0:
        a = a[-pos:]
        pos = 0
    n = min(len(a), len(out) - pos)
    out[pos : pos + n] += a[:n] * 10 ** (ev.get("gain", 0) / 20)
out = out[: int(dur * SR)]
f = int(0.15 * SR)
out[-f:] *= np.linspace(1, 0, f)[:, None]

dst = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "public", "media", "sfx_casamix.wav")
with tempfile.NamedTemporaryFile(suffix=".f32") as tmp:
    out.astype(np.float32).tofile(tmp.name)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", tmp.name,
                    "-af", "alimiter=limit=0.89,loudnorm=I=-18:TP=-1.5:LRA=11", "-ar", str(SR), "-c:a", "pcm_s16le", dst], check=True)
print("ok", dst)
