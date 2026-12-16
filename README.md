# Casa Mix · Motion de inauguração (Remotion)

Vídeo vertical 1080×1920, 60 fps, 32,95 s, sincronizado com a narração `public/media/narracao_sem_tacas.wav`
(a original `ElevenLabs_Motion_Casa_Mix.mp3` sem o trecho do kit de taças, 13,19–16,80 s; o corte tem 10 batidas exatas da trilha, 3,636 s,
para a música de fundo continuar no compasso).
Áudio: narração original + trilha de SFX reais (impacto + moedas nos preços, explosão em cada entrada de produto).

## Rodar

```bash
npm install
npm run dev      # Remotion Studio (preview e timeline)
npm run render   # renderiza out/render_base.mp4 (só narração) e junta os SFX em out/casa-mix-promo.mp4
npm run sfx      # só remonta a trilha de SFX e junta de novo (sem re-renderizar a imagem)
```

## SFX

- Sons reais do **Mixkit** (licença Mixkit Free Sound Effects: uso comercial, sem atribuição), em `assets/sfx/`:
  1490 *Fast whoosh transition*, 2186 *Blast hit with echo*, 772 *Quick zoom impact*, 2182 *Wood hard hit*, 1993 *Clinking coins*.
- Tempos e volumes: `scripts/sfx_eventos.json` (um evento por som; `t` em segundos, `gain` em dB).
  Se mudar `priceAt` ou o início de um produto em `campaign.ts`, ajuste o mesmo tempo aqui.
- `scripts/sfx_mix.py` gera `public/media/sfx_casamix.wav` (-18 LUFS); `scripts/mux_sfx.sh` mistura com a narração
  (com limitador) e copia a imagem sem re-renderizar.

## Onde editar

Tudo que muda numa campanha fica em **`src/config/campaign.ts`**:

| O quê | Campo |
|---|---|
| Nome, linha de apoio e tema de cada produto | `products[].name`, `spec`, `theme` (`"light"` = estúdio claro, `"blue"` = estúdio azul) |
| Recorte do produto, card de preço e selo | `products[].image`, `priceCard`, `badge` (PNGs em `public/recortes/`) |
| Tamanho do card de preço na tela | `products[].priceCardWidth` |
| Momento em que o preço cai (sincronia com a voz) | `products[].priceAt` (segundos) |
| Textos das demais cenas e seus tempos | `scenes.*` |
| Logo, selo da inauguração, fundo aéreo | `media.*` |
| Instagram e endereço da barra de serviço | `brand.*` |
| Cores e fontes | `src/theme.ts` |

## Recortes das artes

A jarra vem de uma foto de produto (`public/fotos/jarra_foto.png`), recortada por `scripts/cutout_jarra_foto.py`
(tira a mão e o garfo acima da boca da jarra, a tampa e o bege da cozinha visto pelo vidro).

As artes oficiais ficam em `public/artes/`. Os elementos animados (produto, card de preço, selos, lockup "MEGA INAUGURAÇÃO" e logo) são recortados delas:

```bash
pip install rembg onnxruntime opencv-python-headless   # modelo birefnet-general em ~/.u2net
ffmpeg -sseof -0.05 -i "public/media/CASAMIX localizacao motion v1.mp4" -frames:v 1 /tmp/ultimo_quadro.png
python3 scripts/extract_cutouts.py /tmp/ultimo_quadro.png   # recorta tudo (o logo sai do último quadro)
python3 scripts/fix_cutouts.py        # ajustes finos (alça da chaleira, jarra, card das taças)
python3 scripts/upscale_cutouts.py    # amplia 2x para os cards ficarem nítidos
```

Para uma arte nova, ajuste as caixas de corte em `scripts/extract_cutouts.py`.

## Linha do tempo (narração → cena)

| Tempo (s) | Fala | Cena |
|---|---|---|
| 0,0–2,2 | "Não compre nada antes do dia 18!" | Gancho: "18" cai com explosão e flash |
| 2,2–5,1 | "Vem aí a mega inauguração da Casa Mix!" | Vídeo do helicóptero + selo "MEGA INAUGURAÇÃO" explodindo + logo |
| 5,1–15,76 | Panela, jarra, chaleira e ventilador | Cada produto entra com explosão; o card de preço da arte cai na palavra do valor |
| 15,76–17,01 | "E muito mais!" | Gôndola com os produtos + ventilador ao lado |
| 17,01–19,01 | "É nesta sexta-feira, às 9 da manhã" | Data 18/12 + bloco "9H" |
| 19,01–21,86 | "Avenida Goiás, entre as ruas 3 e 4, no Centrão de Gurupi" | Vídeo oficial de localização |
| 21,86–25,66 | "Um produto por CPF. Chegue cedo…" | Regras e urgência |
| 25,66–32,95 | Jingle "Se tá barato, tá na Casa Mix!" | Vista aérea de Gurupi + logo original + preços + serviço |

## Estrutura

```
src/
  config/campaign.ts      ← textos, produtos, recortes e tempos
  theme.ts                ← cores e fontes (padrão das artes)
  CasaMixPromo.tsx        ← composição principal (áudio, cenas, tremor, flashes)
  components/             ← FX (explosão, flash, brilho, reflexos), Studio, InfoBar, Text3D, Pill, HeavyDrop, Smoke…
  scenes/                 ← uma cena por bloco da narração
public/
  artes/                  ← artes oficiais dos produtos
  recortes/               ← elementos recortados das artes + logo
  fundo/                  ← vista aérea de Gurupi (do vídeo de localização, sem o texto)
  media/                  ← áudio e vídeos oficiais
  fx/                     ← sprites de fumaça (scripts/gen_smoke.py)
  fonts/                  ← Montserrat (local)
```
