import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { flashCuts, media, products, scenes } from "./config/campaign";
import { FlashCut } from "./components/FX";
import { loadFonts } from "./lib/fonts";
import { shakeAt } from "./lib/motion";
import { f } from "./lib/time";
import { AddressScene } from "./scenes/AddressScene";
import { DateScene } from "./scenes/DateScene";
import { FinaleScene } from "./scenes/FinaleScene";
import { HookScene } from "./scenes/HookScene";
import { InaugurationScene } from "./scenes/InaugurationScene";
import { MuitoMaisScene } from "./scenes/MuitoMaisScene";
import { ProductsBlock } from "./scenes/ProductsBlock";
import { RulesScene } from "./scenes/RulesScene";
import { colors } from "./theme";

loadFonts();

/** Todos os impactos que geram tremor de câmera (frames absolutos). */
const impacts = [
  { frame: f(scenes.hook.bigNumberAt), strength: 20 },
  ...products.map((p) => ({ frame: f(p.priceAt), strength: 15 })),
  ...products.map((p) => ({ frame: f(p.from), strength: 11 })), // explosão de entrada
  { frame: f(scenes.date.hour.at), strength: 15 },
  { frame: f(scenes.rules.stamp.at), strength: 13 },
  ...scenes.finale.prices.map((p) => ({ frame: f(p.at), strength: 9 })),
];

const seq = (from: number, to: number) => ({ from: f(from), durationInFrames: f(to) - f(from) });

export const CasaMixPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const sh = shakeAt(frame, impacts);

  return (
    <AbsoluteFill style={{ background: colors.night }}>
      <Audio src={staticFile(media.narration)} />

      <AbsoluteFill style={{ transform: `translate(${sh.x}px, ${sh.y}px) rotate(${sh.r}deg) scale(1.03)` }}>
        <Sequence {...seq(scenes.hook.from, scenes.hook.to)} name="01 Gancho">
          <HookScene />
        </Sequence>
        <Sequence {...seq(scenes.inauguration.from, scenes.inauguration.to)} name="02 Inauguração">
          <InaugurationScene />
        </Sequence>
        <Sequence {...seq(scenes.products.from, scenes.products.to)} name="03 Produtos">
          <ProductsBlock />
        </Sequence>
        <Sequence {...seq(scenes.muitoMais.from, scenes.muitoMais.to)} name="04 E muito mais">
          <MuitoMaisScene />
        </Sequence>
        <Sequence {...seq(scenes.date.from, scenes.date.to)} name="05 Data">
          <DateScene />
        </Sequence>
        <Sequence {...seq(scenes.address.from, scenes.address.to)} name="06 Endereço">
          <AddressScene />
        </Sequence>
        <Sequence {...seq(scenes.rules.from, scenes.rules.to)} name="07 Regras">
          <RulesScene />
        </Sequence>
        <Sequence {...seq(scenes.finale.from, scenes.finale.to)} name="08 Final">
          <FinaleScene />
        </Sequence>
      </AbsoluteFill>

      {flashCuts.map((t) => (
        <FlashCut key={t} at={f(t)} />
      ))}
    </AbsoluteFill>
  );
};
