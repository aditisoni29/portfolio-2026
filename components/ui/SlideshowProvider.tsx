"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Lenis from "lenis";
import { SlideshowContext } from "./SlideshowContext";
import { useThemeContext } from "./ThemeContext";

export const SECTION_IDS = [
  "hero",
  "about",
  "specialization",
  "projects",
  "tech-stack",
  "timeline",
  "certifications",
  "manifesto",
  "contact",
];

export const SECTION_COUNT = SECTION_IDS.length;

export default function SlideshowProvider({ children }: { children: React.ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);
  const { setTheme } = useThemeContext();

  // Initialize Lenis smooth vertical scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let animationFrameId: number;
    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active section index via IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id, index) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setCurrentIndex((prev) => {
                if (prev !== index) setPreviousIndex(prev);
                return index;
              });
            }
          });
        },
        { threshold: 0.4 } // Section active when 40% in viewport
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const goToSection = useCallback((index: number) => {
    const targetId = SECTION_IDS[index];
    const el = document.getElementById(targetId);
    if (el) {
      // Expose smooth scrolling via Lenis instance
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 1.8 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }

      // Set the background theme in sync with the section transition:
      // Indices 2 to 6 (Specialization, Projects, Tech Stack, Timeline, Certifications) are Dark mode.
      // All other sections (Hero, About, Manifesto, Contact) are Light mode.
      const targetTheme = (index >= 2 && index <= 6) ? "dark" : "light";
      setTheme(targetTheme);

      setCurrentIndex((prev) => {
        if (prev !== index) setPreviousIndex(prev);
        return index;
      });
    }
  }, [setTheme]);

  return (
    <SlideshowContext.Provider value={{ currentIndex, previousIndex, totalSections: SECTION_COUNT, goToSection }}>
      {children}
    </SlideshowContext.Provider>
  );
}
