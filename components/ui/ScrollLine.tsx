"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { useSlideshowContext } from "./SlideshowContext";
import { SECTION_COUNT } from "./SlideshowProvider";

export default function ScrollLine() {
  // ── Section tracking ─────────────────────────────────────────────────────────
  // Directly read currentIndex from SlideshowContext.
  // This guarantees 100% synchronization with the active slide strip position
  // without relying on IntersectionObserver or DOM position measurement.
  const { currentIndex } = useSlideshowContext();

  // ── Draw progress mapping ────────────────────────────────────────────────────
  // Map discrete slide index → continuous 0–1 pathLength value.
  // Hero (0) → 0.0 (nothing drawn), Contact (5) → 1.0 (fully drawn).
  const targetPathLength = currentIndex / (SECTION_COUNT - 1);

  // ── Path generation (unchanged from Stage 5) ────────────────────────────────
  // Noise-based organic path with 3 loop/knot flourishes. Shape is fully
  // preserved — only the draw-progress driver changed.
  const pathData = useMemo(() => {
    const points: string[] = [];
    const steps = 400;

    const noise = (t: number) =>
      Math.sin(t * 0.008) * 12 +
      Math.sin(t * 0.02) * 5 +
      Math.cos(t * 0.003) * 8;

    const loopCenters = [250, 500, 750];
    const loopRadii = [18, -18, 18];

    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * 1000;
      let x = 50 + noise(t);
      let y = t;

      for (let j = 0; j < loopCenters.length; j++) {
        const tc = loopCenters[j];
        const radius = loopRadii[j];
        const range = 45;
        const dist = t - tc;

        if (dist > -range && dist < range) {
          const angle = (dist / range) * Math.PI * 2;
          const env = Math.pow(Math.cos((dist / range) * (Math.PI / 2)), 2);
          x += Math.sin(angle) * radius * env;
          y += (Math.cos(angle) - 1) * (Math.abs(radius) * 0.6) * env;
        }
      }

      points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)},${y.toFixed(2)}`);
    }

    return points.join(" ");
  }, []);

  return (
    <svg
      className="fixed left-4 md:left-12 top-0 w-16 h-screen z-40 pointer-events-none overflow-visible"
      viewBox="0 0 100 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/*
        motion.path uses Framer Motion's normalized `pathLength` prop (0–1).
        `animate` drives the draw state; `transition` spring-animates between
        states so the line grows/retracts smoothly on every section change.
      */}
      <motion.path
        d={pathData}
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: targetPathLength }}
        transition={{
          type: "spring",
          stiffness: 55,   // gentle enough to feel editorial, not bouncy
          damping: 20,
          restDelta: 0.001,
        }}
      />
    </svg>
  );
}
