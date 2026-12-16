import React from "react";
import { Composition } from "remotion";
import { CasaMixPromo } from "./CasaMixPromo";
import { DURATION_S, FPS, HEIGHT, WIDTH } from "./config/campaign";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CasaMixPromo"
    component={CasaMixPromo}
    durationInFrames={Math.ceil(DURATION_S * FPS)}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
