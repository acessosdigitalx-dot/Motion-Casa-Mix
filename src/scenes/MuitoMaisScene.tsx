import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { products, scenes } from "../config/campaign";
import { Background } from "../components/Background";
import { ProductVisual } from "../components/ProductVisual";
import { RisingSmoke } from "../components/Smoke";
import { Text3D } from "../components/Text3D";
import { pop, slam } from "../lib/motion";
import { f } from "../lib/time";
import { gradients } from "../theme";

/** 19,4–20,65 s · "E muito mais!" — todos os produtos juntos. */
export const MuitoMaisScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.muitoMais;
  const t = slam(frame, f(s.at) - f(s.from), { from: 2.2 });
  const slots = [
    { x: 170, y: 1120, size: 330, rot: -8 },
    { x: 910, y: 1120, size: 330, rot: 8 },
    { x: 540, y: 1260, size: 400, rot: 0 },
    { x: 260, y: 1440, size: 330, rot: -5 },
    { x: 820, y: 1440, size: 330, rot: 5 },
  ];
  return (
    <AbsoluteFill>
      <Background floorY={1500} />
      <RisingSmoke count={7} bottom={1900} rise={800} opacity={0.2} seed="mais" />
      {products.map((p, i) => {
        const slot = slots[i];
        const k = pop(frame, 2 + i * 3, 12, 200);
        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: slot.x - slot.size / 2,
              top: slot.y - slot.size / 2,
              transform: `translateY(${(1 - k) * 700}px) rotate(${slot.rot}deg) scale(${0.6 + 0.4 * k})`,
            }}
          >
            <ProductVisual product={p} size={slot.size} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: t.opacity, transform: `scale(${t.scale})` }}>
          <Text3D text={"E MUITO\nMAIS!"} size={250} face={gradients.gold} depth={30} lineHeight={0.92} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
