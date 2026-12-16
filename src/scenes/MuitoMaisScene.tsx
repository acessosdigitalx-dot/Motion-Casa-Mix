import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { products, scenes, type Product } from "../config/campaign";
import { Background } from "../components/Background";
import { Explosion, ScreenFlash, SideRays } from "../components/FX";
import { RisingSmoke } from "../components/Smoke";
import { Text3D } from "../components/Text3D";
import { pop, slam } from "../lib/motion";
import { f } from "../lib/time";
import { colors, gradients } from "../theme";

/** Gôndola: duas prateleiras azuis com faixa de LED amarela (como os contêineres das artes). */
const SHELF = { left: 46, width: 690, top: 850, tiers: [1215, 1635] };

const Board: React.FC<{ y: number }> = ({ y }) => (
  <div style={{ position: "absolute", left: -14, width: SHELF.width + 28, top: y - 18 }}>
    {/* face superior (perspectiva) */}
    <div
      style={{
        height: 18,
        background: "linear-gradient(180deg, #5C82FF 0%, #2A55F0 100%)",
        clipPath: "polygon(2% 0, 98% 0, 100% 100%, 0 100%)",
      }}
    />
    {/* frente */}
    <div
      style={{
        position: "relative",
        height: 40,
        borderRadius: "0 0 8px 8px",
        background: `linear-gradient(180deg, ${colors.royal} 0%, ${colors.blue} 55%, ${colors.navy} 100%)`,
        boxShadow: "0 18px 26px rgba(0,0,0,0.45)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 26,
          right: 26,
          bottom: 9,
          height: 6,
          borderRadius: 3,
          background: "#FFF3A0",
          boxShadow: `0 0 10px ${colors.yellow}, 0 0 24px rgba(255,210,31,0.8)`,
        }}
      />
    </div>
  </div>
);

const Gondola: React.FC = () => (
  <div style={{ position: "absolute", left: SHELF.left, top: SHELF.top, width: SHELF.width, height: SHELF.tiers[1] + 40 - SHELF.top }}>
    {/* fundo da gôndola */}
    <div
      style={{
        position: "absolute",
        left: 10,
        right: 10,
        top: 0,
        bottom: 40,
        borderRadius: "18px 18px 0 0",
        background: "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 100%)",
        border: "2px solid rgba(255,255,255,0.14)",
        boxShadow: "inset 0 0 60px rgba(3,10,46,0.35)",
      }}
    />
    {/* colunas */}
    {[0, SHELF.width - 24].map((x) => (
      <div
        key={x}
        style={{
          position: "absolute",
          left: x,
          top: -10,
          width: 24,
          bottom: 0,
          borderRadius: 8,
          background: `linear-gradient(90deg, ${colors.navy}, ${colors.royal} 50%, ${colors.navy})`,
          boxShadow: "0 10px 20px rgba(0,0,0,0.4)",
        }}
      />
    ))}
    {/* faixa amarela no topo */}
    <div
      style={{
        position: "absolute",
        left: -6,
        right: -6,
        top: -26,
        height: 34,
        borderRadius: 10,
        background: gradients.pillGold,
        boxShadow: "inset 0 5px 0 rgba(255,255,255,0.5), 0 8px 0 #C98200, 0 14px 24px rgba(0,0,0,0.35)",
      }}
    />
    {SHELF.tiers.map((y) => (
      <Board key={y} y={y - SHELF.top} />
    ))}
  </div>
);

/** Pedestal cilíndrico do ventilador. */
const Pedestal: React.FC<{ x: number; top: number; width: number; height: number }> = ({ x, top, width, height }) => (
  <div style={{ position: "absolute", left: x - width / 2, top, width, height: height + 30 }}>
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 26,
        width,
        height,
        borderRadius: `0 0 ${width / 2}px ${width / 2}px / 0 0 30px 30px`,
        background: `linear-gradient(90deg, ${colors.navy} 0%, ${colors.royal} 40%, ${colors.blue} 70%, ${colors.navy} 100%)`,
        boxShadow: "0 24px 30px rgba(0,0,0,0.5)",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 18,
        right: 18,
        top: 26 + height * 0.62,
        height: 6,
        borderRadius: 3,
        background: "#FFF3A0",
        boxShadow: `0 0 10px ${colors.yellow}, 0 0 22px rgba(255,210,31,0.8)`,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width,
        height: 56,
        borderRadius: "50%",
        background: `radial-gradient(60% 60% at 50% 40%, #4C74FF 0%, ${colors.blue} 70%, ${colors.navy} 100%)`,
        boxShadow: `0 0 0 5px ${colors.yellow}, 0 0 30px rgba(255,210,31,0.6)`,
      }}
    />
  </div>
);

type Slot = { id: string; x: number; bottom: number; w: number; h: number; at: number };

/** Posições: 2 produtos por prateleira; ventilador sobre o pedestal à direita. */
const SLOTS: Slot[] = [
  { id: "chaleira", x: 210, bottom: SHELF.tiers[0] - 16, w: 270, h: 300, at: 3 },
  { id: "jarra", x: 530, bottom: SHELF.tiers[0] - 16, w: 230, h: 335, at: 6 },
  { id: "panela", x: 225, bottom: SHELF.tiers[1] - 16, w: 330, h: 250, at: 9 },
  { id: "tacas", x: 545, bottom: SHELF.tiers[1] - 16, w: 320, h: 200, at: 12 },
  { id: "ventilador", x: 905, bottom: 1488, w: 300, h: 610, at: 14 },
];

const ProductOnShelf: React.FC<{ product: Product; slot: Slot }> = ({ product, slot }) => {
  const frame = useCurrentFrame();
  const k = pop(frame, slot.at, 11, 210);
  return (
    <div
      style={{
        position: "absolute",
        left: slot.x - slot.w / 2,
        top: slot.bottom - slot.h,
        width: slot.w,
        height: slot.h,
        transform: `translateY(${(1 - k) * -260}px) scale(${0.85 + 0.15 * k})`,
        transformOrigin: "50% 100%",
        opacity: Math.min(1, (frame - slot.at) / 3),
        filter: "drop-shadow(0 14px 14px rgba(0,0,0,0.5))",
      }}
    >
      <Img src={staticFile(product.image)} style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "50% 100%" }} />
    </div>
  );
};

/** 19,4–20,65 s · "E muito mais!" — todos os produtos na gôndola, ventilador no pedestal. */
export const MuitoMaisScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.muitoMais;
  const at = f(s.at) - f(s.from);
  const t = slam(frame, at, { from: 2.2 });
  const shelfIn = pop(frame, 0, 13, 170);
  const pedIn = pop(frame, 4, 13, 170);
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));

  return (
    <AbsoluteFill>
      <Background floorY={1560} />
      <RisingSmoke count={7} bottom={1900} rise={800} opacity={0.18} seed="mais" />

      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - shelfIn) * 500}px)`, opacity: Math.min(1, shelfIn * 2) }}>
        <Gondola />
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - pedIn) * 500}px)`, opacity: Math.min(1, pedIn * 2) }}>
        <Pedestal x={905} top={1460} width={260} height={170} />
      </div>

      {SLOTS.map((slot) => {
        const p = byId[slot.id];
        return p ? <ProductOnShelf key={slot.id} product={p} slot={slot} /> : null;
      })}
      {SLOTS.map((slot) => (
        <Explosion key={`ex-${slot.id}`} at={slot.at + 5} x={slot.x} y={slot.bottom - 20} scale={0.3} rays={8} sparks={12} seed={`mm-${slot.id}`} />
      ))}

      <div style={{ position: "absolute", left: 540, top: 560 }}>
        <SideRays at={at + 4} spread={430} length={96} thickness={26} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: t.opacity, transform: `scale(${t.scale})` }}>
          <Text3D text={"E MUITO\nMAIS!"} size={200} face={gradients.gold} depth={28} lineHeight={1.02} />
        </div>
      </div>
      <ScreenFlash at={at} peak={0.45} decay={8} />
    </AbsoluteFill>
  );
};
