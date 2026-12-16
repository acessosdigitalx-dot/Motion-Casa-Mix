import React from "react";
import { colors, fonts, gradients } from "../theme";

type Props = {
  text: string;
  size: number;
  /** Gradiente/cor da face frontal. */
  face?: string;
  /** Cor da lateral (extrusão), da frente para o fundo. */
  side?: [string, string];
  /** Profundidade da extrusão em px. */
  depth?: number;
  /** Direção da extrusão (unitária aproximada). */
  dir?: [number, number];
  outline?: number;
  outlineColor?: string;
  font?: string;
  letterSpacing?: number;
  lineHeight?: number;
  weight?: number;
  italic?: boolean;
  shadow?: boolean;
  style?: React.CSSProperties;
};

const PAD_TOP = 0.22;
const PAD_X = 0.12;
const PAD_BOTTOM = 0.08;

const hexToRgb = (hex: string) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const mix = (a: string, b: string, t: number) => {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const c = (x: number, y: number) => Math.round(x + (y - x) * t);
  return `rgb(${c(r1, r2)},${c(g1, g2)},${c(b1, b2)})`;
};

/**
 * Tipografia com volume: camada de extrusão (text-shadow empilhado, com sombreamento
 * da frente para o fundo) + face frontal com gradiente + contorno.
 */
export const Text3D: React.FC<Props> = ({
  text,
  size,
  face = gradients.white,
  side = [colors.blue, colors.ink],
  depth = 18,
  dir = [0.2, 1],
  outline = 0,
  outlineColor = colors.navy,
  font = fonts.display,
  letterSpacing = -1,
  lineHeight = 1,
  weight = 900,
  italic = true,
  shadow = true,
  style,
}) => {
  const step = 1.5;
  const layers: string[] = [];
  for (let i = step; i <= depth; i += step) {
    layers.push(`${(dir[0] * i).toFixed(1)}px ${(dir[1] * i).toFixed(1)}px 0 ${mix(side[0], side[1], i / depth)}`);
  }
  if (shadow) {
    layers.push(`${(dir[0] * depth + 8).toFixed(0)}px ${(dir[1] * depth + 22).toFixed(0)}px 26px rgba(0,0,0,0.55)`);
  }
  const base: React.CSSProperties = {
    fontFamily: font,
    fontWeight: weight,
    fontStyle: italic ? "italic" : "normal",
    fontSize: size,
    lineHeight,
    letterSpacing,
    whiteSpace: "pre",
    textAlign: "center",
    textTransform: "uppercase",
    // folga para acentos (Ã, Á, Ê) e contornos não serem cortados pelo background-clip
    padding: `${PAD_TOP}em ${PAD_X}em ${PAD_BOTTOM}em`,
  };
  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        margin: `${-PAD_TOP * size}px ${-PAD_X * size}px ${-PAD_BOTTOM * size}px`,
        ...style,
      }}
    >
      <div
        aria-hidden
        style={{
          ...base,
          color: side[0],
          textShadow: layers.join(","),
          WebkitTextStroke: outline ? `${outline * 2}px ${outlineColor}` : undefined,
        }}
      >
        {text}
      </div>
      <div
        style={{
          ...base,
          position: "absolute",
          inset: 0,
          backgroundImage: face,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {text}
      </div>
    </div>
  );
};
