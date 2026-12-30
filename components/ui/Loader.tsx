"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { profileData } from "@/content/profile";

declare global {
  interface Window {
    __loaderCompleted?: boolean;
  }
}

export default function Loader() {
  const [isMounted, setIsMounted] = useState(false);
  const [timerElapsed, setTimerElapsed] = useState(false);
  const [windowLoaded, setWindowLoaded] = useState(false);
  const [unmountLoader, setUnmountLoader] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const rawReducedMotion = useReducedMotion();
  const shouldReduceMotion = isMounted && rawReducedMotion;

  // 1. Mount check and initial gating setup
  useEffect(() => {
    requestAnimationFrame(() => {
      setIsMounted(true);
      if (typeof window !== "undefined" && window.__loaderCompleted) {
        setUnmountLoader(true);
      }
    });

    // Hold for signature beat without blocking on heavy video network downloads
    const holdDuration = shouldReduceMotion ? 200 : 2200;
    const holdTimer = setTimeout(() => {
      setTimerElapsed(true);
    }, holdDuration);

    return () => clearTimeout(holdTimer);
  }, [shouldReduceMotion]);

  // 1b. Signature Intro Beat animation (runs only when normal motion is active)
  useEffect(() => {
    if (!isMounted || unmountLoader || shouldReduceMotion) return;
    if (!textRef.current) return;

    // Timeline: 100ms initial hold -> 400ms fade in -> 1400ms hold -> 300ms fade out (2200ms total)
    const tl = gsap.timeline();
    tl.to(textRef.current, {
      opacity: 1,
      duration: 0.4,
      ease: "power2.out",
      delay: 0.1,
    }).to(textRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      delay: 1.4,
    });

    return () => {
      tl.kill();
    };
  }, [isMounted, unmountLoader, shouldReduceMotion]);

  // 2. Trigger upward peel reveal as soon as signature timer completes
  useEffect(() => {
    if (!isMounted || unmountLoader) return;
    if (!timerElapsed) return;

    const completeLoader = () => {
      if (typeof window !== "undefined") {
        window.__loaderCompleted = true;
        window.dispatchEvent(new Event("loader-complete"));
      }
      setUnmountLoader(true);
    };

    // Reduced motion fallback: simple container fade out instead of curved peel
    if (shouldReduceMotion) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
        onComplete: completeLoader,
      });
      return;
    }

    // Curved upward peel reveal via GSAP path interpolation with a deep upside-down curve
    if (pathRef.current) {
      gsap.to(pathRef.current, {
        attr: { d: "M 0 0 L 1000 0 L 1000 -200 Q 500 -900 0 -200 Z" },
        duration: 0.9,
        ease: "power3.inOut",
        onComplete: completeLoader,
      });
    } else {
      completeLoader();
    }
  }, [isMounted, timerElapsed, unmountLoader, shouldReduceMotion]);

  if (unmountLoader) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] pointer-events-auto bg-transparent overflow-hidden"
    >
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="w-full h-full block fill-ink"
      >
        <path
          ref={pathRef}
          d="M 0 0 L 1000 0 L 1000 1000 Q 500 1000 0 1000 Z"
        />
      </svg>

      {/* Signature intro text overlay (placed after SVG in DOM order with z-50 to ensure high visibility) */}
      {!shouldReduceMotion && (
        <div
          ref={textRef}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-50 px-6 text-center select-none"
          style={{ opacity: 0 }}
        >
          <span
            className="font-signature text-6xl sm:text-7xl md:text-8xl text-paper tracking-normal mb-4"
            style={{ fontFamily: "var(--font-signature), 'Allura', cursive" }}
          >
            {profileData.name}
          </span>
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-paper/70">
            Appreciate you stopping by
          </span>
        </div>
      )}
    </div>
  );
}
