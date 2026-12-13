"use client";

import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
import { useTheme } from "@/lib/theme";

const PALETTE = {
  dark: {
    topColor: "#1a1a1a",
    leftColor: "#111111",
    rightColor: "#0b0b0b",
    glowColor: "#e5e5e5",
    // Vignette fades the edges to the page colour so the centre content stands out.
    vignette: "radial-gradient(ellipse 85% 65% at 50% 45%, transparent 35%, rgba(0,0,0,0.65) 75%, #000 100%)",
  },
  light: {
    topColor: "#fafafa",
    leftColor: "#ececec",
    rightColor: "#dedede",
    glowColor: "#737373",
    vignette: "radial-gradient(ellipse 85% 65% at 50% 45%, transparent 35%, rgba(255,255,255,0.7) 75%, #fff 100%)",
  },
} as const;

export function CubesBackground() {
  const theme = useTheme();
  // Wait until the theme is known, so the WebGL grid is built once with the right colours.
  if (!theme) return null;

  const { vignette, ...colors } = PALETTE[theme];

  return (
    <>
      <BackgroundCubesGrid
        variant="isometric"
        className="-z-10"
        cellSize={120}
        {...colors}
        glow={0.5}
        amplitude={0.7}
        idleRipples={false}
      />

      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: vignette }} />
    </>
  );
}
