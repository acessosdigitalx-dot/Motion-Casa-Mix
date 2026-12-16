import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { media, type Product } from "../config/campaign";
import { Explosion, Glints, ScreenFlash, ShineImage } from "../components/FX";
import { HeavyDrop } from "../components/HeavyDrop";
import { Pill } from "../components/Pill";
import { RisingSmoke } from "../components/Smoke";
import { Studio } from "../components/Studio";
import { pop, ramp } from "../lib/motion";
import { f } from "../lib/time";
import { colors, fonts } from "../theme";

/** Área do produto na tela. */
const BOX = { top: 545, width: 940, height: 640 };
/** Linha de base do card de preço (onde ele "pousa"). */
const PRICE_BASE = 1598;

/**
 * Cena de produto (frames relativos ao início da cena):
 * explosão + flash na entrada, produto real da arte, selo, nome e
 * o card de preço da arte ampliado caindo com impacto, flash e brilho.
 */
export const ProductScene: React.FC<{ product: Product; index: number }> = ({ product, index }) => {
  const frame = useCurrentFrame();
  const L = f(product.to) - f(product.from);
  const land = f(product.priceAt) - f(product.from);
  const light = product.theme === "light";
  const box = { ...BOX, ...product.imageBox };
  const ink = light ? colors.navy : colors.white;

  const prodIn = pop(frame, 0, 9, 150);
  const prodScale = interpolate(prodIn, [0, 1], [0.12, 1]) * (1 + frame * 0.00045);
  const float = Math.sin(frame / 30 + index) * 6;
  const nameIn = pop(frame, 5, 14, 180);
  const specIn = pop(frame, 12, 13, 200);
  const badgeIn = pop(frame, 15, 10, 180);
  const unitsIn = pop(frame, land + 12, 12, 200);
  const showUnits = L - land > 22;
  const pulse = frame > land + 24 ? 1 + 0.022 * Math.sin((frame - land - 24) / 7) : 1;
  const exitFade = ramp(frame, L - 4, L, 1, 0);

  return (
    <AbsoluteFill>
      <Studio theme={product.theme} />
      {!light && <RisingSmoke count={8} bottom={1350} rise={850} opacity={0.2} size={560} seed={`rs-${product.id}`} />}

      {/* sombra no piso */}
      <div
        style={{
          position: "absolute",
          left: 540 - 380,
          top: box.top + box.height - 40,
          width: 760,
          height: 90,
          borderRadius: "50%",
          background: `radial-gradient(closest-side, ${light ? "rgba(10,30,110,0.35)" : "rgba(0,0,0,0.6)"}, rgba(0,0,0,0))`,
          transform: `scale(${prodIn})`,
        }}
      />

      <Explosion at={0} x={540} y={box.top + box.height * 0.5} scale={1.15} sparks={40} fire={light ? "light" : true} seed={`ex-${product.id}`} />

      {/* produto */}
      <div
        style={{
          position: "absolute",
          left: 540 - box.width / 2,
          top: box.top,
          width: box.width,
          height: box.height,
          transform: `translateY(${float}px) scale(${prodScale})`,
          transformOrigin: "50% 60%",
          opacity: ramp(frame, 0, 3),
          filter: `drop-shadow(0 26px 28px ${light ? "rgba(10,30,110,0.35)" : "rgba(0,0,0,0.55)"})`,
        }}
      >
        <Img src={staticFile(product.image)} style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "50% 100%" }} />
      </div>

      {/* selo da arte */}
      {product.badge && (
        <div
          style={{
            position: "absolute",
            top: product.badge.top,
            [product.badge.side]: 34,
            width: product.badge.width,
            transform: `scale(${badgeIn}) rotate(${(1 - badgeIn) * (product.badge.side === "left" ? -30 : 30)}deg)`,
            filter: "drop-shadow(0 14px 18px rgba(3,10,46,0.35))",
          }}
        >
          <Img src={staticFile(product.badge.src)} style={{ width: "100%" }} />
        </div>
      )}

      {/* nome (padrão das artes: itálico com fios amarelos) */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 368, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            opacity: nameIn,
            transform: `translateX(${(1 - nameIn) * -260}px) skewX(${(1 - nameIn) * -20}deg)`,
          }}
        >
          <div style={{ width: 46 * nameIn, height: 6, borderRadius: 3, background: colors.yellow }} />
          <div
            style={{
              fontFamily: fonts.body,
              fontWeight: 800,
              fontStyle: "italic",
              fontSize: 62,
              letterSpacing: -1,
              color: ink,
              whiteSpace: "nowrap",
              textShadow: light ? "0 3px 0 rgba(255,255,255,0.9)" : "0 4px 0 rgba(3,10,46,0.7), 0 10px 24px rgba(0,0,0,0.4)",
            }}
          >
            {product.name}
          </div>
          <div style={{ width: 46 * nameIn, height: 6, borderRadius: 3, background: colors.yellow }} />
        </div>
        {product.spec && (
          <div style={{ marginTop: 14, transform: `scale(${specIn})` }}>
            <Pill text={product.spec} size={36} />
          </div>
        )}
      </div>

      {/* card de preço da arte, ampliado */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 1920 - PRICE_BASE, opacity: exitFade }}>
        <HeavyDrop land={land} seed={`p-${product.id}`} shadowWidth={product.priceCardWidth * 0.85} smokeWidth={900} darkSmoke={light} tilt={-5}>
          <div style={{ position: "relative", transform: `scale(${pulse})`, filter: "drop-shadow(0 22px 26px rgba(3,10,46,0.45))" }}>
            <ShineImage src={product.priceCard} width={product.priceCardWidth} at={land + 6} every={70} duration={22} />
            <Glints
              at={land + 4}
              every={60}
              points={[
                { x: product.priceCardWidth * 0.1, y: product.priceCardWidth * 0.12, size: 110 },
                { x: product.priceCardWidth * 0.92, y: product.priceCardWidth * 0.44, size: 90, delay: 9 },
              ]}
            />
          </div>
        </HeavyDrop>
      </div>
      <Explosion at={land} x={540} y={PRICE_BASE - 200} scale={0.7} rays={14} sparks={26} seed={`exp-${product.id}`} />

      {/* SÃO SOMENTE 100 UNIDADES */}
      {showUnits && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1622, display: "flex", justifyContent: "center" }}>
          <Img
            src={staticFile(media.unidades)}
            style={{
              width: 440,
              opacity: Math.min(1, unitsIn * 2),
              transform: `translateY(${(1 - unitsIn) * 60}px) scale(${0.6 + 0.4 * unitsIn})`,
              filter: "drop-shadow(0 10px 14px rgba(3,10,46,0.35))",
            }}
          />
        </div>
      )}

      <ScreenFlash at={0} peak={0.9} decay={10} />
      <ScreenFlash at={land} peak={0.35} decay={7} />
    </AbsoluteFill>
  );
};
