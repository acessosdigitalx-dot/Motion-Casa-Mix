import React from "react";
import { colors, fonts } from "../theme";

export const Pill: React.FC<{
  text: string;
  size?: number;
  bg?: string;
  color?: string;
  border?: string;
  style?: React.CSSProperties;
}> = ({ text, size = 48, bg = colors.yellow, color = colors.navy, border, style }) => (
  <div
    style={{
      display: "inline-block",
      padding: `${size * 0.28}px ${size * 0.7}px ${size * 0.22}px`,
      borderRadius: size,
      background: bg,
      color,
      fontFamily: fonts.body,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1,
      letterSpacing: size * 0.04,
      border: border ? `5px solid ${border}` : undefined,
      boxShadow: "0 8px 0 rgba(3,7,34,0.6), 0 18px 30px rgba(0,0,0,0.45)",
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {text}
  </div>
);
