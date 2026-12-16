import React from "react";
import { useCurrentFrame } from "remotion";
import { heavyDrop } from "../lib/motion";
import { ImpactSmoke } from "./Smoke";

/**
 * Envolve qualquer elemento e o faz cair com peso, tocando o chão no frame `land`.
 * Inclui sombra de contato e nuvem de poeira na base.
 */
export const HeavyDrop: React.FC<{
  land: number;
  children: React.ReactNode;
  fall?: number;
  height?: number;
  tilt?: number;
  shadowWidth?: number;
  smokeWidth?: number;
  smoke?: boolean;
  darkSmoke?: boolean;
  seed?: string;
  style?: React.CSSProperties;
}> = ({ land, children, fall, height, tilt, shadowWidth = 600, smokeWidth = 760, smoke = true, darkSmoke, seed = "drop", style }) => {
  const frame = useCurrentFrame();
  const m = heavyDrop(frame, land, { fall, height, tilt });
  return (
    <div style={{ position: "relative", display: "flex", justifyContent: "center", ...style }}>
      {smoke && <ImpactSmoke at={land} width={smokeWidth} seed={seed} dark={darkSmoke} layer="back" style={{ top: "100%", marginTop: -10 }} />}
      {/* sombra de contato */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -34,
          width: shadowWidth,
          height: 70,
          marginLeft: -shadowWidth / 2,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(0,0,0,0.75), rgba(0,0,0,0))",
          opacity: m.visible ? 0.2 + 0.8 * m.shadow : 0,
          transform: `scale(${0.4 + 0.6 * m.shadow})`,
        }}
      />
      <div
        style={{
          opacity: m.visible ? 1 : 0,
          transformOrigin: "50% 100%",
          transform: `translateY(${m.y}px) perspective(1400px) rotateX(${m.rotX}deg) rotateZ(${m.rotZ}deg) scale(${m.sx}, ${m.sy})`,
        }}
      >
        {children}
      </div>
      {smoke && <ImpactSmoke at={land} width={smokeWidth} seed={seed} dark={darkSmoke} layer="front" style={{ top: "100%", marginTop: -6 }} />}
    </div>
  );
};
