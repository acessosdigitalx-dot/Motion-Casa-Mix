import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { colors } from "../theme";

/**
 * Faixa diagonal da marca cruzando a tela; cobre 100% exatamente no frame do corte.
 */
export const Wipe: React.FC<{ at: number; duration?: number }> = ({ at, duration = 18 }) => {
  const frame = useCurrentFrame();
  const t = (frame - (at - duration / 2)) / duration;
  if (t < 0 || t > 1) return null;
  const u = 2 * t - 1; // -1..1
  const x = 2600 * (0.4 * u + 0.6 * u * u * u); // rápido nas pontas, mais lento no meio
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 540 - 1250 + x,
          top: -600,
          width: 2500,
          height: 3100,
          transform: "rotate(16deg)",
          display: "flex",
        }}
      >
        <div style={{ width: 170, background: colors.blue }} />
        <div style={{ width: 40, background: colors.white }} />
        <div style={{ flex: 1, background: `linear-gradient(90deg, ${colors.yellowDeep}, ${colors.yellow} 30%, ${colors.yellow} 70%, ${colors.yellowDeep})` }} />
        <div style={{ width: 40, background: colors.white }} />
        <div style={{ width: 170, background: colors.blue }} />
      </div>
    </AbsoluteFill>
  );
};
