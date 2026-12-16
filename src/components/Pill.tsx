import React from "react";
import { colors, fonts, gradients } from "../theme";

/** Pílula com brilho interno, no padrão das etiquetas das artes ("Por apenas", "SÃO SOMENTE…"). */
export const Pill: React.FC<{
  text: string;
  size?: number;
  variant?: "gold" | "blue" | "white";
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ text, size = 48, variant = "gold", icon, style }) => {
  const bg = variant === "gold" ? gradients.pillGold : variant === "blue" ? gradients.pillBlue : "linear-gradient(180deg,#FFFFFF,#E4EAF8)";
  const color = variant === "blue" ? colors.white : colors.navy;
  const border = variant === "blue" ? colors.yellow : variant === "white" ? colors.blue : "#FFF6B8";
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size * 0.35,
        padding: `${size * 0.26}px ${size * 0.62}px ${size * 0.24}px`,
        borderRadius: size,
        background: bg,
        color,
        fontFamily: fonts.body,
        fontWeight: 800,
        fontStyle: "italic",
        fontSize: size,
        lineHeight: 1,
        letterSpacing: -0.5,
        border: `${Math.max(3, size * 0.08)}px solid ${border}`,
        boxShadow: `inset 0 ${size * 0.12}px 0 rgba(255,255,255,0.45), 0 ${size * 0.14}px 0 ${variant === "blue" ? colors.ink : "#C98200"}, 0 ${size * 0.35}px ${size * 0.6}px rgba(3,10,46,0.35)`,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {icon}
      {text}
    </div>
  );
};

/** Ícone de calendário das artes (quadrado amarelo com grade azul). */
export const CalendarIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    <rect x="1" y="1" width="38" height="38" rx="9" fill={colors.yellow} stroke={colors.navy} strokeWidth="2" />
    <rect x="8" y="10" width="24" height="22" rx="3" fill="none" stroke={colors.navy} strokeWidth="3" />
    <rect x="8" y="10" width="24" height="5" fill={colors.navy} />
    <rect x="13" y="6" width="3" height="7" rx="1.5" fill={colors.navy} />
    <rect x="24" y="6" width="3" height="7" rx="1.5" fill={colors.navy} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={12 + c * 6} y={18 + r * 4.5} width="4" height="3" fill={colors.navy} />))}
  </svg>
);
