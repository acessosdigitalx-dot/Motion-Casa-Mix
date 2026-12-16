/**
 * ============================================================
 *  CASA MIX · CONFIGURAÇÃO DA CAMPANHA
 *  Tudo que é editável fica aqui: textos, preços, imagens e tempos.
 *  Os tempos estão em SEGUNDOS e foram medidos sobre a narração
 *  (public/media/ElevenLabs_Motion_Casa_Mix.mp3).
 * ============================================================
 */

export const FPS = 60;
export const WIDTH = 1080;
export const HEIGHT = 1920;
/** Duração real do áudio principal. */
export const DURATION_S = 36.6;

export const media = {
  narration: "media/ElevenLabs_Motion_Casa_Mix.mp3",
  heliVideo: "media/CASAMIX helicoptero reveal letreiro v1.mp4",
  locationVideo: "media/CASAMIX localizacao motion v1.mp4",
  /** Logo original (recortado do vídeo oficial de localização). */
  logo: "recortes/logo_casamix.png",
  /** Selo "MEGA INAUGURAÇÃO · 18/12 - A PARTIR DAS 09H" recortado das artes. */
  lockup: "recortes/lockup_inauguracao.png",
  /** Selo "SÃO SOMENTE 100 UNIDADES" recortado das artes. */
  unidades: "recortes/unidades_100.png",
  /** Imagem aérea de Gurupi usada no fechamento (troque por outra foto se quiser). */
  aerial: "fundo/aereo_gurupi.jpg",
};

export const brand = {
  name: "CASA MIX",
  instagram: "@casamixgpi",
  address: "Av. Goiás, entre as ruas",
  address2: "3 e 4 / Gurupi - TO",
};

/* ------------------------------------------------------------------ */
/*  PRODUTOS                                                           */
/*  Os recortes (public/recortes) saem das artes oficiais (public/artes)
 *  via scripts/extract_cutouts.py. Para trocar um produto, troque os PNGs. */
/* ------------------------------------------------------------------ */

export type Badge = {
  src: string;
  /** Largura na tela (px). */
  width: number;
  side: "left" | "right";
  /** Posição vertical do topo (px). */
  top: number;
};

export type Product = {
  id: string;
  name: string;
  /** Linha de apoio abaixo do nome ("" para esconder). */
  spec: string;
  /** Valor (referência; o preço exibido é o card recortado da arte). */
  price: number;
  /** Início e fim da cena (s). */
  from: number;
  to: number;
  /** Momento em que o card de preço TOCA o chão (s): quando a voz fala o valor. */
  priceAt: number;
  /** Fundo no estilo da arte: estúdio claro ou estúdio azul. */
  theme: "light" | "blue";
  /** Arte completa de referência. */
  art: string;
  /** Recorte do produto. */
  image: string;
  /** Recorte do card de preço da arte. */
  priceCard: string;
  /** Largura do card de preço na tela (px). */
  priceCardWidth: number;
  /** Selo extra da arte (opcional). */
  badge: Badge | null;
  /** Área do produto na tela, se precisar fugir do padrão (topo 545, altura 640). */
  imageBox?: { top: number; height: number };
};

export const products: Product[] = [
  {
    id: "panela",
    name: "Panela de Pressão",
    spec: "",
    price: 20,
    from: 5.1,
    to: 7.7,
    priceAt: 6.85,
    theme: "light",
    art: "artes/panela.jpg",
    image: "recortes/panela_produto.png",
    priceCard: "recortes/panela_preco.png",
    priceCardWidth: 720,
    badge: { src: "recortes/panela_selo.png", width: 250, side: "left", top: 560 },
  },
  {
    id: "jarra",
    name: "Kit Jarra com Talheres",
    spec: "Jarra de vidro + kit de talheres",
    price: 15,
    from: 7.7,
    to: 10.9,
    priceAt: 9.5,
    theme: "light",
    art: "artes/jarra.jpg",
    image: "recortes/jarra_produto.png",
    priceCard: "recortes/jarra_preco.png",
    priceCardWidth: 760,
    badge: null,
  },
  {
    id: "chaleira",
    name: "Chaleira Elétrica",
    spec: "Inox · 2 litros",
    price: 15,
    from: 10.9,
    to: 13.1,
    priceAt: 12.2,
    theme: "blue",
    art: "artes/chaleira.jpg",
    image: "recortes/chaleira_produto.png",
    priceCard: "recortes/chaleira_preco.png",
    priceCardWidth: 640,
    badge: null,
  },
  {
    id: "tacas",
    name: "Kit com 6 Taças",
    spec: "340 ml",
    price: 25,
    from: 13.1,
    to: 16.8,
    priceAt: 15.7,
    theme: "blue",
    art: "artes/tacas.jpg",
    image: "recortes/tacas_produto.png",
    priceCard: "recortes/tacas_preco.png",
    priceCardWidth: 760,
    badge: null,
  },
  {
    id: "ventilador",
    name: "Ventilador de Pedestal",
    spec: "",
    price: 25,
    from: 16.8,
    to: 19.4,
    priceAt: 18.25,
    theme: "light",
    art: "artes/ventilador.jpg",
    image: "recortes/ventilador_produto.png",
    priceCard: "recortes/ventilador_preco.png",
    priceCardWidth: 700,
    // 35% maior que o padrão (640 → 864); a base fica atrás do card de preço quando ele cai
    imageBox: { top: 456, height: 864 },
    badge: { src: "recortes/ventilador_selo.png", width: 270, side: "left", top: 560 },
  },
];

/* ------------------------------------------------------------------ */
/*  CENAS (tempos em segundos, sincronizados com a fala)               */
/* ------------------------------------------------------------------ */

export const scenes = {
  hook: {
    from: 0,
    to: 2.2,
    // "Não compre nada antes do dia 18!"
    lines: [
      { text: "NÃO COMPRE", at: 0.12 },
      { text: "NADA", at: 0.62 },
      { text: "ANTES DO DIA", at: 1.0 },
    ],
    bigNumber: "18",
    bigNumberAt: 1.55,
  },
  inauguration: {
    from: 2.2,
    to: 5.1,
    // "Vem aí a mega inauguração da Casa Mix!"
    kicker: { text: "VEM AÍ A", at: 2.25 },
    /** Selo "MEGA INAUGURAÇÃO" explode na tela em "mega". */
    lockupAt: 2.9,
    /** Logo entra em "da Casa Mix". */
    logoAt: 4.15,
    /** Trecho do vídeo do helicóptero (s do clipe) e velocidade. */
    clipStart: 0.8,
    playbackRate: 1.45,
  },
  products: { from: 5.1, to: 19.4 },
  muitoMais: {
    from: 19.4,
    to: 20.65,
    text: "E MUITO MAIS!",
    at: 19.48,
  },
  date: {
    from: 20.65,
    to: 22.65,
    // "É nesta sexta-feira, às 9 da manhã"
    kicker: { text: "É NESTA", at: 20.68 },
    weekday: { text: "SEXTA-FEIRA", at: 20.8 },
    day: { text: "18/12", at: 21.15 },
    hour: { text: "9H", at: 21.98 },
    hourSuffix: { text: "DA MANHÃ", at: 22.25 },
  },
  address: {
    from: 22.65,
    to: 25.5,
    // "Avenida Goiás, entre as ruas 3 e 4, no Centrão de Gurupi"
    clipStart: 2.15,
    tag: { text: "NO CENTRÃO DE GURUPI", at: 24.55 },
  },
  rules: {
    from: 25.5,
    to: 29.3,
    // "Um produto por CPF. Chegue cedo, você não pode perder!"
    line1: { text: "UM PRODUTO", at: 25.58 },
    stamp: { text: "POR CPF", at: 26.35 },
    line2: { text: "CHEGUE CEDO!", at: 27.22 },
    line3: { text: "VOCÊ NÃO PODE PERDER!", at: 28.1 },
  },
  finale: {
    from: 29.3,
    to: DURATION_S,
    // Jingle: "Se tá barato, tá na Casa Mix!" (2x)
    logoAt: 29.32,
    lyric1: { text: "SE TÁ BARATO,", at: 29.92 },
    lyric2: { text: "TÁ NA CASA MIX!", at: 30.88 },
    label: { text: "PREÇO ÚNICO", at: 31.6 },
    /** Os três blocos caem nas batidas fortes do jingle. */
    prices: [
      { card: "recortes/jarra_preco.png", at: 31.98 },
      { card: "recortes/panela_preco.png", at: 32.71 },
      { card: "recortes/ventilador_preco.png", at: 33.43 },
    ],
    infoAt: 34.2,
    date: "SEXTA · 18/12 · A PARTIR DAS 09H",
  },
};

/** Flashes de transição nas mudanças de bloco (s). Cada produto já entra com explosão própria. */
export const flashCuts = [2.2, 19.4, 22.65, 25.5, 29.3];
