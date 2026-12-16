/** Paleta e tipografia no padrão das artes oficiais da inauguração. */
export const colors = {
  royal: "#2152F0",
  blue: "#1438C8",
  navy: "#0B1F8C",
  night: "#06114F",
  ink: "#030A2E",
  yellow: "#FFD21F",
  yellowLight: "#FFEC6E",
  yellowDeep: "#F5A400",
  white: "#FFFFFF",
  paper: "#F3F6FC",
};

export const fonts = {
  /** Títulos e números (usar com peso 900 e itálico, como nas artes). */
  display: "Montserrat, Arial, sans-serif",
  body: "Montserrat, Arial, sans-serif",
};

export const gradients = {
  gold: `linear-gradient(180deg, ${colors.yellowLight} 0%, ${colors.yellow} 45%, ${colors.yellowDeep} 100%)`,
  white: "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 58%, #D3DDFF 100%)",
  blueInk: `linear-gradient(180deg, #3A66FF 0%, ${colors.blue} 55%, ${colors.navy} 100%)`,
  /** Pílula amarela brilhante das artes. */
  pillGold: "linear-gradient(180deg, #FFF08A 0%, #FFD21F 45%, #FFC400 100%)",
  /** Card azul das artes. */
  pillBlue: "linear-gradient(180deg, #2F5BFF 0%, #1438C8 50%, #0B1F8C 100%)",
};
