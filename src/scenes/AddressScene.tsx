import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { media, scenes } from "../config/campaign";
import { Pill } from "../components/Pill";
import { pop } from "../lib/motion";
import { f } from "../lib/time";
import { colors } from "../theme";

/** 22,65–25,5 s · "Avenida Goiás, entre as ruas 3 e 4, no Centrão de Gurupi" (vídeo oficial de localização). */
export const AddressScene: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scenes.address;
  const tag = pop(frame, f(s.tag.at) - f(s.from), 13, 200);
  return (
    <AbsoluteFill style={{ background: colors.night }}>
      <OffthreadVideo src={staticFile(media.locationVideo)} muted trimBefore={f(s.clipStart)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1712, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `translateY(${(1 - tag) * 120}px) scale(${0.7 + 0.3 * tag})`, opacity: Math.min(1, tag * 2) }}>
          <Pill text={s.tag.text} size={44} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
