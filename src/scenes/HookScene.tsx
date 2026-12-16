import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { scenes } from "../config/campaign";
import { Background } from "../components/Background";
import { HeavyDrop } from "../components/HeavyDrop";
import { RisingSmoke } from "../components/Smoke";
import { Text3D } from "../components/Text3D";
import { slam } from "../lib/motion";
import { f } from "../lib/time";
import { gradients } from "../theme";

/** 0,0–2,2 s · "Não compre nada antes do dia 18!" */
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.hook;
  const r = (t: number) => f(t) - f(s.from);
  const sizes = [176, 300, 128];
  const faces = [gradients.white, gradients.gold, gradients.white];
  const zoom = 1 + frame * 0.00035;

  return (
    <AbsoluteFill>
      <Background floorY={1560} />
      <RisingSmoke count={7} bottom={1900} rise={700} opacity={0.18} seed="hook" />
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 210, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          {s.lines.map((line, i) => {
            const m = slam(frame, r(line.at));
            return (
              <div key={line.text} style={{ opacity: m.opacity, transform: `scale(${m.scale})` }}>
                <Text3D text={line.text} size={sizes[i]} face={faces[i]} depth={i === 1 ? 26 : 18} letterSpacing={i === 2 ? 4 : 0} />
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1000 }}>
          <HeavyDrop land={r(s.bigNumberAt)} seed="hook18" shadowWidth={720} smokeWidth={980} tilt={-9}>
            <Text3D text={s.bigNumber} size={560} font="'Archivo Black', sans-serif" face={gradients.gold} depth={44} outline={5} letterSpacing={-24} lineHeight={1} />
          </HeavyDrop>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
