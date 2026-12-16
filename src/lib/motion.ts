import { Easing, interpolate, spring } from "remotion";
import { FPS } from "../config/campaign";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Queda pesada (bloco de pedra): acelera com gravidade, toca o chão em `land`,
 * achata no impacto, dá um quique curto e assenta.
 */
export const heavyDrop = (frame: number, land: number, opts?: { fall?: number; height?: number; tilt?: number }) => {
  const fall = opts?.fall ?? 16;
  const height = opts?.height ?? 1500;
  const tilt = opts?.tilt ?? -7;
  const d = frame - land; // <0 caindo, >=0 depois do impacto

  if (d < -fall) {
    return { visible: false, y: -height, rotZ: tilt, rotX: 30, sx: 1, sy: 1, shadow: 0, d };
  }
  if (d < 0) {
    const p = (d + fall) / fall; // 0..1
    const y = -height * (1 - p * p); // gravidade
    return {
      visible: true,
      y,
      rotZ: tilt * (1 - p),
      rotX: 30 * (1 - p),
      sx: 1 - 0.04 * (1 - p),
      sy: 1 + 0.08 * (1 - p), // levemente esticado pela velocidade
      shadow: p * p,
      d,
    };
  }
  // impacto: squash amortecido
  const squash = 0.16 * Math.exp(-d / 3.2) * Math.cos(d * 0.95);
  // quique curto
  const hopT = (d - 3) / 11;
  const hop = hopT > 0 && hopT < 1 ? Math.sin(Math.PI * hopT) * 26 : 0;
  return {
    visible: true,
    y: -hop,
    rotZ: 0,
    rotX: 0,
    sx: 1 + squash * 0.55,
    sy: 1 - squash,
    shadow: 1 - hop / 60,
    d,
  };
};

/** Tremor de câmera somando todos os impactos recentes. */
export const shakeAt = (frame: number, impacts: { frame: number; strength: number }[]) => {
  let x = 0;
  let y = 0;
  let r = 0;
  impacts.forEach((imp, i) => {
    const d = frame - imp.frame;
    if (d < 0 || d > 36) return;
    const amp = imp.strength * Math.exp(-d / 5.5);
    x += amp * Math.sin(d * 2.3 + i * 1.7);
    y += amp * 1.25 * Math.cos(d * 2.9 + i);
    r += (amp / 40) * Math.sin(d * 1.9 + i * 0.5);
  });
  return { x, y, r };
};

/** Entrada com "slam": vem grande e transparente, bate e assenta com mola. */
export const slam = (frame: number, at: number, opts?: { from?: number }) => {
  const s = spring({ frame: frame - at, fps: FPS, config: { damping: 13, stiffness: 260, mass: 0.7 } });
  const from = opts?.from ?? 1.7;
  return {
    scale: interpolate(s, [0, 1], [from, 1]),
    opacity: interpolate(frame - at, [0, 5], [0, 1], clamp),
  };
};

/** Mola genérica 0..1 a partir de `at`. */
export const pop = (frame: number, at: number, damping = 14, stiffness = 170) =>
  spring({ frame: frame - at, fps: FPS, config: { damping, stiffness, mass: 0.8 } });

/** Fade/slide simples. */
export const ramp = (frame: number, a: number, b: number, from = 0, to = 1, ease = Easing.out(Easing.cubic)) =>
  interpolate(frame, [a, b], [from, to], { ...clamp, easing: ease });
