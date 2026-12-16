import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { media, products, scenes } from "../config/campaign";
import { InfoBar } from "../components/InfoBar";
import { pop } from "../lib/motion";
import { f } from "../lib/time";
import { ProductScene } from "./ProductScene";

/** Bloco dos 5 produtos: selo da inauguração e barra de serviço fixos, produtos trocando com explosão. */
export const ProductsBlock: React.FC = () => {
  const frame = useCurrentFrame();
  const start = f(scenes.products.from);
  const lockIn = pop(frame, 2, 11, 160);
  // pequeno "soco" do selo a cada troca de produto
  const bumps = products.map((p) => f(p.from) - start);
  const last = Math.max(...bumps.filter((b) => b <= frame));
  const bump = frame - last < 14 ? 1 + 0.07 * Math.sin(((frame - last) / 14) * Math.PI) : 1;
  const barIn = pop(frame, 8, 14, 150);

  return (
    <AbsoluteFill>
      {products.map((p, i) => (
        <Sequence key={p.id} from={f(p.from) - start} durationInFrames={f(p.to) - f(p.from)} name={p.id}>
          <ProductScene product={p} index={i} />
        </Sequence>
      ))}

      <div style={{ position: "absolute", left: 0, right: 0, top: 34, display: "flex", justifyContent: "center" }}>
        <Img
          src={staticFile(media.lockup)}
          style={{
            width: 640,
            transform: `translateY(${(1 - lockIn) * -320}px) scale(${(0.5 + 0.5 * lockIn) * bump})`,
            filter: "drop-shadow(0 16px 20px rgba(3,10,46,0.35))",
          }}
        />
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 1772, display: "flex", justifyContent: "center", transform: `translateY(${(1 - barIn) * 220}px)` }}>
        <InfoBar style={{ transform: "scale(0.94)" }} />
      </div>
    </AbsoluteFill>
  );
};
