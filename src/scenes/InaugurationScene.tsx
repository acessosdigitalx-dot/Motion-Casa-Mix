import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { media, scenes } from "../config/campaign";
import { Pill } from "../components/Pill";
import { Text3D } from "../components/Text3D";
import { pop, slam } from "../lib/motion";
import { f } from "../lib/time";
import { colors, gradients } from "../theme";

/** 2,2–5,1 s · "Vem aí a mega inauguração da Casa Mix!" sobre o reveal do helicóptero. */
export const InaugurationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.inauguration;
  const r = (t: number) => f(t) - f(s.from);
  const k = pop(frame, r(s.kicker.at), 13, 200);
  const l1 = slam(frame, r(s.line1.at), { from: 2 });
  const l2 = slam(frame, r(s.line2.at));
  const l3 = pop(frame, r(s.line3.at), 12, 220);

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
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(5,12,58,0) 45%, rgba(5,12,58,0.55) 62%, rgba(5,12,58,0.92) 100%)",
        }}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1120, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ transform: `scale(${k}) rotate(-3deg)`, marginBottom: 18 }}>
          <Pill text={s.kicker.text} size={54} />
        </div>
        <div style={{ opacity: l1.opacity, transform: `scale(${l1.scale})` }}>
          <Text3D text={s.line1.text} size={250} depth={24} letterSpacing={6} />
        </div>
        <div style={{ opacity: l2.opacity, transform: `scale(${l2.scale})`, marginTop: -6 }}>
          <Text3D text={s.line2.text} size={128} face={gradients.gold} depth={18} />
        </div>
        <div style={{ transform: `translateY(${(1 - l3) * 60}px) scale(${l3})`, opacity: Math.min(1, l3 * 2), marginTop: 22 }}>
          <Pill text={s.line3.text} size={56} bg={colors.navy} color={colors.white} border={colors.yellow} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
