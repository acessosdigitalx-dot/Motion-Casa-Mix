import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { colors } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Explosão de entrada (estilo varejo, sem exagero): clarão central, anel de choque,
 * raios de luz e faíscas. Centrada em (x, y) dentro de um AbsoluteFill.
 */
export const Explosion: React.FC<{
  at: number;
  x: number;
  y: number;
  scale?: number;
  seed?: string;
  rays?: number;
  sparks?: number;
  /** Bola de fogo + fumaça (transição de produto). "light" = versão para fundo claro. */
  fire?: boolean | "light";
}> = ({ at, x, y, scale = 1, seed = "ex", rays = 18, sparks = 30, fire = false }) => {
  const frame = useCurrentFrame();
  const d = frame - at;
  if (d < 0 || d > (fire ? 70 : 46)) return null;

  const core = interpolate(d, [0, 9], [0.25, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const coreO = interpolate(d, [0, 2, 14], [0.95, 1, 0], clamp);
  const ring = interpolate(d, [0, 22], [0.1, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const ringO = interpolate(d, [0, 3, 22], [0, 0.9, 0], clamp);

  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, pointerEvents: "none" }}>
      {fire && <Fireball d={d} scale={scale} seed={seed} light={fire === "light"} />}
      {/* clarão */}
      <div
        style={{
          position: "absolute",
          left: -700 * scale,
          top: -700 * scale,
          width: 1400 * scale,
          height: 1400 * scale,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(255,255,255,1) 0%, rgba(255,246,190,0.85) 22%, rgba(255,210,31,0.35) 48%, rgba(255,210,31,0) 72%)",
          transform: `scale(${core})`,
          opacity: coreO,
        }}
      />
      {/* anel de choque */}
      <div
        style={{
          position: "absolute",
          left: -800 * scale,
          top: -800 * scale,
          width: 1600 * scale,
          height: 1600 * scale,
          borderRadius: "50%",
          border: `${18 * (1 - ring) + 3}px solid rgba(255,255,255,0.95)`,
          boxShadow: `0 0 40px rgba(255,230,120,0.8), inset 0 0 40px rgba(255,230,120,0.6)`,
          transform: `scale(${ring})`,
          opacity: ringO,
        }}
      />
      {/* raios de luz */}
      {new Array(rays).fill(0).map((_, i) => {
        const r1 = random(`${seed}-r-${i}`);
        const r2 = random(`${seed}-r2-${i}`);
        const ang = (i / rays) * 360 + r1 * 14;
        const len = (380 + r2 * 520) * scale;
        const grow = interpolate(d, [0, 8 + r1 * 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const o = interpolate(d, [0, 2, 16 + r2 * 8], [0, 1, 0], clamp);
        const w = (6 + r1 * 14) * scale;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: -w / 2,
              top: 0,
              width: w,
              height: len,
              transformOrigin: "50% 0",
              transform: `rotate(${ang}deg) translateY(${60 * scale + grow * 140 * scale}px) scaleY(${grow})`,
              background: `linear-gradient(180deg, rgba(255,255,255,0.95), ${i % 3 === 0 ? "rgba(255,210,31,0.8)" : "rgba(190,215,255,0.7)"} 45%, rgba(255,255,255,0))`,
              borderRadius: w,
              opacity: o,
            }}
          />
        );
      })}
      {/* faíscas */}
      {new Array(sparks).fill(0).map((_, i) => {
        const r1 = random(`${seed}-s-${i}`);
        const r2 = random(`${seed}-s2-${i}`);
        const r3 = random(`${seed}-s3-${i}`);
        const ang = r1 * Math.PI * 2;
        const speed = (18 + r2 * 26) * scale;
        const travel = speed * (1 - Math.exp(-d / 7)) * 7;
        const px = Math.cos(ang) * travel;
        const py = Math.sin(ang) * travel + 0.12 * d * d * scale;
        const o = interpolate(d, [0, 2, 24 + r3 * 16], [0, 1, 0], clamp);
        const len = (14 + r3 * 26) * scale * Math.max(0.3, 1 - d / 30);
        const w = (3 + r2 * 4) * scale;
        return (
          <div
            key={`s${i}`}
            style={{
              position: "absolute",
              left: px - len / 2,
              top: py - w / 2,
              width: len,
              height: w,
              borderRadius: w,
              background: i % 2 ? colors.yellow : "#FFFFFF",
              boxShadow: `0 0 ${10 * scale}px ${i % 2 ? "rgba(255,210,31,0.9)" : "rgba(255,255,255,0.9)"}`,
              transform: `rotate(${(ang * 180) / Math.PI}deg)`,
              opacity: o,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Bola de fogo: baforadas de fumaça que saem do centro, começam incandescentes
 * (âmbar/branco) e esfriam para fumaça azulada. `d` = frames desde a explosão.
 */
const Fireball: React.FC<{ d: number; scale: number; seed: string; light: boolean }> = ({ d, scale, seed, light }) => {
  const puffs = 14;
  const heat = interpolate(d, [0, 6, 26], [1, 1, 0], clamp);
  const coreO = interpolate(d, [0, 3, 18], [0, 1, 0], clamp);
  const coreS = interpolate(d, [0, 14], [0.3, 1.1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <>
      {new Array(puffs).fill(0).map((_, i) => {
        const r1 = random(`${seed}-fb-a-${i}`);
        const r2 = random(`${seed}-fb-b-${i}`);
        const r3 = random(`${seed}-fb-c-${i}`);
        const ang = (i / puffs) * Math.PI * 2 + r1 * 0.5;
        const dist = (220 + r2 * 260) * scale * (1 - Math.exp(-d / 9));
        const size = (260 + r3 * 220) * scale * interpolate(d, [0, 40], [0.45, 1.25], clamp);
        const o = interpolate(d, [0, 3, 30 + r3 * 20, 66], [0, 0.95, 0.5, 0], clamp);
        const px = Math.cos(ang) * dist;
        const py = Math.sin(ang) * dist * 0.8 - d * 1.4 * scale;
        const b = light ? 0.72 + heat * 0.3 : 0.75 + heat * 1.1;
        const satur = light ? 1 + heat * 7 : 1 + heat * 5;
        return (
          <Img
            key={i}
            src={staticFile(`fx/smoke_${(i % 4) + 1}.png`)}
            style={{
              position: "absolute",
              left: px - size / 2,
              top: py - size / 2,
              width: size,
              height: size,
              opacity: o,
              transform: `rotate(${r1 * 360 + d * (r2 - 0.5) * 2}deg)`,
              filter: `sepia(${light ? 0.35 + heat * 0.65 : heat}) saturate(${satur}) hue-rotate(${(light ? -22 : -12) * heat}deg) brightness(${b})`,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: -380 * scale,
          top: -380 * scale,
          width: 760 * scale,
          height: 760 * scale,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, #FFFFFF 0%, #FFF2B0 25%, rgba(255,160,20,0.85) 50%, rgba(230,80,0,0.35) 70%, rgba(230,80,0,0) 100%)",
          transform: `scale(${coreS})`,
          opacity: coreO,
          mixBlendMode: light ? "normal" : "screen",
        }}
      />
    </>
  );
};

/** Flash de tela inteira (pico no frame `at`). */
export const ScreenFlash: React.FC<{ at: number; peak?: number; decay?: number; color?: string }> = ({
  at,
  peak = 0.85,
  decay = 9,
  color = "#FFFFFF",
}) => {
  const frame = useCurrentFrame();
  const d = frame - at;
  if (d < -3 || d > decay) return null;
  const o = interpolate(d, [-3, 0, decay], [0, peak, 0], { ...clamp, easing: Easing.out(Easing.quad) });
  return <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none" }} />;
};

/**
 * Transição de bloco: clarão branco com faixa de luz anamórfica cobrindo o corte.
 */
export const FlashCut: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const d = frame - at;
  if (d < -6 || d > 12) return null;
  const o = interpolate(d, [-6, 0, 12], [0, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const streak = interpolate(d, [-6, 12], [-1400, 1400]);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(70% 45% at 50% 50%, #FFFFFF 0%, #FFF7CF 45%, rgba(255,232,120,0.85) 100%)",
          opacity: o,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: streak - 900,
          top: 960 - 70,
          width: 1800,
          height: 140,
          background: "radial-gradient(closest-side, rgba(255,255,255,1), rgba(255,255,255,0))",
          opacity: Math.min(1, o * 1.5),
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Brilho diagonal varrendo uma imagem recortada (mascarado pela própria imagem).
 * `at`: frame em que a varredura começa. Repete a cada `every` frames se informado.
 */
export const ShineImage: React.FC<{
  src: string;
  width: number;
  at: number;
  every?: number;
  duration?: number;
  style?: React.CSSProperties;
}> = ({ src, width, at, every, duration = 20, style }) => {
  const frame = useCurrentFrame();
  let d = frame - at;
  if (every && d > 0) d = d % every;
  const p = interpolate(d, [0, duration], [-30, 130], clamp);
  const visible = d >= 0 && d <= duration;
  const url = staticFile(src);
  return (
    <div style={{ position: "relative", width, ...style }}>
      <Img src={url} style={{ width, display: "block" }} />
      {visible && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            WebkitMaskImage: `url("${url}")`,
            WebkitMaskSize: "100% 100%",
            maskImage: `url("${url}")`,
            maskSize: "100% 100%",
            background: `linear-gradient(115deg, rgba(255,255,255,0) ${p - 14}%, rgba(255,255,255,0.85) ${p}%, rgba(255,255,255,0) ${p + 14}%)`,
            mixBlendMode: "screen",
          }}
        />
      )}
    </div>
  );
};

/** Estrela de brilho de 4 pontas. */
const Star: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
    <defs>
      <radialGradient id="glintCore">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.5" stopColor="#FFF6C8" stopOpacity={0.8} />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle r={26} fill="url(#glintCore)" />
    <path d="M0 -50 C 4 -8 8 -4 50 0 C 8 4 4 8 0 50 C -4 8 -8 4 -50 0 C -8 -4 -4 -8 0 -50 Z" fill="#FFFFFF" />
  </svg>
);

/** Reflexos cintilando em pontos de um elemento (coordenadas relativas ao pai). */
export const Glints: React.FC<{ at: number; points: { x: number; y: number; size?: number; delay?: number }[]; every?: number }> = ({
  at,
  points,
  every = 0,
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {points.map((pt, i) => {
        let d = frame - at - (pt.delay ?? i * 5);
        if (every && d > 0) d = d % every;
        if (d < 0 || d > 18) return null;
        const s = interpolate(d, [0, 7, 18], [0, 1, 0], clamp);
        const size = pt.size ?? 90;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: pt.x - size / 2,
              top: pt.y - size / 2,
              transform: `scale(${s}) rotate(${d * 4}deg)`,
              pointerEvents: "none",
            }}
          >
            <Star size={size} />
          </div>
        );
      })}
    </>
  );
};

/**
 * Raios amarelos arredondados (como os do selo "MEGA INAUGURAÇÃO") saindo
 * dos dois lados de um título. Centro em (0,0) do pai.
 */
export const SideRays: React.FC<{ at: number; spread?: number; length?: number; thickness?: number; color?: string }> = ({
  at,
  spread = 360,
  length = 90,
  thickness = 26,
  color = colors.yellow,
}) => {
  const frame = useCurrentFrame();
  const d = frame - at;
  if (d < 0) return null;
  const angles = [-38, -14, 10];
  return (
    <>
      {[-1, 1].map((side) =>
        angles.map((a, i) => {
          const k = interpolate(d - i * 2, [0, 9], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
          const ang = side === 1 ? a : 180 - a;
          const rad = (ang * Math.PI) / 180;
          const cx = Math.cos(rad) * (spread + 20 * k);
          const cy = Math.sin(rad) * (spread * 0.42);
          return (
            <div
              key={`${side}-${i}`}
              style={{
                position: "absolute",
                left: cx - (length * k) / 2,
                top: cy - thickness / 2,
                width: length * k,
                height: thickness,
                borderRadius: thickness,
                background: `linear-gradient(180deg, #FFF08A, ${color} 50%, #F5A400)`,
                boxShadow: "0 6px 0 rgba(150,90,0,0.55), 0 10px 18px rgba(0,0,0,0.3)",
                transform: `rotate(${ang}deg)`,
              }}
            />
          );
        }),
      )}
    </>
  );
};
