#!/usr/bin/env bash
# Junta a trilha de SFX (public/media/sfx_casamix.wav) ao vídeo renderizado, por cima da narração,
# com limitador para não estourar. A imagem é copiada (não re-renderiza).
# Uso: bash scripts/mux_sfx.sh [entrada.mp4] [saida.mp4]
set -euo pipefail
IN=${1:-out/render_base.mp4}
OUT=${2:-out/casa-mix-promo.mp4}
SFX=public/media/sfx_casamix.wav
ffmpeg -y -loglevel error -i "$IN" -i "$SFX" -filter_complex \
  "[0:a]volume=0.9[n];[1:a]volume=1.0[s];[n][s]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.94:attack=3:release=60[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k "$OUT"
echo "ok $OUT"
