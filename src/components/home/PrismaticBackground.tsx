"use client";

import { useMemo } from "react";

interface PrismaticBackgroundProps {
  className?: string;
  mouseX: number;
  mouseY: number;
}

// HSL base colors for rainbow spectrum
const BASE_COLORS = [
  { h: 0, s: 70, l: 58 }, // Red
  { h: 25, s: 75, l: 55 }, // Orange
  { h: 50, s: 80, l: 60 }, // Yellow
  { h: 100, s: 60, l: 52 }, // Green
  { h: 170, s: 65, l: 52 }, // Cyan
  { h: 210, s: 70, l: 58 }, // Blue
  { h: 270, s: 60, l: 58 }, // Purple
  { h: 310, s: 65, l: 58 }, // Magenta
];

interface PatchConfig {
  x: number;
  y: number;
  width: number;
  height: number;
  colorIndex: number;
  blur: number;
  baseOpacity: number;
  rotation: number;
  skewX: number;
}

// Generate thin light streaks
const generatePatches = (): PatchConfig[] => {
  const patches: PatchConfig[] = [];

  for (let i = 0; i < 20; i++) {
    // Very thin, wide streaks
    const width = 200 + ((i * 67) % 250);
    const height = 15 + ((i * 17) % 25); // Much thinner

    patches.push({
      x: 5 + ((i * 43) % 90),
      y: 5 + ((i * 31) % 90),
      width,
      height,
      colorIndex: i % BASE_COLORS.length,
      blur: 30 + ((i * 13) % 30),
      baseOpacity: 0.25 + ((i * 11) % 15) / 100,
      rotation: ((i * 53) % 160) - 80, // -80 to 80 degrees
      skewX: ((i * 19) % 20) - 10, // Less skew
    });
  }

  return patches;
};

export function PrismaticBackground({
  className = "",
  mouseX,
  mouseY,
}: PrismaticBackgroundProps) {
  const patches = useMemo(() => generatePatches(), []);

  // Prism-like color shift based on mouse X (like rotating the prism)
  const hueShift = (mouseX - 0.5) * 60;
  // Intensity based on mouse Y
  const intensity = 0.7 + mouseY * 0.5;

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Base background */}
      <div className="absolute inset-0 bg-background" />

      {/* Light patches - elongated streaks like real prism refraction */}
      {patches.map((patch, index) => {
        // Distance from mouse affects intensity
        const patchCenterX = patch.x / 100;
        const patchCenterY = patch.y / 100;
        const distX = mouseX - patchCenterX;
        const distY = mouseY - patchCenterY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        const proximityBoost = Math.max(0, 1 - distance * 1.2);

        // Color calculations
        const baseColor = BASE_COLORS[patch.colorIndex];
        const shiftedHue = (baseColor.h + hueShift + distX * 25 + 360) % 360;
        const sat = baseColor.s + proximityBoost * 12;
        const light = baseColor.l + (0.5 - mouseY) * 6 + proximityBoost * 8;
        const opacity = (patch.baseOpacity + proximityBoost * 0.2) * intensity;

        return (
          <div
            key={index}
            className="absolute"
            style={{
              width: patch.width,
              height: patch.height,
              background: `linear-gradient(90deg, 
                transparent 0%,
                hsla(${shiftedHue}, ${sat}%, ${light}%, ${opacity * 0.6}) 20%,
                hsla(${shiftedHue}, ${sat}%, ${light}%, ${opacity}) 50%,
                hsla(${shiftedHue}, ${sat}%, ${light}%, ${opacity * 0.6}) 80%,
                transparent 100%)`,
              filter: `blur(${patch.blur}px)`,
              left: `${patch.x}%`,
              top: `${patch.y}%`,
              transform: `translate(-50%, -50%) rotate(${patch.rotation}deg) skewX(${patch.skewX}deg)`,
            }}
          />
        );
      })}

      {/* Subtle diagonal light bands */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `linear-gradient(
            ${110 + mouseX * 20}deg,
            hsla(${(350 + hueShift + 360) % 360}, 55%, 60%, 0.15) 0%,
            hsla(${(40 + hueShift + 360) % 360}, 65%, 62%, 0.1) 15%,
            transparent 35%,
            transparent 65%,
            hsla(${(160 + hueShift + 360) % 360}, 60%, 58%, 0.1) 85%,
            hsla(${(240 + hueShift + 360) % 360}, 55%, 60%, 0.15) 100%
          )`,
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(26, 22, 20, 0.55) 100%)",
        }}
      />
    </div>
  );
}
