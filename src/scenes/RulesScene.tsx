import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { scenes } from "../config/campaign";
import { Background } from "../components/Background";
import { Explosion, ScreenFlash } from "../components/FX";
import { HeavyDrop } from "../components/HeavyDrop";
import { Pill } from "../components/Pill";
import { RisingSmoke } from "../components/Smoke";
import { Text3D } from "../components/Text3D";
import { pop, slam } from "../lib/motion";
import { f } from "../lib/time";
import { colors, gradients } from "../theme";

/** 25,5–29,3 s · "Um produto por CPF. Chegue cedo, você não pode perder!" */
export const RulesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.rules;
  const r = (t: number) => f(t) - f(s.from);
  const l1 = slam(frame, r(s.line1.at));
  const l2 = slam(frame, r(s.line2.at), { from: 2 });
  const l3 = pop(frame, r(s.line3.at), 13, 200);
  const land = r(s.stamp.at);

  return (
    <AbsoluteFill>
      <Background floorY={1500} />
      <RisingSmoke count={7} bottom={1900} rise={800} opacity={0.18} seed="rules" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: l1.opacity, transform: `scale(${l1.scale})` }}>
          <Text3D text={s.line1.text} size={118} depth={16} />
        </div>
      </div>
      <Explosion at={land} x={540} y={700} seed="cpf" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560 }}>
        <HeavyDrop land={land} seed="cpf" tilt={-10} shadowWidth={680} smokeWidth={860}>
          <div
            style={{
              transform: "rotate(-4deg)",
              padding: "14px 64px 18px",
              borderRadius: 120,
              border: `10px solid ${colors.yellow}`,
              background: gradients.pillBlue,
              boxShadow: `inset 0 10px 0 rgba(255,255,255,0.22), 0 14px 0 #C98200, 0 28px 0 rgba(3,10,46,0.6), 0 60px 50px rgba(0,0,0,0.5)`,
            }}
          >
            <Text3D text={s.stamp.text} size={160} face={gradients.gold} side={[colors.navy, colors.ink]} depth={14} shadow={false} />
          </div>
        </HeavyDrop>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1060, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: l2.opacity, transform: `scale(${l2.scale}) rotate(-2deg)` }}>
          <Text3D text={s.line2.text} size={116} face={gradients.gold} depth={20} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1360, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `translateY(${(1 - l3) * 100}px)`, opacity: Math.min(1, l3 * 2) }}>
          <Pill text={s.line3.text} size={56} />
        </div>
      </div>
      <ScreenFlash at={land} peak={0.5} decay={8} />
      <ScreenFlash at={r(s.line2.at)} peak={0.3} decay={6} />
    </AbsoluteFill>
  );
};
