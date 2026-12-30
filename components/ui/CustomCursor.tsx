"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, animate } from "framer-motion";
import { interpolate } from "flubber";

type CursorState = "default" | "large" | "subtle" | "text";

// ─── Spring config ────────────────────────────────────────────────────────────
const POSITION_SPRING = { stiffness: 280, damping: 28, mass: 0.5 };

// ─── Squeeze / stretch limits ─────────────────────────────────────────────────
const MAX_SQUEEZE = 0.28;
const SQUEEZE_SPEED_THRESHOLD = 22;

// ─── Path Definitions ─────────────────────────────────────────────────────────
// Viewbox is 0 0 203 203
const CIRCLE_OUTER = "M 101.5 0 A 101.5 101.5 0 1 1 101.5 203 A 101.5 101.5 0 1 1 101.5 0 Z";
const CIRCLE_INNER = "M 101.5 101.5 A 0.1 0.1 0 1 1 101.5 101.6 A 0.1 0.1 0 1 1 101.5 101.5 Z";

const HAND_OUTER = "M192.231,104.082V102c0-12.407-10.094-22.5-22.5-22.5c-2.802,0-5.484,0.519-7.961,1.459 C159.665,70.722,150.583,63,139.731,63c-2.947,0-5.76,0.575-8.341,1.61C128.667,55.162,119.624,48,109.231,48 c-2.798,0-5.496,0.541-8,1.516V22.5c0-12.407-10.094-22.5-22.5-22.5s-22.5,10.093-22.5,22.5v66.259 c-3.938-5.029-8.673-9.412-14.169-11.671c-6.133-2.52-12.587-2.219-18.667,0.872c-11.182,5.686-15.792,19.389-10.277,30.548 l27.95,56.563c0.79,1.552,19.731,38.008,54.023,38.008h40c31.54,0,57.199-25.794,57.199-57.506l-0.031-41.491H192.231z";
const HAND_INNER = "M135.092,188.079h-40c-24.702,0-40.091-28.738-40.646-29.796l-27.88-56.42c-1.924-3.893-0.33-8.519,3.629-10.532 c2.182-1.11,4.081-1.223,6.158-0.372c8.281,3.395,16.41,19.756,19.586,29.265l2.41,7.259l12.883-4.559V22.5 c0-4.136,3.364-7.5,7.5-7.5s7.5,3.364,7.5,7.5V109h0.136h14.864h0.136V71c0-4.187,3.748-8,7.864-8c4.262,0,8,3.505,8,7.5v15v26h15 v-26c0-4.136,3.364-7.5,7.5-7.5s7.5,3.364,7.5,7.5V102v16.5h15V102c0-4.136,3.364-7.5,7.5-7.5s7.5,3.364,7.5,7.5v10.727h0.035 l0.025,32.852C177.291,169.014,158.36,188.079,135.092,188.079z";

// I-beam text cursor — caps x 60-143, stem x 88-115, height y 8-195 (203x203 viewbox)
// Matches /public/media/ibeam-text-cursor.svg
const IBEAM_OUTER = "M 60,8 H 143 V 28 H 115 V 175 H 143 V 195 H 60 V 175 H 88 V 28 H 60 Z";
const IBEAM_INNER = "M 101.5 101.5 A 0.1 0.1 0 1 1 101.5 101.6 A 0.1 0.1 0 1 1 101.5 101.5 Z";

// ─── Flubber interpolators (pre-computed at module level — never inside render) ──
const interpolateOuter      = interpolate(CIRCLE_OUTER, HAND_OUTER);
const interpolateInner      = interpolate(CIRCLE_INNER, HAND_INNER);
const interpolateIbeamOuter = interpolate(CIRCLE_OUTER, IBEAM_OUTER);
const interpolateIbeamInner = interpolate(CIRCLE_INNER, IBEAM_INNER);

export default function CustomCursor() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springX = useSpring(mouseX, POSITION_SPRING);
  const springY = useSpring(mouseY, POSITION_SPRING);

  const innerRef = useRef<HTMLDivElement>(null);
  const prevPos = useRef({ x: -200, y: -200 });
  const rafId = useRef<number>(0);

  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [isVisible, setIsVisible] = useState(false);

  // Circle <-> Hand morph progress (0 = circle, 1 = hand)
  const morphProgress = useMotionValue(0);
  const morphPath = useTransform(morphProgress, (v) => `${interpolateOuter(v)} ${interpolateInner(v)}`);

  // Circle <-> I-beam morph progress (0 = circle, 1 = ibeam)
  const ibeamMorphProgress = useMotionValue(0);
  const ibeamMorphPath = useTransform(ibeamMorphProgress, (v) => `${interpolateIbeamOuter(v)} ${interpolateIbeamInner(v)}`);

  // Squeeze calculation
  useEffect(() => {
    const tick = () => {
      const inner = innerRef.current;
      if (!inner) { rafId.current = requestAnimationFrame(tick); return; }

      const cx = springX.get();
      const cy = springY.get();
      const dx = cx - prevPos.current.x;
      const dy = cy - prevPos.current.y;
      prevPos.current = { x: cx, y: cy };

      const speed = Math.sqrt(dx * dx + dy * dy);

      if (speed > 0.15) {
        const theta = Math.atan2(dy, dx);
        const t = Math.min(speed / SQUEEZE_SPEED_THRESHOLD, 1);
        const squeeze = t * MAX_SQUEEZE;

        const sx = 1 + squeeze;
        const sy = 1 - squeeze;

        const cos = Math.cos(theta);
        const sin = Math.sin(theta);

        const a = cos * cos * sx + sin * sin * sy;
        const b = sin * cos * (sx - sy);
        const d = sin * sin * sx + cos * cos * sy;

        inner.style.transform = `matrix(${a}, ${b}, ${b}, ${d}, 0, 0)`;
      } else {
        inner.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
      }

      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId.current);
  }, [springX, springY]);

  // Event listeners
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest("iframe, #my-cal-inline-30min, [data-cursor='none']")) {
        setIsVisible(false);
        return;
      }
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check if hovering an iframe or explicit cursor-hide element (e.g. Cal.com)
      if (target.closest("iframe, #my-cal-inline-30min, [data-cursor='none']")) {
        setIsVisible(false);
        return;
      }

      setIsVisible(true);

      // Priority 1: auto-detect interactive elements (links, buttons, cursor-pointer elements) to morph to pointer hand
      const isInsideInteractive = !!target.closest("a, button, [role='button'], .cursor-pointer");
      if (isInsideInteractive) {
        setCursorState("large");
        return;
      }

      // Priority 2: explicit data-cursor tag wins for other elements
      const tagged = target.closest("[data-cursor]") as HTMLElement | null;
      if (tagged) {
        setCursorState((tagged.dataset.cursor as CursorState) ?? "default");
        return;
      }

      // Priority 3: auto-detect <p> tags only (not headings, links, or buttons)
      if (target.closest("p")) {
        setCursorState("text");
        return;
      }

      setCursorState("default");
    };

    const onBlur = () => setIsVisible(false);
    const onFocus = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  const isLarge  = cursorState === "large";
  const isSubtle = cursorState === "subtle";
  const isText   = cursorState === "text";

  // Non-square for ibeam so it renders as a tall narrow shape, not a squashed square
  const sizeMap: Record<CursorState, { w: number; h: number }> = {
    default: { w: 20, h: 20 },
    large:   { w: 48, h: 48 },
    subtle:  { w: 14, h: 14 },
    text:    { w: 24, h: 36 },
  };
  const { w, h } = sizeMap[cursorState];

  // Trigger circle <-> hand morph
  useEffect(() => {
    animate(morphProgress, isLarge ? 1 : 0, {
      type: "spring", stiffness: 320, damping: 26,
    });
  }, [isLarge, morphProgress]);

  // Trigger circle <-> ibeam morph
  useEffect(() => {
    animate(ibeamMorphProgress, isText ? 1 : 0, {
      type: "spring", stiffness: 320, damping: 26,
    });
  }, [isText, ibeamMorphProgress]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        zIndex: 999999999,
        pointerEvents: "none",
        willChange: "transform",
        opacity: isVisible ? (isSubtle ? 0.35 : 1) : 0,
        mixBlendMode: "difference",
        color: "#fff",
      }}
      animate={{ width: w, height: h }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <div
        ref={innerRef}
        style={{
          width: "100%",
          height: "100%",
          willChange: "transform",
        }}
      >
        <svg
          viewBox="0 0 203 203"
          width="100%"
          height="100%"
          style={{ overflow: "visible" }}
        >
          {/* Circle <-> Hand — fades out when ibeam is active */}
          <motion.path
            d={morphPath}
            fillRule="evenodd"
            clipRule="evenodd"
            animate={{
              stroke:      isLarge ? "rgba(255,255,255,0)" : "#fff",
              strokeWidth: isLarge ? 0 : 15,
              fill:        isLarge ? "#fff" : "rgba(255,255,255,0)",
              opacity:     isText  ? 0 : 1,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          />

          {/* Circle <-> I-beam — fades in only on <p> text hover */}
          {/* Path sourced from /public/media/ibeam-text-cursor.svg */}
          <motion.path
            d={ibeamMorphPath}
            fillRule="evenodd"
            clipRule="evenodd"
            animate={{
              fill:    "#fff",
              opacity: isText ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          />
        </svg>
      </div>
    </motion.div>
  );
}
