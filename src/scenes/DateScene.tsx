import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { scenes } from "../config/campaign";
import { Background } from "../components/Background";
import { HeavyDrop } from "../components/HeavyDrop";
import { Pill } from "../components/Pill";
import { RisingSmoke } from "../components/Smoke";
import { Text3D } from "../components/Text3D";
import { pop, ramp, slam } from "../lib/motion";
import { f } from "../lib/time";
import { colors, fonts, gradients } from "../theme";

/** 20,65–22,65 s · "É nesta sexta-feira, às 9 da manhã" */
export const DateScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.date;
  const r = (t: number) => f(t) - f(s.from);
  const kick = ramp(frame, r(s.kicker.at), r(s.kicker.at) + 8);
  const wd = slam(frame, r(s.weekday.at));
  const day = pop(frame, r(s.day.at), 12, 220);
  const suf = pop(frame, r(s.hourSuffix.at), 14, 200);

  return (
    <AbsoluteFill>
      <Background floorY={1420} />
      <RisingSmoke count={7} bottom={1900} rise={800} opacity={0.2} seed="date" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ fontFamily: fonts.body, fontWeight: 900, fontSize: 62, color: colors.white, letterSpacing: 10, opacity: kick, transform: `translateY(${(1 - kick) * 30}px)` }}>
          {s.kicker.text}
        </div>
        <div style={{ opacity: wd.opacity, transform: `scale(${wd.scale})`, marginTop: 10 }}>
          <Text3D text={s.weekday.text} size={196} depth={22} />
        </div>
        <div style={{ transform: `scale(${day}) rotate(-2deg)`, marginTop: 30 }}>
          <Pill text={s.day.text} size={78} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880 }}>
        <HeavyDrop land={r(s.hour.at)} seed="hour" shadowWidth={560} smokeWidth={860}>
          <Text3D text={s.hour.text} size={430} font={fonts.block} face={gradients.gold} depth={40} outline={5} letterSpacing={-12} lineHeight={1} />
        </HeavyDrop>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1440, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `translateY(${(1 - suf) * 80}px)`, opacity: Math.min(1, suf * 2) }}>
          <Text3D text={s.hourSuffix.text} size={130} depth={16} letterSpacing={6} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
