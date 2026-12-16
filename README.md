# Casa Mix · Motion de inauguração (Remotion)

Vídeo vertical 1080×1920, 60 fps, 36,6 s, sincronizado com a narração `public/media/ElevenLabs_Motion_Casa_Mix.mp3`.
Sem efeitos sonoros nem trilhas extras: o único áudio é a narração original.

## Rodar

```bash
npm install
npm run dev      # Remotion Studio (preview e timeline)
npm run render   # gera out/casa-mix-promo.mp4
```

## Onde editar

Tudo que muda numa campanha fica em **`src/config/campaign.ts`**:

| O quê | Campo |
|---|---|
| Nome, especificação e preço de cada produto | `products[].name`, `spec`, `price`, `cents` |
| Foto do produto | `products[].image`: coloque o PNG em `public/produtos/` e informe `"produtos/arquivo.png"` (sem foto, aparece a ilustração vetorial) |
| Momento em que o preço cai (sincronia com a voz) | `products[].priceAt` (segundos) |
| Textos das demais cenas e seus tempos | `scenes.*` |
| Logo oficial em PNG | `media.logoImage` (sem ele, usamos o letreiro recriado em vetor) |
| Cores e fontes | `src/theme.ts` |

## Linha do tempo (narração → cena)

| Tempo (s) | Fala | Cena |
|---|---|---|
| 0,0–2,2 | "Não compre nada antes do dia 18!" | Gancho: "18" cai como bloco |
| 2,2–5,1 | "Vem aí a mega inauguração da Casa Mix!" | Vídeo do helicóptero + títulos 3D |
| 5,1–19,4 | 5 produtos com preço | Produto no pedestal, preço cai na palavra do valor |
| 19,4–20,65 | "E muito mais!" | Todos os produtos juntos |
| 20,65–22,65 | "É nesta sexta-feira, às 9 da manhã" | Data + bloco "9H" |
| 22,65–25,5 | "Avenida Goiás, entre as ruas 3 e 4, no Centrão de Gurupi" | Vídeo de localização |
| 25,5–29,3 | "Um produto por CPF. Chegue cedo…" | Regras e urgência |
| 29,3–36,6 | Jingle "Se tá barato, tá na Casa Mix!" | Logo, preço único (3 blocos nas batidas) e serviço |

## Estrutura

```
src/
  config/campaign.ts      ← textos, preços, imagens e tempos
  theme.ts                ← cores e fontes
  CasaMixPromo.tsx        ← composição principal (áudio, cenas, tremor, transições)
  components/             ← Text3D, PriceBlock, HeavyDrop, Smoke, Background, Logo, Pill, Wipe…
  scenes/                 ← uma cena por bloco da narração
  products/ProductArt.tsx ← ilustrações provisórias dos produtos
public/
  media/                  ← áudio e vídeos oficiais
  fx/                     ← sprites de fumaça (gerados por scripts/gen_smoke.py)
  fonts/                  ← Anton, Archivo Black, Montserrat, Fredoka (locais)
```
