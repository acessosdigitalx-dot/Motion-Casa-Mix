import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { products, scenes } from "../config/campaign";
import { Background } from "../components/Background";
import { Explosion, ScreenFlash, SideRays } from "../components/FX";
import { RisingSmoke } from "../components/Smoke";
import { Text3D } from "../components/Text3D";
import { pop, slam } from "../lib/motion";
import { f } from "../lib/time";
import { gradients } from "../theme";

/** 19,4–20,65 s · "E muito mais!" — todos os produtos explodindo juntos. */
export const MuitoMaisScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.muitoMais;
  const at = f(s.at) - f(s.from);
  const t = slam(frame, at, { from: 2.2 });
  const slots = [
    { x: 250, y: 1130, w: 380, rot: -6 },
    { x: 830, y: 1110, w: 300, rot: 6 },
    { x: 540, y: 1330, w: 380, rot: 0 },
    { x: 230, y: 1530, w: 400, rot: -4 },
    { x: 860, y: 1500, w: 230, rot: 5 },
  ];
  return (
    <AbsoluteFill>
      <Background floorY={1500} />
      <RisingSmoke count={7} bottom={1900} rise={800} opacity={0.2} seed="mais" />
      {products.map((p, i) => {
        const slot = slots[i];
        const st = 2 + i * 3;
        const k = pop(frame, st, 10, 190);
        return (
          <React.Fragment key={p.id}>
            <Explosion at={st} x={slot.x} y={slot.y} scale={0.45} rays={10} sparks={12} seed={`mm-${i}`} />
            <div
              style={{
                position: "absolute",
                left: slot.x - slot.w / 2,
                top: slot.y - slot.w * 0.55,
                width: slot.w,
                height: slot.w * 1.1,
                transform: `rotate(${slot.rot}deg) scale(${0.1 + 0.9 * k})`,
                filter: "drop-shadow(0 20px 22px rgba(0,0,0,0.5))",
              }}
            >
              <Img src={staticFile(p.image)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            </div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 540, top: 600 }}>
        <SideRays at={at + 4} spread={420} length={100} thickness={28} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: t.opacity, transform: `scale(${t.scale})` }}>
          <Text3D text={"E MUITO\nMAIS!"} size={210} face={gradients.gold} depth={28} lineHeight={1.02} />
        </div>
      </div>
      <ScreenFlash at={at} peak={0.5} decay={8} />
    </AbsoluteFill>
  );
};
