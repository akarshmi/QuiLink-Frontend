"use client";

import Aurora from "@/components/Aurora";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export default function LynkBackground() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Aurora
        colorStops={["#1b1b1d", "#343438", "#1a1a1c"]}
        amplitude={0.7}
        blend={0.72}
        speed={0.18}
        height={0.55}
        scale={0.7}
        glow={0.35}
        brightness={0.7}
        layers={1}
        direction="top"
        mouseInteraction={false}
        intro={false}
        opacity={0.9}
        paused={reducedMotion}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
