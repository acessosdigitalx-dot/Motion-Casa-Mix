import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { scenes } from "../config/campaign";
import { Background } from "../components/Background";
import { HeavyDrop } from "../components/HeavyDrop";
import { Pill } from "../components/Pill";
import { RisingSmoke } from "../components/Smoke";
import { Text3D } from "../components/Text3D";
import { pop, slam } from "../lib/motion";
import { f } from "../lib/time";
import { colors, fonts, gradients } from "../theme";

const Stripes: React.FC<{ top: number; flip?: boolean }> = ({ top, flip }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: -100,
        right: -100,
        top,
        height: 64,
        transform: `rotate(${flip ? 4 : -4}deg)`,
        background: `repeating-linear-gradient(45deg, ${colors.yellow} 0 46px, ${colors.navy} 46px 92px)`,
        backgroundPosition: `${(flip ? -1 : 1) * frame * 2}px 0`,
        boxShadow: "0 12px 30px rgba(0,0,0,0.5)",
        opacity: 0.95,
      }}
    />
  );
};

/** 25,5–29,3 s · "Um produto por CPF. Chegue cedo, você não pode perder!" */
export const RulesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.rules;
  const r = (t: number) => f(t) - f(s.from);
  const l1 = slam(frame, r(s.line1.at));
  const l2 = slam(frame, r(s.line2.at), { from: 2 });
  const l3 = pop(frame, r(s.line3.at), 13, 200);

  return (
    <AbsoluteFill>
      <Background floorY={1500} />
      <RisingSmoke count={7} bottom={1900} rise={800} opacity={0.18} seed="rules" />
      <Stripes top={120} />
      <Stripes top={1700} flip />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: l1.opacity, transform: `scale(${l1.scale})` }}>
          <Text3D text={s.line1.text} size={170} depth={20} letterSpacing={2} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560 }}>
        <HeavyDrop land={r(s.stamp.at)} seed="cpf" tilt={-10} shadowWidth={680} smokeWidth={860}>
          <div style={{ transform: "rotate(-4deg)" }}>
            <div
              style={{
                padding: "18px 56px 12px",
                borderRadius: 40,
                border: `10px solid ${colors.blue}`,
                background: "linear-gradient(180deg, #FFF4A8 0%, #FFD83F 22%, #FFC61A 58%, #F2A100 100%)",
                boxShadow: `inset 0 9px 0 rgba(255,255,255,0.6), 0 6px 0 ${colors.blue}, 0 14px 0 ${colors.navy}, 0 24px 0 ${colors.navy}, 0 32px 0 ${colors.ink}, 0 70px 50px rgba(0,0,0,0.55)`,
              }}
            >
              <Text3D text={s.stamp.text} size={168} font={fonts.block} face={gradients.blueInk} side={[colors.navy, colors.ink]} depth={10} shadow={false} lineHeight={1.05} />
            </div>
          </div>
        </HeavyDrop>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1060, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: l2.opacity, transform: `scale(${l2.scale}) rotate(-2deg)` }}>
          <Text3D text={s.line2.text} size={172} face={gradients.gold} depth={26} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1360, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `translateY(${(1 - l3) * 100}px)`, opacity: Math.min(1, l3 * 2) }}>
          <Pill text={s.line3.text} size={58} bg={colors.white} color={colors.navy} border={colors.yellow} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
