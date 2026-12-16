import { continueRender, delayRender, staticFile } from "remotion";

const faces: { family: string; file: string; weight: string; style: string }[] = [
  { family: "Montserrat", file: "montserrat-latin-700-normal.woff2", weight: "700", style: "normal" },
  { family: "Montserrat", file: "montserrat-latin-800-normal.woff2", weight: "800", style: "normal" },
  { family: "Montserrat", file: "montserrat-latin-900-normal.woff2", weight: "900", style: "normal" },
  { family: "Montserrat", file: "montserrat-latin-700-italic.woff2", weight: "700", style: "italic" },
  { family: "Montserrat", file: "montserrat-latin-800-italic.woff2", weight: "800", style: "italic" },
  { family: "Montserrat", file: "montserrat-latin-900-italic.woff2", weight: "900", style: "italic" },
];

let started = false;

/** Carrega as fontes locais (public/fonts) antes de qualquer frame ser capturado. */
export const loadFonts = () => {
  if (started || typeof document === "undefined") return;
  started = true;
  const handle = delayRender("Carregando fontes");
  Promise.all(
    faces.map((f) => {
      const face = new FontFace(f.family, `url(${staticFile(`fonts/${f.file}`)}) format('woff2')`, {
        weight: f.weight,
        style: f.style,
      });
      return face.load().then((loaded) => document.fonts.add(loaded));
    }),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
};
