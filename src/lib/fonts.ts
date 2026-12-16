import { continueRender, delayRender, staticFile } from "remotion";

const faces: { family: string; file: string; weight: string }[] = [
  { family: "Anton", file: "anton-latin-400-normal.woff2", weight: "400" },
  { family: "Archivo Black", file: "archivo-black-latin-400-normal.woff2", weight: "400" },
  { family: "Montserrat", file: "montserrat-latin-600-normal.woff2", weight: "600" },
  { family: "Montserrat", file: "montserrat-latin-700-normal.woff2", weight: "700" },
  { family: "Montserrat", file: "montserrat-latin-800-normal.woff2", weight: "800" },
  { family: "Montserrat", file: "montserrat-latin-900-normal.woff2", weight: "900" },
  { family: "Fredoka", file: "fredoka-latin-600-normal.woff2", weight: "600" },
  { family: "Fredoka", file: "fredoka-latin-700-normal.woff2", weight: "700" },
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
