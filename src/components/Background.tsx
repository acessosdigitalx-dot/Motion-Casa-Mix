import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { colors } from "../theme";

/**
 * Fundo de palco: azul profundo da marca, feixe de luz de cima, piso com brilho
 * e vinheta. Movimento mínimo (raios girando bem devagar).
 */
export const Background: React.FC<{ floorY?: number; glow?: number; rays?: boolean }> = ({
  floorY = 1300,
  glow = 1,
  rays = true,
}) => {
  const frame = useCurrentFrame();
  const rot = frame * 0.04;
  return (
    <AbsoluteFill style={{ background: colors.night, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 70% at 50% 28%, ${colors.royal} 0%, ${colors.blue} 32%, ${colors.navy} 62%, ${colors.night} 100%)`,
        }}
      />
      {rays && (
        <div
          style={{
            position: "absolute",
            left: 540 - 1400,
            top: -1400 + 200,
            width: 2800,
            height: 2800,
            borderRadius: "50%",
            background:
              "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.07) 0deg 6deg, rgba(255,255,255,0) 6deg 18deg)",
            transform: `rotate(${rot}deg)`,
            maskImage: "radial-gradient(closest-side, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0) 75%)",
            WebkitMaskImage: "radial-gradient(closest-side, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0) 75%)",
          }}
        />
      )}
      {/* feixe de luz vindo de cima */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: -200,
          width: 800,
          height: floorY + 300,
          background: "linear-gradient(180deg, rgba(160,190,255,0.20) 0%, rgba(160,190,255,0.06) 60%, rgba(160,190,255,0) 100%)",
          clipPath: "polygon(38% 0, 62% 0, 100% 100%, 0 100%)",
          opacity: glow,
        }}
      />
      {/* piso */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: floorY,
          bottom: 0,
          background: `linear-gradient(180deg, rgba(5,12,58,0) 0%, rgba(3,7,34,0.85) 60%, ${colors.ink} 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 540 - 520,
          top: floorY - 60,
          width: 1040,
          height: 220,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(255,198,26,0.30), rgba(255,198,26,0.08) 60%, rgba(255,198,26,0) 100%)",
          opacity: glow,
        }}
      />
      {/* vinheta */}
      <AbsoluteFill
        style={{ background: "radial-gradient(130% 90% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }}
      />
    </AbsoluteFill>
  );
};
