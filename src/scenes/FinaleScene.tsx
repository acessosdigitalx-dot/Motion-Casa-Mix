import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { media, scenes } from "../config/campaign";
import { Explosion, Glints, ScreenFlash, ShineImage } from "../components/FX";
import { HeavyDrop } from "../components/HeavyDrop";
import { InfoBar } from "../components/InfoBar";
import { CalendarIcon, Pill } from "../components/Pill";
import { Text3D } from "../components/Text3D";
import { pop, slam } from "../lib/motion";
import { f } from "../lib/time";
import { gradients } from "../theme";

/** 29,3 s–fim · jingle "Se tá barato, tá na Casa Mix!" sobre a vista aérea de Gurupi, com logo original. */
export const FinaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.finale;
  const r = (t: number) => f(t) - f(s.from);
  const logo = pop(frame, r(s.logoAt), 9, 140);
  const ly1 = slam(frame, r(s.lyric1.at));
  const ly2 = slam(frame, r(s.lyric2.at));
  const label = pop(frame, r(s.label.at), 13, 220);
  const info = pop(frame, r(s.infoAt), 15, 160);
  const info2 = pop(frame, r(s.infoAt) + 8, 15, 160);
  // pulso leve do refrão nas batidas da 2ª repetição (~165 bpm)
  const beat = 60 / 165;
  const tb = (frame - r(s.prices[0].at)) / 60;
  const pulse = tb > 0 && tb < 3 ? 0.03 * Math.exp(-((tb % beat) / beat) * 4) : 0;
  const float = Math.sin(frame / 40) * 6;
  const push = 1.04 + frame * 0.00018;

  return (
    <AbsoluteFill>
      {/* vista aérea de Gurupi */}
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Img src={staticFile(media.aerial)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(6,17,79,0.78) 0%, rgba(6,17,79,0.5) 38%, rgba(6,17,79,0.42) 62%, rgba(3,10,46,0.82) 100%)",
        }}
      />

      <Explosion at={r(s.logoAt)} x={540} y={300} scale={1.1} seed="logo" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", transform: `translateY(${float}px) scale(${0.15 + 0.85 * logo})`, opacity: Math.min(1, logo * 3) }}>
          <Img src={staticFile(media.logo)} style={{ width: 660, display: "block", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.5))" }} />
          <Glints at={r(s.logoAt) + 10} every={90} points={[{ x: 90, y: 60, size: 110 }, { x: 600, y: 290, size: 90, delay: 10 }]} />
        </div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 540, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `scale(${1 + pulse})` }}>
        <div style={{ opacity: ly1.opacity, transform: `scale(${ly1.scale})` }}>
          <Text3D text={s.lyric1.text} size={94} depth={14} />
        </div>
        <div style={{ opacity: ly2.opacity, transform: `scale(${ly2.scale})` }}>
          <Text3D text={s.lyric2.text} size={94} face={gradients.gold} depth={16} />
        </div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 858, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `scale(${label})` }}>
          <Pill text={s.label.text} size={46} variant="blue" />
        </div>
      </div>

      <div style={{ position: "absolute", left: 14, right: 14, top: 960, height: 330, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        {s.prices.map((p, i) => (
          <div key={p.card} style={{ width: 340, display: "flex", justifyContent: "center" }}>
            <HeavyDrop land={r(p.at)} seed={`fin-${i}`} shadowWidth={280} smokeWidth={420} height={1300} tilt={i === 1 ? 6 : -6}>
              <ShineImage src={p.card} width={340} at={r(p.at) + 6} every={80} duration={20} style={{ filter: "drop-shadow(0 14px 18px rgba(0,0,0,0.5))" }} />
            </HeavyDrop>
          </div>
        ))}
      </div>
      {s.prices.map((p, i) => (
        <Explosion key={p.card} at={r(p.at)} x={184 + i * 356} y={1180} scale={0.4} rays={10} sparks={14} seed={`fe-${i}`} />
      ))}

      <div style={{ position: "absolute", left: 0, right: 0, top: 1360, display: "flex", justifyContent: "center", opacity: Math.min(1, info * 2), transform: `translateY(${(1 - info) * 120}px)` }}>
        <Pill text={s.date} size={40} variant="white" icon={<CalendarIcon size={46} />} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1490, display: "flex", justifyContent: "center", opacity: Math.min(1, info2 * 2), transform: `translateY(${(1 - info2) * 140}px)` }}>
        <InfoBar style={{ transform: "scale(0.96)" }} />
      </div>

      <ScreenFlash at={r(s.logoAt)} peak={0.6} decay={10} />
      {s.prices.map((p) => (
        <ScreenFlash key={p.card} at={r(p.at)} peak={0.22} decay={5} />
      ))}
    </AbsoluteFill>
  );
};
