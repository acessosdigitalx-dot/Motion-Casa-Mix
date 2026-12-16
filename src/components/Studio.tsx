import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { colors } from "../theme";
import { Background } from "./Background";

type Pt = [number, number];
const bez = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};

/** Faixa curva que afina nas pontas, gerada a partir de uma curva de Bézier. */
const bandPath = (c: [Pt, Pt, Pt, Pt], width: number) => {
  const n = 48;
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const [x, y] = bez(...c, t);
    const [x2, y2] = bez(...c, Math.min(1, t + 0.01));
    const [x1, y1] = bez(...c, Math.max(0, t - 0.01));
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const w = (width / 2) * Math.pow(Math.sin(Math.PI * t), 0.7);
    left.push([x - (dy / len) * w, y + (dx / len) * w]);
    right.push([x + (dy / len) * w, y - (dx / len) * w]);
  }
  const pts = [...left, ...right.reverse()];
  return "M " + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L ") + " Z";
};

/** Fita amarela com verso azul (como as faixas laterais das artes). */
const Ribbon: React.FC<{ c: [Pt, Pt, Pt, Pt]; width: number; shift: number }> = ({ c, width, shift }) => (
  <g transform={`translate(${shift} 0)`}>
    <path d={bandPath(c, width)} fill="url(#ribbonBlue)" transform="translate(6 24)" />
    <path d={bandPath(c, width)} fill="url(#ribbonGold)" />
    <path d={bandPath(c, width * 0.22)} fill="rgba(255,255,255,0.55)" transform="translate(-4 -14)" />
  </g>
);

/** Estúdio claro das artes (panela, jarra, ventilador): fundo branco, luz suave e fitas amarelas. */
export const LightStudio: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 70) * 14;
  return (
    <AbsoluteFill style={{ background: colors.paper, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(90% 60% at 50% 42%, #FFFFFF 0%, #F4F7FD 45%, #DCE4F4 85%, #C9D4EC 100%)",
        }}
      />
      {/* tecido de fundo: faixas de luz diagonais */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(115deg, rgba(255,255,255,0) 20%, rgba(255,255,255,0.75) 32%, rgba(255,255,255,0) 44%), linear-gradient(65deg, rgba(255,255,255,0) 55%, rgba(255,255,255,0.6) 66%, rgba(255,255,255,0) 78%)",
          transform: `translateX(${drift}px)`,
        }}
      />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="ribbonGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFF3A0" />
            <stop offset="0.45" stopColor={colors.yellow} />
            <stop offset="1" stopColor={colors.yellowDeep} />
          </linearGradient>
          <linearGradient id="ribbonBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={colors.navy} />
            <stop offset="1" stopColor={colors.royal} />
          </linearGradient>
        </defs>
        <g style={{ filter: "blur(1.5px)" }}>
          <Ribbon c={[[-260, 640], [180, 720], [260, 980], [-200, 1240]]} width={120} shift={drift * 0.6} />
          <Ribbon c={[[1340, 900], [900, 980], [860, 1260], [1300, 1480]]} width={130} shift={-drift * 0.6} />
        </g>
      </svg>
      {/* piso */}
      <div
        style={{
          position: "absolute",
          left: -100,
          right: -100,
          top: 1180,
          bottom: 0,
          background: "linear-gradient(180deg, rgba(220,228,244,0) 0%, rgba(205,215,238,0.85) 30%, #C3CEE8 100%)",
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(140% 90% at 50% 45%, rgba(0,0,0,0) 60%, rgba(10,30,110,0.22) 100%)" }} />
    </AbsoluteFill>
  );
};

/** Estúdio azul das artes (chaleira, taças). */
export const BlueStudio: React.FC<{ floorY?: number }> = ({ floorY = 1180 }) => <Background floorY={floorY} />;

export const Studio: React.FC<{ theme: "light" | "blue"; floorY?: number }> = ({ theme, floorY }) =>
  theme === "light" ? <LightStudio /> : <BlueStudio floorY={floorY} />;
