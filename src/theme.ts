/** Paleta e tipografia da Casa Mix (extraídas da fachada e dos vídeos oficiais). */
export const colors = {
  royal: "#1638C4",
  blue: "#0F2A9E",
  navy: "#0A1A6B",
  night: "#050C3A",
  ink: "#030722",
  yellow: "#FFC61A",
  yellowLight: "#FFE36B",
  yellowDeep: "#F09A00",
  white: "#FFFFFF",
};

export const fonts = {
  /** Títulos altos e condensados. */
  display: "Anton, Impact, sans-serif",
  /** Números e blocos de preço. */
  block: "'Archivo Black', 'Arial Black', sans-serif",
  /** Textos de apoio. */
  body: "Montserrat, Arial, sans-serif",
  /** Letreiro arredondado (logo). */
  round: "Fredoka, Montserrat, sans-serif",
};

export const gradients = {
  gold: `linear-gradient(180deg, ${colors.yellowLight} 0%, ${colors.yellow} 48%, ${colors.yellowDeep} 100%)`,
  white: "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 55%, #C9D4FF 100%)",
  blueInk: `linear-gradient(180deg, #2A55FF 0%, ${colors.blue} 55%, ${colors.navy} 100%)`,
};
