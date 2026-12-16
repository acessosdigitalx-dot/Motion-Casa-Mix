import React from "react";
import { colors, fonts, gradients } from "../theme";
import { Text3D } from "./Text3D";

/**
 * Placa robusta de preço: face amarela com moldura azul, espessura extrudada
 * (box-shadow empilhado), brilho superior e número em relevo.
 * Use `scale` para versões menores.
 */
export const PriceBlock: React.FC<{ price: number; cents?: string; scale?: number; currency?: string }> = ({
  price,
  cents = ",00",
  scale = 1,
  currency = "R$",
}) => {
  const thickness: string[] = [];
  // espessura da placa: azul royal (visível sobre o fundo escuro) escurecendo para baixo
  const n = 16;
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const c = (a: number, b: number) => Math.round(a + (b - a) * t);
    thickness.push(`0 ${i * 3}px 0 rgb(${c(52, 10)},${c(92, 26)},${c(255, 120)})`);
  }
  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "50% 100%" }}>
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "flex-start",
          padding: "26px 46px 18px 40px",
          borderRadius: 44,
          border: `10px solid ${colors.blue}`,
          background: "linear-gradient(180deg, #FFF4A8 0%, #FFD83F 20%, #FFC61A 55%, #F2A100 100%)",
          boxShadow: [
            "inset 0 9px 0 rgba(255,255,255,0.65)",
            "inset 0 -16px 0 rgba(176,96,0,0.35)",
            ...thickness,
            "0 80px 60px rgba(0,0,0,0.55)",
          ].join(","),
        }}
      >
        {/* brilho */}
        <div
          style={{
            position: "absolute",
            left: 18,
            right: 18,
            top: 10,
            height: "36%",
            borderRadius: 30,
            background: "linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0))",
          }}
        />
        <div
          style={{
            fontFamily: fonts.block,
            fontSize: 78,
            color: colors.blue,
            marginTop: 34,
            marginRight: 10,
            lineHeight: 1,
            position: "relative",
          }}
        >
          {currency}
        </div>
        <Text3D
          text={String(price)}
          size={270}
          font={fonts.block}
          face={gradients.blueInk}
          side={[colors.navy, colors.ink]}
          depth={10}
          dir={[0.25, 1]}
          letterSpacing={-10}
          lineHeight={1}
          shadow={false}
        />
        <div
          style={{
            fontFamily: fonts.block,
            fontSize: 84,
            color: colors.blue,
            marginTop: 30,
            marginLeft: 6,
            lineHeight: 1,
            position: "relative",
          }}
        >
          {cents}
        </div>
      </div>
    </div>
  );
};
