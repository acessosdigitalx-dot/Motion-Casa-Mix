import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import type { Product } from "../config/campaign";
import { HeavyDrop } from "../components/HeavyDrop";
import { Pill } from "../components/Pill";
import { PriceBlock } from "../components/PriceBlock";
import { ProductVisual } from "../components/ProductVisual";
import { Text3D } from "../components/Text3D";
import { pop, ramp } from "../lib/motion";
import { f } from "../lib/time";
import { colors } from "../theme";

/**
 * Uma cena de produto. Frames relativos ao início da cena.
 * Layout: nome (topo) · especificação · produto no pedestal · preço caindo.
 */
export const ProductScene: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const frame = useCurrentFrame();
  const L = f(product.to) - f(product.from);
  const land = f(product.priceAt) - f(product.from);

  const enter = pop(frame, 0, 15, 190);
  const exit = ramp(frame, L - 9, L, 0, 1, Easing.in(Easing.cubic));
  const dx = (1 - enter) * 280 - exit * 340;
  const alpha = ramp(frame, 0, 6) * (1 - exit);

  const prodIn = pop(frame, 3, 13, 140);
  const float = Math.sin(frame / 32 + index) * 8;
  const sway = Math.sin(frame / 47 + index) * 1.4;
  const specIn = pop(frame, 12, 14, 200);

  // brilho extra no instante do impacto do preço
  const flash = interpolate(frame - land, [0, 3, 30], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      {/* halo atrás do produto */}
      <div
        style={{
          position: "absolute",
          left: 540 - 430,
          top: 860 - 430,
          width: 860,
          height: 860,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(255,214,80,0.42), rgba(255,198,26,0.12) 55%, rgba(255,198,26,0) 100%)",
          opacity: prodIn * (0.75 + 0.5 * flash) * (1 - exit),
          transform: `scale(${0.8 + 0.2 * prodIn + 0.08 * flash})`,
        }}
      />

      {/* pedestal */}
      <div style={{ position: "absolute", left: 540 - 330, top: 1112, width: 660, height: 150, opacity: alpha, transform: `translateX(${dx * 0.4}px)` }}>
        <div style={{ position: "absolute", left: 0, top: 40, width: 660, height: 80, borderRadius: "0 0 50% 50% / 0 0 100% 100%", background: `linear-gradient(180deg, ${colors.navy}, ${colors.ink})` }} />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 660,
            height: 92,
            borderRadius: "50%",
            background: `radial-gradient(60% 60% at 50% 40%, #2d55ff 0%, ${colors.blue} 60%, ${colors.navy} 100%)`,
            boxShadow: `0 0 0 5px ${colors.yellow}, 0 0 40px rgba(255,198,26,0.55)`,
          }}
        />
      </div>

      {/* produto */}
      <div
        style={{
          position: "absolute",
          left: 540 - 360,
          top: 470,
          width: 720,
          height: 720,
          opacity: ramp(frame, 3, 10) * (1 - exit),
          transform: `translate(${dx}px, ${(1 - prodIn) * 220 + float}px) scale(${0.78 + 0.22 * prodIn}) rotate(${sway}deg)`,
          transformOrigin: "50% 100%",
        }}
      >
        <ProductVisual product={product} size={720} />
      </div>

      {/* preço */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1250, opacity: 1 - exit, transform: `translateX(${-exit * 340}px)` }}>
        <HeavyDrop land={land} seed={`p-${product.id}`} shadowWidth={640} smokeWidth={820}>
          <PriceBlock price={product.price} cents={product.cents} scale={0.94} />
        </HeavyDrop>
      </div>
      {/* nome */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 140,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: alpha,
          transform: `translateX(${dx}px)`,
        }}
      >
        <Text3D text={product.name} size={product.name.includes("\n") ? 140 : 168} depth={20} lineHeight={1.12} />
        {product.spec && (
          <div style={{ marginTop: 26, transform: `scale(${specIn})` }}>
            <Pill text={product.spec} size={50} />
          </div>
        )}
      </div>

    </AbsoluteFill>
  );
};
