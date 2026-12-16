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
  /** Para usar o logo oficial, coloque o PNG em public/ e informe o caminho, ex.: "logo/casamix.png". */
  logoImage: null as string | null,
};

export const brand = {
  name: "CASA MIX",
  instagram: "@casamixgpi",
  city: "Gurupi - TO",
};

/* ------------------------------------------------------------------ */
/*  PRODUTOS                                                           */
/* ------------------------------------------------------------------ */

export type ProductArtKind = "panela" | "jarra" | "chaleira" | "tacas" | "fruteira";

export type Product = {
  id: string;
  /** Nome em destaque (use \n para quebrar linha). */
  name: string;
  /** Especificação curta (litragem, material, quantidade). */
  spec: string;
  /** Valor em reais, só o número inteiro. */
  price: number;
  /** Centavos exibidos ao lado do preço. */
  cents: string;
  /** Início e fim da cena (s). */
  from: number;
  to: number;
  /** Momento em que o bloco do preço TOCA o chão (s): quando a voz fala o valor. */
  priceAt: number;
  /**
   * Foto do produto (PNG com fundo transparente de preferência) dentro de public/,
   * ex.: "produtos/panela.png". Enquanto for null, usamos a ilustração vetorial.
   */
  image: string | null;
  art: ProductArtKind;
};

export const products: Product[] = [
  {
    id: "panela",
    name: "PANELA DE\nPRESSÃO",
    spec: "4,5 LITROS",
    price: 20,
    cents: ",00",
    from: 5.1,
    to: 7.7,
    priceAt: 6.85,
    image: null,
    art: "panela",
  },
  {
    // ⚠️ CONFIRMAR NOME: no áudio soa como "[kit] de jarra com talheres".
    id: "jarra",
    name: "KIT DE JARRA",
    spec: "COM TALHERES",
    price: 15,
    cents: ",00",
    from: 7.7,
    to: 10.9,
    priceAt: 9.5,
    image: null,
    art: "jarra",
  },
  {
    id: "chaleira",
    name: "CHALEIRA\nELÉTRICA",
    spec: "INOX · 2 LITROS",
    price: 15,
    cents: ",00",
    from: 10.9,
    to: 13.1,
    priceAt: 12.2,
    image: null,
    art: "chaleira",
  },
  {
    id: "tacas",
    name: "KIT COM\n6 TAÇAS",
    spec: "340 ML",
    price: 25,
    cents: ",00",
    from: 13.1,
    to: 16.8,
    priceAt: 15.7,
    image: null,
    art: "tacas",
  },
  {
    // ⚠️ CONFIRMAR NOME: no áudio soa como "fruteira com pedestal".
    id: "fruteira",
    name: "FRUTEIRA COM\nPEDESTAL",
    spec: "",
    price: 25,
    cents: ",00",
    from: 16.8,
    to: 19.4,
    priceAt: 18.25,
    image: null,
    art: "fruteira",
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
    line1: { text: "MEGA", at: 2.9 },
    line2: { text: "INAUGURAÇÃO", at: 3.3 },
    line3: { text: "DA CASA MIX", at: 4.15 },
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
    day: { text: "DIA 18", at: 21.15 },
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
      { price: 15, at: 31.98 },
      { price: 20, at: 32.71 },
      { price: 25, at: 33.43 },
    ],
    infoAt: 34.2,
    info: {
      when: "SEXTA, DIA 18 · 9H",
      where: "AV. GOIÁS · ENTRE AS RUAS 3 E 4",
      city: "CENTRÃO DE GURUPI - TO",
    },
  },
};

/** Transições com faixa diagonal nas mudanças de bloco (s). */
export const wipes = [2.2, 5.1, 19.4, 22.65, 25.5, 29.3];
