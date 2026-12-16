import React from "react";
import { brand } from "../config/campaign";
import { colors, fonts, gradients } from "../theme";

const Instagram: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <rect x="1" y="1" width="46" height="46" rx="12" fill={colors.yellow} stroke="#FFF6B8" strokeWidth="2" />
    <rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke={colors.navy} strokeWidth="3.5" />
    <circle cx="24" cy="24" r="6.5" fill="none" stroke={colors.navy} strokeWidth="3.5" />
    <circle cx="32.5" cy="15.5" r="2.2" fill={colors.navy} />
  </svg>
);

const Pin: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size * 0.8} height={size} viewBox="0 0 40 50">
    <path d="M20 2 C 9 2 2 10 2 20 C 2 33 20 48 20 48 C 20 48 38 33 38 20 C 38 10 31 2 20 2 Z" fill={colors.yellow} stroke="#FFF6B8" strokeWidth="2" />
    <circle cx="20" cy="19" r="7" fill={colors.navy} />
  </svg>
);

/** Barra de serviço das artes: Instagram + endereço. */
export const InfoBar: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 22,
      padding: "18px 36px",
      borderRadius: 70,
      background: gradients.pillBlue,
      border: `5px solid ${colors.yellow}`,
      boxShadow: "inset 0 6px 0 rgba(255,255,255,0.25), 0 10px 0 #C98200, 0 20px 36px rgba(3,10,46,0.4)",
      fontFamily: fonts.body,
      color: colors.white,
      ...style,
    }}
  >
    <Instagram size={64} />
    <div style={{ fontWeight: 700, fontSize: 38, letterSpacing: -0.5 }}>{brand.instagram}</div>
    <div style={{ width: 3, height: 64, background: "rgba(255,255,255,0.65)", margin: "0 6px" }} />
    <Pin size={60} />
    <div style={{ fontWeight: 700, fontStyle: "italic", fontSize: 30, lineHeight: 1.15 }}>
      {brand.address}
      <br />
      {brand.address2}
    </div>
  </div>
);
