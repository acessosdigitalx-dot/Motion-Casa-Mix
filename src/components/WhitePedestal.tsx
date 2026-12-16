import React from "react";
import { colors } from "../theme";

/**
 * Pedestal branco (cilindro baixo) onde o produto fica apoiado.
 * `x`, `y` = centro do tampo (onde a base do produto encosta).
 */
export const WhitePedestal: React.FC<{
  x: number;
  y: number;
  width?: number;
  cap?: number;
  body?: number;
  light?: boolean;
  style?: React.CSSProperties;
}> = ({ x, y, width = 620, cap = 64, body = 62, light = false, style }) => {
  const left = x - width / 2;
  const top = y - cap / 2;
  return (
    <div style={{ position: "absolute", left, top, width, height: cap + body + cap / 2, ...style }}>
      {/* sombra no piso */}
      <div
        style={{
          position: "absolute",
          left: -width * 0.12,
          width: width * 1.24,
          top: cap / 2 + body - 10,
          height: cap * 1.4,
          borderRadius: "50%",
          background: `radial-gradient(closest-side, ${light ? "rgba(10,30,110,0.38)" : "rgba(0,0,0,0.6)"}, rgba(0,0,0,0))`,
        }}
      />
      {/* corpo */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: cap / 2,
          width,
          height: body + cap / 2,
          borderRadius: `0 0 50% 50% / 0 0 ${cap / 2}px ${cap / 2}px`,
          background: "linear-gradient(90deg, #B9C4DA 0%, #E6EBF5 18%, #FFFFFF 42%, #F3F6FB 62%, #D3DBEA 84%, #A9B6D0 100%)",
          boxShadow: light ? "0 18px 30px rgba(10,30,110,0.22)" : "0 18px 30px rgba(0,0,0,0.45)",
        }}
      >
        {/* reflexo vertical suave */}
        <div
          style={{
            position: "absolute",
            left: "30%",
            width: "9%",
            top: 0,
            bottom: 0,
            background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.9), rgba(255,255,255,0))",
          }}
        />
        {/* frisos */}
        <div style={{ position: "absolute", left: 0, right: 0, top: body * 0.34, height: 2, background: "rgba(150,165,195,0.45)" }} />
      </div>
      {/* fio dourado da borda */}
      <div
        style={{
          position: "absolute",
          left: -2,
          top: 2,
          width: width + 4,
          height: cap + 2,
          borderRadius: "50%",
          background: `linear-gradient(90deg, ${colors.yellowDeep}, ${colors.yellowLight} 45%, ${colors.yellow} 70%, ${colors.yellowDeep})`,
        }}
      />
      {/* tampo */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width,
          height: cap,
          borderRadius: "50%",
          background: "radial-gradient(70% 80% at 48% 38%, #FFFFFF 0%, #F6F8FC 45%, #E3E8F2 80%, #CDD5E5 100%)",
          boxShadow: "inset 0 -3px 6px rgba(120,135,170,0.35), inset 0 3px 4px rgba(255,255,255,0.9)",
        }}
      />
      {/* sombra de contato do produto no tampo */}
      <div
        style={{
          position: "absolute",
          left: width * 0.18,
          width: width * 0.64,
          top: cap * 0.22,
          height: cap * 0.62,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(20,30,70,0.32), rgba(20,30,70,0))",
        }}
      />
    </div>
  );
};
