import React from "react";
import { Img, staticFile } from "remotion";
import { media } from "../config/campaign";
import { colors, fonts } from "../theme";

/**
 * Letreiro Casa Mix recriado em vetor (casinha + CASAMIX + UTILIDADES).
 * Se `media.logoImage` estiver definido em campaign.ts, usa o PNG oficial.
 */
export const Logo: React.FC<{ width?: number }> = ({ width = 760 }) => {
  if (media.logoImage) {
    return <Img src={staticFile(media.logoImage)} style={{ width }} />;
  }
  return (
    <svg viewBox="0 0 900 540" width={width} height={(width * 540) / 900} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="logoGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={colors.yellowLight} />
          <stop offset="0.5" stopColor={colors.yellow} />
          <stop offset="1" stopColor={colors.yellowDeep} />
        </linearGradient>
      </defs>
      {/* casinha */}
      <g transform="translate(450 150)" strokeLinejoin="round" strokeLinecap="round">
        <path d="M -128 8 L 0 -112 L 128 8 L 104 8 L 104 112 L -104 112 L -104 8 Z" fill={colors.ink} transform="translate(0 12)" />
        <path
          d="M -128 8 L 0 -112 L 58 -58 L 58 -96 L 92 -96 L 92 -26 L 128 8 L 104 8 L 104 112 L -104 112 L -104 8 Z"
          fill="url(#logoGold)"
          stroke={colors.navy}
          strokeWidth={16}
        />
        {/* utensílios */}
        <g fill={colors.navy}>
          <rect x={-70} y={-6} width={16} height={100} rx={8} />
          <rect x={-82} y={-30} width={6} height={40} rx={3} />
          <rect x={-65} y={-30} width={6} height={40} rx={3} />
          <rect x={-48} y={-30} width={6} height={40} rx={3} />
          <ellipse cx={-14} cy={-6} rx={20} ry={30} />
          <rect x={-21} y={14} width={14} height={80} rx={7} />
          <path d="M 22 30 h 64 v 18 a 32 32 0 0 1 -64 0 Z" />
          <rect x={44} y={72} width={20} height={22} rx={4} />
        </g>
      </g>
      {/* CASAMIX */}
      <g fontFamily={fonts.round} fontWeight={700} fontSize={176} textAnchor="middle" letterSpacing={2}>
        <text x={450} y={418} fill={colors.ink} stroke={colors.ink} strokeWidth={34} strokeLinejoin="round">
          CASAMIX
        </text>
        <text
          x={450}
          y={404}
          fill="url(#logoGold)"
          stroke={colors.navy}
          strokeWidth={26}
          strokeLinejoin="round"
          style={{ paintOrder: "stroke fill" }}
        >
          CASAMIX
        </text>
      </g>
      {/* UTILIDADES */}
      <rect x={90} y={448} width={720} height={74} rx={37} fill={colors.navy} />
      <rect x={120} y={482} width={120} height={8} rx={4} fill={colors.yellow} />
      <rect x={660} y={482} width={120} height={8} rx={4} fill={colors.yellow} />
      <text
        x={450}
        y={503}
        textAnchor="middle"
        fontFamily={fonts.body}
        fontWeight={900}
        fontSize={44}
        letterSpacing={9}
        fill={colors.yellow}
      >
        UTILIDADES
      </text>
    </svg>
  );
};
