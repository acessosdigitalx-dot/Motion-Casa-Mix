import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { media, products, scenes, type Product } from "../config/campaign";
import { Background } from "../components/Background";
import { Explosion, ScreenFlash, SideRays } from "../components/FX";
import { Text3D } from "../components/Text3D";
import { pop, slam } from "../lib/motion";
import { f } from "../lib/time";
import { colors, gradients } from "../theme";

/**
 * Gôndola de loja: fundo perfurado, colunas metálicas, prateleiras brancas com
 * trilho de preço amarelo e LED. Ajuste posição/tamanho aqui.
 */
const G = {
  left: 22,
  width: 600,
  header: 572, // topo da placa com a logo
  boards: [1000, 1372, 1744], // topo (superfície) de cada prateleira
};
const POST = 34; // largura das colunas
const LIP = 18; // profundidade visível da superfície
const FRONT = 46; // altura da frente (trilho de preço)

const SHELF_SURFACE = "linear-gradient(180deg, #CFD8EC 0%, #F4F7FD 70%, #FFFFFF 100%)";
const METAL = `linear-gradient(90deg, #0A1E86 0%, #2A57F2 28%, #9DB6FF 42%, #2F5CF5 56%, #10299E 100%)`;

const Board: React.FC<{ y: number }> = ({ y }) => (
  <>
    {/* luz do LED caindo no fundo abaixo da prateleira */}
    <div
      style={{
        position: "absolute",
        left: POST,
        right: POST,
        top: y + FRONT - 4,
        height: 170,
        background: "linear-gradient(180deg, rgba(255,246,200,0.55) 0%, rgba(255,230,140,0.18) 35%, rgba(255,230,140,0) 100%)",
      }}
    />
    {/* superfície (perspectiva) */}
    <div
      style={{
        position: "absolute",
        left: POST - 6,
        right: POST - 6,
        top: y - LIP,
        height: LIP,
        background: SHELF_SURFACE,
        clipPath: "polygon(3% 0, 97% 0, 100% 100%, 0 100%)",
      }}
    />
    {/* frente da prateleira com trilho de preço */}
    <div
      style={{
        position: "absolute",
        left: POST - 10,
        right: POST - 10,
        top: y,
        height: FRONT,
        borderRadius: 6,
        background: "linear-gradient(180deg, #FFFFFF 0%, #DDE4F3 45%, #AEBBD8 100%)",
        boxShadow: "0 14px 22px rgba(0,0,0,0.45)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 7,
          height: 26,
          background: `linear-gradient(180deg, ${colors.yellowLight} 0%, ${colors.yellow} 45%, ${colors.yellowDeep} 100%)`,
          boxShadow: "inset 0 2px 0 rgba(255,255,255,0.7), inset 0 -2px 0 rgba(150,90,0,0.4)",
        }}
      />
      {/* etiquetas de preço */}
      {[0.12, 0.42, 0.72].map((p) => (
        <div
          key={p}
          style={{
            position: "absolute",
            left: `${p * 100}%`,
            top: 10,
            width: 74,
            height: 20,
            borderRadius: 3,
            background: "#FFFFFF",
            boxShadow: "0 1px 2px rgba(0,0,0,0.25)",
            borderLeft: `10px solid ${colors.blue}`,
          }}
        />
      ))}
      {/* reflexo do acrílico */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 40%)" }} />
    </div>
    {/* LED sob a prateleira */}
    <div
      style={{
        position: "absolute",
        left: POST + 8,
        right: POST + 8,
        top: y + FRONT - 3,
        height: 5,
        borderRadius: 3,
        background: "#FFFBE6",
        boxShadow: `0 0 8px #FFF3A0, 0 0 22px ${colors.yellow}`,
      }}
    />
  </>
);

const Gondola: React.FC = () => {
  const bottom = G.boards[G.boards.length - 1] + FRONT + 26;
  const height = bottom - G.header;
  const at = (y: number) => y - G.header;
  return (
    <div style={{ position: "absolute", left: G.left, top: G.header, width: G.width, height }}>
      {/* halo de destaque atrás da gôndola */}
      <div
        style={{
          position: "absolute",
          inset: -30,
          borderRadius: 40,
          boxShadow: "0 0 90px 20px rgba(255,210,31,0.28), 0 0 220px 40px rgba(80,140,255,0.35)",
        }}
      />
      {/* fundo perfurado */}
      <div
        style={{
          position: "absolute",
          left: POST - 2,
          right: POST - 2,
          top: 70,
          bottom: 20,
          background: `radial-gradient(circle, rgba(2,8,40,0.55) 2.6px, rgba(0,0,0,0) 3.4px) 0 0 / 26px 26px, linear-gradient(180deg, #1D3FCB 0%, #142FA8 50%, #0E2386 100%)`,
          boxShadow: "inset 0 26px 30px rgba(0,0,0,0.45), inset 14px 0 24px rgba(0,0,0,0.35), inset -14px 0 24px rgba(0,0,0,0.35)",
        }}
      />
      {/* sombra de cada prateleira no fundo (profundidade) */}
      {G.boards.slice(0, -1).map((y) => (
        <div
          key={`sh-${y}`}
          style={{
            position: "absolute",
            left: POST,
            right: POST,
            top: at(y) - LIP - 34,
            height: 34,
            background: "linear-gradient(0deg, rgba(0,0,0,0.35), rgba(0,0,0,0))",
          }}
        />
      ))}
      {/* colunas metálicas com furação */}
      {[0, G.width - POST].map((x) => (
        <div
          key={x}
          style={{
            position: "absolute",
            left: x,
            top: 40,
            width: POST,
            bottom: 0,
            borderRadius: 6,
            background: METAL,
            boxShadow: "0 12px 24px rgba(0,0,0,0.5)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: POST / 2 - 4,
              top: 50,
              bottom: 40,
              width: 8,
              background: "repeating-linear-gradient(180deg, rgba(3,10,46,0.75) 0 12px, rgba(0,0,0,0) 12px 26px)",
              borderRadius: 2,
            }}
          />
        </div>
      ))}
      {/* base / rodapé */}
      <div
        style={{
          position: "absolute",
          left: -6,
          right: -6,
          bottom: 0,
          height: 30,
          borderRadius: 6,
          background: `linear-gradient(180deg, ${colors.navy}, ${colors.ink})`,
          boxShadow: "0 18px 30px rgba(0,0,0,0.6)",
        }}
      />
      {G.boards.map((y) => (
        <Board key={y} y={at(y)} />
      ))}
      {/* placa superior com a logo */}
      <div
        style={{
          position: "absolute",
          left: -14,
          right: -14,
          top: 0,
          height: 124,
          borderRadius: 16,
          background: `linear-gradient(180deg, ${colors.royal} 0%, ${colors.blue} 55%, ${colors.navy} 100%)`,
          border: `5px solid ${colors.yellow}`,
          boxShadow: `inset 0 6px 0 rgba(255,255,255,0.25), 0 0 26px rgba(255,210,31,0.55), 0 14px 26px rgba(0,0,0,0.5)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img src={staticFile(media.logo)} style={{ height: 108, filter: "drop-shadow(0 3px 4px rgba(0,0,0,0.4))" }} />
      </div>
    </div>
  );
};

/** Pedestal cilíndrico (dois degraus) do ventilador. */
const Pedestal: React.FC<{ x: number; top: number; width: number; height: number }> = ({ x, top, width, height }) => {
  const cap = 64;
  const side = `linear-gradient(90deg, ${colors.ink} 0%, ${colors.blue} 25%, #5B82FF 42%, ${colors.royal} 60%, ${colors.navy} 100%)`;
  return (
    <div style={{ position: "absolute", left: x - width / 2, top, width, height: height + cap }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: cap / 2,
          width,
          height,
          borderRadius: `0 0 50% 50% / 0 0 ${cap / 2}px ${cap / 2}px`,
          background: side,
          boxShadow: "0 30px 40px rgba(0,0,0,0.6)",
        }}
      />
      {/* faixa amarela com LED */}
      <div
        style={{
          position: "absolute",
          left: 0,
          width,
          top: cap / 2 + height * 0.18,
          height: 30,
          background: `linear-gradient(90deg, #B37400 0%, ${colors.yellow} 30%, ${colors.yellowLight} 45%, ${colors.yellow} 62%, #B37400 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 20,
          right: 20,
          top: cap / 2 + height * 0.7,
          height: 5,
          borderRadius: 3,
          background: "#FFFBE6",
          boxShadow: `0 0 10px #FFF3A0, 0 0 24px ${colors.yellow}`,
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
          background: "radial-gradient(70% 70% at 45% 35%, #FFFFFF 0%, #E6ECF8 45%, #B9C6E2 100%)",
          boxShadow: `0 0 0 5px ${colors.yellow}, 0 0 30px rgba(255,210,31,0.6)`,
        }}
      />
    </div>
  );
};

type Slot = { id: string; x: number; bottom: number; h: number; at: number; shadow: number };

const b = (i: number) => G.boards[i] - LIP / 2;
/** Posições dos produtos (x = centro, bottom = onde pousa, h = altura). */
const SLOTS: Slot[] = [
  { id: "chaleira", x: G.left + 175, bottom: b(0), h: 262, at: 3, shadow: 220 },
  { id: "jarra", x: G.left + 445, bottom: b(0), h: 288, at: 6, shadow: 150 },
  { id: "panela", x: G.left + G.width / 2, bottom: b(1), h: 290, at: 9, shadow: 330 },
  { id: "tacas", x: G.left + G.width / 2, bottom: b(2), h: 270, at: 12, shadow: 460 },
];
const FAN = { x: 836, pedTop: 1620, pedWidth: 420, pedHeight: 130, h: 900, at: 12 };

const ContactShadow: React.FC<{ x: number; y: number; w: number; k: number }> = ({ x, y, w, k }) => (
  <div
    style={{
      position: "absolute",
      left: x - w / 2,
      top: y - 10,
      width: w,
      height: 20,
      borderRadius: "50%",
      background: "radial-gradient(closest-side, rgba(0,0,0,0.55), rgba(0,0,0,0))",
      opacity: k,
    }}
  />
);

const ProductImg: React.FC<{ product: Product; x: number; bottom: number; h: number; at: number; shadow: number }> = ({
  product,
  x,
  bottom,
  h,
  at,
  shadow,
}) => {
  const frame = useCurrentFrame();
  const k = pop(frame, at, 11, 210);
  const vis = Math.min(1, Math.max(0, (frame - at) / 3));
  return (
    <>
      <ContactShadow x={x} y={bottom} w={shadow} k={vis * Math.min(1, k)} />
      <div
        style={{
          position: "absolute",
          left: x - 400,
          width: 800,
          top: bottom - h,
          height: h,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          transform: `translateY(${(1 - k) * -280}px) scale(${0.85 + 0.15 * k})`,
          transformOrigin: "50% 100%",
          opacity: vis,
        }}
      >
        <Img src={staticFile(product.image)} style={{ height: h, filter: "drop-shadow(0 10px 10px rgba(0,0,0,0.35))" }} />
      </div>
    </>
  );
};

/** 19,4–20,65 s · "E muito mais!" — produtos na gôndola, ventilador no pedestal. */
export const MuitoMaisScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.muitoMais;
  const at = f(s.at) - f(s.from);
  const t = slam(frame, at, { from: 2.2 });
  const shelfIn = pop(frame, 0, 14, 160);
  const pedIn = pop(frame, 4, 14, 160);
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));
  const fan = byId["ventilador"];

  return (
    <AbsoluteFill>
      <Background floorY={1790} />
      {/* sombra no piso */}
      <div
        style={{
          position: "absolute",
          left: -40,
          right: -40,
          top: 1770,
          height: 120,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(0,0,0,0.6), rgba(0,0,0,0))",
        }}
      />

      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - shelfIn) * 600}px)`, opacity: Math.min(1, shelfIn * 2) }}>
        <Gondola />
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - pedIn) * 600}px)`, opacity: Math.min(1, pedIn * 2) }}>
        <Pedestal x={FAN.x} top={FAN.pedTop} width={FAN.pedWidth} height={FAN.pedHeight} />
      </div>

      {SLOTS.map((slot) => {
        const p = byId[slot.id];
        return p ? <ProductImg key={slot.id} product={p} {...slot} /> : null;
      })}
      {fan && <ProductImg product={fan} x={FAN.x} bottom={FAN.pedTop + 36} h={FAN.h} at={FAN.at} shadow={300} />}

      {[...SLOTS, { id: "ventilador", x: FAN.x, bottom: FAN.pedTop + 36, at: FAN.at }].map((slot) => (
        <Explosion key={`ex-${slot.id}`} at={slot.at + 5} x={slot.x} y={slot.bottom - 20} scale={0.28} rays={8} sparks={12} seed={`mm-${slot.id}`} />
      ))}

      <div style={{ position: "absolute", left: 540, top: 330 }}>
        <SideRays at={at + 4} spread={420} length={90} thickness={24} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: t.opacity, transform: `scale(${t.scale})` }}>
          <Text3D text={"E MUITO\nMAIS!"} size={180} face={gradients.gold} depth={26} lineHeight={1.02} />
        </div>
      </div>
      <ScreenFlash at={at} peak={0.45} decay={8} />
    </AbsoluteFill>
  );
};
