import { FPS } from "../config/campaign";

/** Segundos -> frames. */
export const f = (seconds: number) => Math.round(seconds * FPS);
