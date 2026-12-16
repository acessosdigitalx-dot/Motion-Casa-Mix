import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { products, scenes } from "../config/campaign";
import { Background } from "../components/Background";
import { Pill } from "../components/Pill";
import { RisingSmoke } from "../components/Smoke";
import { f } from "../lib/time";
import { colors } from "../theme";
import { ProductScene } from "./ProductScene";

/** Bloco contínuo dos 5 produtos: fundo e fumaça compartilhados, cenas trocando por cima. */
export const ProductsBlock: React.FC = () => {
  const start = f(scenes.products.from);
  return (
    <AbsoluteFill>
      <Background floorY={1180} />
      <RisingSmoke count={9} bottom={1300} rise={850} opacity={0.2} size={560} seed="prod" />
      {products.map((p, i) => (
        <Sequence key={p.id} from={f(p.from) - start} durationInFrames={f(p.to) - f(p.from)} name={p.id}>
          <ProductScene product={p} index={i} />
        </Sequence>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1738, display: "flex", justifyContent: "center" }}>
        <Pill text="MEGA INAUGURAÇÃO · DIA 18" size={38} bg={colors.navy} color={colors.yellow} border={colors.yellow} />
      </div>
    </AbsoluteFill>
  );
};
