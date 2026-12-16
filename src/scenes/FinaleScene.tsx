import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { brand, scenes } from "../config/campaign";
import { Background } from "../components/Background";
import { HeavyDrop } from "../components/HeavyDrop";
import { Logo } from "../components/Logo";
import { Pill } from "../components/Pill";
import { PriceBlock } from "../components/PriceBlock";
import { RisingSmoke } from "../components/Smoke";
import { Text3D } from "../components/Text3D";
import { pop, slam } from "../lib/motion";
import { f } from "../lib/time";
import { colors, fonts, gradients } from "../theme";

/** 29,3 s–fim · jingle "Se tá barato, tá na Casa Mix!" + preço único + serviço. */
export const FinaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.finale;
  const r = (t: number) => f(t) - f(s.from);
  const logo = pop(frame, r(s.logoAt), 12, 150);
  const ly1 = slam(frame, r(s.lyric1.at));
  const ly2 = slam(frame, r(s.lyric2.at));
  const label = pop(frame, r(s.label.at), 13, 220);
  const info = pop(frame, r(s.infoAt), 15, 160);
  // pulso leve do refrão nas batidas da 2ª repetição (~165 bpm)
  const beat = 60 / 165;
  const tb = (frame - r(s.prices[0].at)) / 60;
  const pulse = tb > 0 && tb < 3 ? 0.035 * Math.exp(-((tb % beat) / beat) * 4) : 0;
  const float = Math.sin(frame / 40) * 6;

  return (
    <AbsoluteFill>
      <Background floorY={1240} />
      <RisingSmoke count={10} bottom={1950} rise={1100} opacity={0.26} size={640} seed="final" />
      {/* névoa baixa */}
      <div
        style={{
          position: "absolute",
          left: -200,
          right: -200,
          top: 1180,
          height: 260,
          background: "radial-gradient(50% 50% at 50% 50%, rgba(210,220,255,0.22), rgba(210,220,255,0))",
          transform: `translateX(${Math.sin(frame / 60) * 40}px)`,
        }}
      />

      <div style={{ position: "absolute", left: 0, right: 0, top: 140, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `translateY(${(1 - logo) * -200 + float}px) scale(${0.6 + 0.4 * logo})`, opacity: Math.min(1, logo * 1.5) }}>
          <Logo width={720} />
        </div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 600, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${1 + pulse})` }}>
        <div style={{ opacity: ly1.opacity, transform: `scale(${ly1.scale})` }}>
          <Text3D text={s.lyric1.text} size={140} depth={18} />
        </div>
        <div style={{ opacity: ly2.opacity, transform: `scale(${ly2.scale})`, marginTop: 6 }}>
          <Text3D text={s.lyric2.text} size={140} face={gradients.gold} depth={20} />
        </div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 930, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `scale(${label})` }}>
          <Pill text={s.label.text} size={50} bg={colors.navy} color={colors.yellow} border={colors.yellow} />
        </div>
      </div>

      <div style={{ position: "absolute", left: 30, right: 30, top: 1050, display: "flex", justifyContent: "space-between" }}>
        {s.prices.map((p, i) => (
          <div key={p.price} style={{ width: 330 }}>
            <HeavyDrop land={r(p.at)} seed={`fin-${i}`} shadowWidth={300} smokeWidth={420} height={1300} tilt={i === 1 ? 6 : -6}>
              <div style={{ position: "relative", width: 330, height: 168 }}>
                <div style={{ position: "absolute", left: "50%", bottom: 0, transform: "translateX(-50%)" }}>
                  <PriceBlock price={p.price} scale={0.43} />
                </div>
              </div>
            </HeavyDrop>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 1330,
          padding: "30px 20px 34px",
          borderRadius: 36,
          background: "linear-gradient(180deg, rgba(15,42,158,0.92), rgba(5,12,58,0.95))",
          border: `4px solid ${colors.yellow}`,
          boxShadow: "0 24px 50px rgba(0,0,0,0.5)",
          textAlign: "center",
          transform: `translateY(${(1 - info) * 160}px)`,
          opacity: Math.min(1, info * 2),
        }}
      >
        <div style={{ fontFamily: fonts.body, fontWeight: 900, fontSize: 56, color: colors.yellow, lineHeight: 1.1 }}>{s.info.when}</div>
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 38, color: colors.white, marginTop: 12 }}>{s.info.where}</div>
        <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 34, color: "rgba(255,255,255,0.85)", marginTop: 6 }}>{s.info.city}</div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center", opacity: Math.min(1, info * 2), transform: `translateY(${(1 - info) * 100}px)` }}>
        <Pill text={brand.instagram} size={44} />
      </div>
    </AbsoluteFill>
  );
};
