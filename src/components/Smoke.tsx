import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from "remotion";

const sprite = (i: number) => staticFile(`fx/smoke_${(i % 4) + 1}.png`);

/**
 * Nuvem de poeira/fumaça no impacto. Posicionada pela base (ponto de contato).
 * Renderiza só durante a vida útil, então pode ficar sempre montada.
 */
export const ImpactSmoke: React.FC<{
  at: number;
  width?: number;
  puffs?: number;
  life?: number;
  seed?: string;
  opacity?: number;
  dust?: boolean;
  /**
   * "back": nuvem maior que sobe ATRÁS do objeto.
   * "front": poeira rasteira que se espalha para os lados NA FRENTE, sem cobrir o conteúdo.
   */
  layer?: "back" | "front";
  /** Fumaça mais escura (para fundos claros). */
  dark?: boolean;
  style?: React.CSSProperties;
}> = ({ at, width = 700, puffs, life = 85, seed = "s", opacity = 0.9, dust = true, layer = "back", dark, style }) => {
  const frame = useCurrentFrame();
  const d = frame - at;
  if (d < 0 || d > life + 20) return null;
  const front = layer === "front";
  const count = puffs ?? (front ? 8 : 12);

  return (
    <div style={{ position: "absolute", left: "50%", width: 0, height: 0, pointerEvents: "none", filter: dark ? "brightness(0.68) saturate(1.6)" : undefined, ...style }}>
      {new Array(count).fill(0).map((_, i) => {
        const r1 = random(`${seed}-${layer}-a-${i}`);
        const r2 = random(`${seed}-${layer}-b-${i}`);
        const r3 = random(`${seed}-${layer}-c-${i}`);
        const side = i % 2 === 0 ? -1 : 1;
        const myLife = life * (0.7 + r3 * 0.45);
        const p = Math.min(1, Math.max(0, d / myLife));
        const ease = 1 - Math.pow(1 - p, 3);
        const size = width * (front ? 0.2 + r1 * 0.14 : 0.3 + r1 * 0.26);
        const x0 = side * width * (front ? 0.3 + 0.12 * r2 : 0.3 * r2);
        const x = x0 + side * width * (front ? 0.3 + r1 * 0.25 : 0.2 + r1 * 0.3) * ease;
        const y = front ? -size * 0.12 - (6 + r2 * 22) * ease : -size * 0.3 - (60 + r2 * 200) * ease;
        const scale = front ? 0.5 + 0.9 * ease : 0.45 + 1.3 * ease;
        const fadeIn = Math.min(1, d / 4);
        const o = opacity * (front ? 0.75 : 1) * fadeIn * Math.pow(1 - p, 1.4) * (0.55 + r3 * 0.45);
        return (
          <Img
            key={i}
            src={sprite(i + (front ? 2 : 0))}
            style={{
              position: "absolute",
              width: size,
              height: size,
              left: x - size / 2,
              top: y - size / 2,
              opacity: o,
              transform: `scale(${scale}, ${front ? scale * 0.55 : scale}) rotate(${(r1 - 0.5) * 80 + side * 25 * ease}deg)`,
            }}
          />
        );
      })}
      {dust &&
        front &&
        new Array(16).fill(0).map((_, i) => {
          const r1 = random(`${seed}-d-${i}`);
          const r2 = random(`${seed}-e-${i}`);
          const t = d;
          const vx = (r1 - 0.5) * 30;
          const vy = -(8 + r2 * 14);
          const x = vx * t * 0.9;
          const y = vy * t + 0.55 * t * t;
          const o = Math.max(0, 1 - t / 34);
          if (o <= 0 || y > 30) return null;
          const s = 4 + r2 * 7;
          return (
            <div
              key={`d${i}`}
              style={{
                position: "absolute",
                left: x,
                top: y - 10,
                width: s,
                height: s,
                borderRadius: "40%",
                background: i % 3 === 0 ? "#FFE7A0" : "#E8ECFF",
                opacity: o * 0.85,
              }}
            />
          );
        })}
    </div>
  );
};

/** Fumaça subindo lentamente (ambiente). Discreta, em loop determinístico. */
export const RisingSmoke: React.FC<{
  count?: number;
  bottom?: number;
  width?: number;
  rise?: number;
  opacity?: number;
  size?: number;
  seed?: string;
  period?: number;
}> = ({ count = 10, bottom = 1920, width = 1080, rise = 900, opacity = 0.28, size = 520, seed = "rise", period = 300 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(count).fill(0).map((_, i) => {
        const r1 = random(`${seed}-${i}-1`);
        const r2 = random(`${seed}-${i}-2`);
        const per = period * (0.8 + r2 * 0.5);
        const p = ((frame + r1 * per) % per) / per;
        const x = (r1 - 0.5) * width + Math.sin(p * Math.PI * 2 + i) * 40;
        const y = bottom - p * rise;
        const s = size * (0.7 + r2 * 0.6) * (0.6 + p * 0.9);
        const o = opacity * Math.sin(Math.PI * p) * (0.6 + 0.4 * r2);
        return (
          <Img
            key={i}
            src={sprite(i)}
            style={{
              position: "absolute",
              left: 540 + x - s / 2,
              top: y - s / 2,
              width: s,
              height: s,
              opacity: o,
              transform: `rotate(${r1 * 360 + p * 40}deg)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
