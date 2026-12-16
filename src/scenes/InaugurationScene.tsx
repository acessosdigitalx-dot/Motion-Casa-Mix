import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { media, scenes } from "../config/campaign";
import { Explosion, Glints, ScreenFlash } from "../components/FX";
import { Pill } from "../components/Pill";
import { pop } from "../lib/motion";
import { f } from "../lib/time";
import { colors } from "../theme";

/** 2,2–5,1 s · "Vem aí a mega inauguração da Casa Mix!" sobre o reveal do helicóptero. */
export const InaugurationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.inauguration;
  const r = (t: number) => f(t) - f(s.from);
  const k = pop(frame, r(s.kicker.at), 13, 200);
  const lock = pop(frame, r(s.lockupAt), 9, 150);
  const logo = pop(frame, r(s.logoAt), 10, 170);
  const breathe = 1 + 0.015 * Math.sin(frame / 10);

  return (
    <AbsoluteFill style={{ background: colors.night }}>
      {/* scale ancorado embaixo esconde a marca d'água do canto superior */}
      <AbsoluteFill style={{ transform: "scale(1.12)", transformOrigin: "50% 100%" }}>
        <OffthreadVideo
          src={staticFile(media.heliVideo)}
          muted
          trimBefore={f(s.clipStart)}
          playbackRate={s.playbackRate}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,17,79,0) 42%, rgba(6,17,79,0.55) 60%, rgba(6,17,79,0.9) 100%)" }} />

      <div style={{ position: "absolute", left: 0, right: 0, top: 1035, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `scale(${k}) rotate(-3deg)` }}>
          <Pill text={s.kicker.text} size={50} />
        </div>
      </div>

      <Explosion at={r(s.lockupAt)} x={540} y={1330} scale={1.1} seed="lockup" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1110, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", transform: `scale(${(0.2 + 0.8 * lock) * breathe}) rotate(${(1 - lock) * -8}deg)`, opacity: Math.min(1, lock * 3) }}>
          <Img src={staticFile(media.lockup)} style={{ width: 960, filter: "drop-shadow(0 20px 26px rgba(0,0,0,0.5))" }} />
          <Glints at={r(s.lockupAt) + 8} points={[{ x: 120, y: 120, size: 120 }, { x: 860, y: 300, size: 100, delay: 8 }]} />
        </div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 1580, display: "flex", justifyContent: "center" }}>
        <Img
          src={staticFile(media.logo)}
          style={{
            width: 420,
            transform: `translateY(${(1 - logo) * 120}px) scale(${0.4 + 0.6 * logo})`,
            opacity: Math.min(1, logo * 2),
            filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.5))",
          }}
        />
      </div>
      <ScreenFlash at={r(s.lockupAt)} peak={0.85} decay={10} />
      <ScreenFlash at={r(s.logoAt)} peak={0.3} decay={6} />
    </AbsoluteFill>
  );
};
