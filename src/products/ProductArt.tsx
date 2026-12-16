import React from "react";
import type { ProductArtKind } from "../config/campaign";

/**
 * Ilustrações vetoriais provisórias dos produtos (viewBox 600x600).
 * São substituídas automaticamente pela foto quando `image` é definido em campaign.ts.
 */

const Steel: React.FC<{ id: string; dark?: boolean }> = ({ id, dark }) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor={dark ? "#5b6170" : "#8a909e"} />
    <stop offset="0.18" stopColor="#e9edf5" />
    <stop offset="0.32" stopColor="#ffffff" />
    <stop offset="0.5" stopColor="#b9c0cc" />
    <stop offset="0.78" stopColor="#7d8494" />
    <stop offset="0.9" stopColor="#d6dbe4" />
    <stop offset="1" stopColor="#6c7282" />
  </linearGradient>
);

const Black: React.FC<{ id: string }> = ({ id }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#4a4f5c" />
    <stop offset="0.35" stopColor="#1d2029" />
    <stop offset="1" stopColor="#08090d" />
  </linearGradient>
);

const Panela: React.FC = () => (
  <svg viewBox="0 0 600 600" width="100%" height="100%">
    <defs>
      <Steel id="pn-steel" />
      <Steel id="pn-steel2" dark />
      <Black id="pn-black" />
    </defs>
    {/* cabo longo (corpo) */}
    <rect x={430} y={330} width={160} height={34} rx={17} fill="url(#pn-black)" />
    {/* alça curta */}
    <rect x={28} y={338} width={92} height={30} rx={15} fill="url(#pn-black)" />
    {/* corpo */}
    <path d="M 110 300 L 490 300 L 480 500 Q 478 530 446 532 L 154 532 Q 122 530 120 500 Z" fill="url(#pn-steel)" />
    <ellipse cx={300} cy={532} rx={146} ry={14} fill="#4d5361" opacity={0.6} />
    <rect x={110} y={296} width={380} height={18} rx={6} fill="url(#pn-steel2)" />
    {/* tampa */}
    <path d="M 118 300 Q 130 200 300 188 Q 470 200 482 300 Z" fill="url(#pn-steel)" />
    <path d="M 160 286 Q 175 222 300 214" stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
    {/* cabo da tampa */}
    <path d="M 330 218 L 560 250 Q 584 254 580 276 Q 576 292 556 290 L 330 262 Z" fill="url(#pn-black)" />
    {/* válvula */}
    <rect x={268} y={150} width={64} height={46} rx={10} fill="url(#pn-black)" />
    <rect x={286} y={124} width={28} height={34} rx={8} fill="#2b2f3a" />
    <circle cx={238} cy={208} r={12} fill="#d8262f" />
    {/* reflexo */}
    <rect x={150} y={330} width={26} height={170} rx={13} fill="#ffffff" opacity={0.55} />
  </svg>
);

const Jarra: React.FC = () => (
  <svg viewBox="0 0 600 600" width="100%" height="100%">
    <defs>
      <linearGradient id="jr-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity={0.55} />
        <stop offset="0.25" stopColor="#ffffff" stopOpacity={0.12} />
        <stop offset="0.7" stopColor="#ffffff" stopOpacity={0.08} />
        <stop offset="1" stopColor="#ffffff" stopOpacity={0.45} />
      </linearGradient>
      <linearGradient id="jr-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fd8ff" stopOpacity={0.75} />
        <stop offset="1" stopColor="#2f7fe0" stopOpacity={0.75} />
      </linearGradient>
      <Steel id="jr-steel" />
    </defs>
    {/* jarra */}
    <path d="M 220 520 L 196 230 Q 194 170 240 140 L 236 108 L 372 108 L 410 92 L 392 140 Q 430 170 428 230 L 404 520 Z" fill="url(#jr-glass)" stroke="#ffffff" strokeWidth={6} strokeOpacity={0.9} strokeLinejoin="round" />
    <path d="M 214 300 L 410 300 L 404 520 L 220 520 Z" fill="url(#jr-water)" />
    <ellipse cx={312} cy={300} rx={98} ry={12} fill="#c8eeff" opacity={0.8} />
    <path d="M 424 196 Q 520 210 512 320 Q 506 410 414 430" stroke="#ffffff" strokeOpacity={0.85} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M 424 196 Q 520 210 512 320 Q 506 410 414 430" stroke="#9fdcff" strokeOpacity={0.35} strokeWidth={10} fill="none" strokeLinecap="round" />
    <rect x={226} y={170} width={16} height={320} rx={8} fill="#ffffff" opacity={0.55} />
    <ellipse cx={312} cy={520} rx={92} ry={12} fill="#ffffff" opacity={0.5} />
    {/* talheres */}
    <g transform="translate(96 330) rotate(-14)">
      <rect x={-10} y={40} width={20} height={190} rx={10} fill="url(#jr-steel)" />
      <rect x={-22} y={-40} width={8} height={70} rx={4} fill="url(#jr-steel)" />
      <rect x={-8} y={-40} width={8} height={70} rx={4} fill="url(#jr-steel)" />
      <rect x={6} y={-40} width={8} height={70} rx={4} fill="url(#jr-steel)" />
      <path d="M -24 20 h 46 v 12 q -2 20 -23 22 q -21 -2 -23 -22 Z" fill="url(#jr-steel)" />
    </g>
    <g transform="translate(490 360) rotate(12)">
      <path d="M -12 -70 Q 22 -60 14 40 L -12 40 Z" fill="url(#jr-steel)" />
      <rect x={-12} y={36} width={22} height={170} rx={10} fill="url(#jr-steel)" />
    </g>
  </svg>
);

const Chaleira: React.FC = () => (
  <svg viewBox="0 0 600 600" width="100%" height="100%">
    <defs>
      <Steel id="ch-steel" />
      <Black id="ch-black" />
      <linearGradient id="ch-led" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7fd3ff" />
        <stop offset="1" stopColor="#1a6dff" />
      </linearGradient>
    </defs>
    {/* base */}
    <ellipse cx={290} cy={540} rx={170} ry={26} fill="url(#ch-black)" />
    <rect x={120} y={500} width={340} height={40} rx={18} fill="url(#ch-black)" />
    {/* alça */}
    <path d="M 400 170 Q 520 170 520 300 Q 520 430 420 470" stroke="url(#ch-black)" strokeWidth={46} fill="none" strokeLinecap="round" />
    {/* corpo */}
    <path d="M 196 150 L 384 150 Q 412 330 446 500 L 134 500 Q 168 330 196 150 Z" fill="url(#ch-steel)" />
    {/* bico */}
    <path d="M 186 190 L 108 168 Q 96 166 100 180 L 178 250 Z" fill="url(#ch-steel)" />
    {/* tampa */}
    <path d="M 192 152 Q 290 108 388 152 Z" fill="url(#ch-black)" />
    <rect x={266} y={108} width={50} height={24} rx={10} fill="#2b2f3a" />
    {/* visor de água */}
    <rect x={364} y={230} width={22} height={210} rx={11} fill="url(#ch-led)" opacity={0.9} transform="rotate(-5 375 335)" />
    {/* reflexos */}
    <path d="M 210 200 Q 196 340 176 470" stroke="#ffffff" strokeWidth={18} opacity={0.6} fill="none" strokeLinecap="round" />
    <circle cx={460} cy={460} r={9} fill="#3cff7a" />
  </svg>
);

const Taca: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M -62 -150 Q -70 -40 -10 -4 L -6 96 Q -48 104 -56 116 L 56 116 Q 48 104 6 96 L 10 -4 Q 70 -40 62 -150 Z" fill="url(#tc-glass)" stroke="#ffffff" strokeWidth={5} strokeLinejoin="round" />
    <path d="M -58 -100 Q -60 -40 -8 -14 L 8 -14 Q 60 -40 58 -100 Z" fill="url(#tc-wine)" />
    <path d="M -44 -140 Q -50 -70 -24 -36" stroke="#ffffff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />
  </g>
);

const Tacas: React.FC = () => (
  <svg viewBox="0 0 600 600" width="100%" height="100%">
    <defs>
      <linearGradient id="tc-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity={0.5} />
        <stop offset="0.4" stopColor="#ffffff" stopOpacity={0.1} />
        <stop offset="1" stopColor="#ffffff" stopOpacity={0.4} />
      </linearGradient>
      <linearGradient id="tc-wine" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff5a7a" stopOpacity={0.85} />
        <stop offset="1" stopColor="#9a0f3c" stopOpacity={0.9} />
      </linearGradient>
    </defs>
    <Taca x={170} y={330} s={0.82} o={0.75} />
    <Taca x={300} y={318} s={0.82} o={0.75} />
    <Taca x={430} y={330} s={0.82} o={0.75} />
    <Taca x={110} y={440} s={0.95} o={1} />
    <Taca x={300} y={430} s={1} o={1} />
    <Taca x={490} y={440} s={0.95} o={1} />
  </svg>
);

const Fruteira: React.FC = () => (
  <svg viewBox="0 0 600 600" width="100%" height="100%">
    <defs>
      <Steel id="fr-steel" />
      <radialGradient id="fr-orange" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#ffd27a" />
        <stop offset="0.5" stopColor="#ff9a1f" />
        <stop offset="1" stopColor="#d95f00" />
      </radialGradient>
      <radialGradient id="fr-apple" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#ff8a8a" />
        <stop offset="0.5" stopColor="#e3162b" />
        <stop offset="1" stopColor="#8d0016" />
      </radialGradient>
      <radialGradient id="fr-green" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#e6ff9a" />
        <stop offset="0.5" stopColor="#8ccf2a" />
        <stop offset="1" stopColor="#4c8a0c" />
      </radialGradient>
      <radialGradient id="fr-grape" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#c99bff" />
        <stop offset="1" stopColor="#4b1585" />
      </radialGradient>
      <linearGradient id="fr-banana" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff38a" />
        <stop offset="1" stopColor="#f2b705" />
      </linearGradient>
    </defs>
    {/* pedestal */}
    <ellipse cx={300} cy={550} rx={130} ry={24} fill="url(#fr-steel)" />
    <path d="M 284 420 L 316 420 L 322 540 L 278 540 Z" fill="url(#fr-steel)" />
    {/* frutas */}
    <path d="M 150 300 Q 190 170 330 200 Q 240 210 190 300 Z" fill="url(#fr-banana)" stroke="#b07b00" strokeWidth={3} />
    <path d="M 170 310 Q 230 190 360 215 Q 260 230 210 312 Z" fill="url(#fr-banana)" stroke="#b07b00" strokeWidth={3} />
    {[
      [400, 250],
      [430, 270],
      [372, 272],
      [404, 294],
      [436, 304],
      [384, 310],
      [414, 330],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={22} fill="url(#fr-grape)" />
    ))}
    <circle cx={238} cy={318} r={70} fill="url(#fr-orange)" />
    <circle cx={360} cy={326} r={66} fill="url(#fr-apple)" />
    <path d="M 360 262 q 4 -26 18 -34" stroke="#5a3a1a" strokeWidth={7} fill="none" strokeLinecap="round" />
    <ellipse cx={388} cy={238} rx={22} ry={10} fill="#3f9b2a" transform="rotate(-25 388 238)" />
    <circle cx={300} cy={300} r={58} fill="url(#fr-green)" />
    {/* tigela */}
    <path d="M 110 330 L 490 330 Q 480 430 300 430 Q 120 430 110 330 Z" fill="url(#fr-steel)" />
    <ellipse cx={300} cy={330} rx={190} ry={20} fill="#dfe4ec" />
    <path d="M 150 350 Q 170 405 250 418" stroke="#ffffff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />
  </svg>
);

export const ProductArt: React.FC<{ kind: ProductArtKind }> = ({ kind }) => {
  switch (kind) {
    case "panela":
      return <Panela />;
    case "jarra":
      return <Jarra />;
    case "chaleira":
      return <Chaleira />;
    case "tacas":
      return <Tacas />;
    case "fruteira":
      return <Fruteira />;
  }
};
