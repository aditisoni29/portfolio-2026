"use client";

import React, { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";

interface TextScrambleProps {
  text: string;
  triggerOn?: "hover" | "view" | "both";
  speed?: number;
  delay?: number;
  className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=";

export default function TextScramble({
  text,
  triggerOn = "both",
  speed = 25,
  delay = 0,
  className = "",
}: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const isAnimating = useRef(false);
  const frameRef = useRef<number | null>(null);

  const startScramble = () => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const startTime = performance.now();

    const scramble = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.floor(elapsed / speed);

      const nextText = text
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (index < progress) {
            return char;
          }
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplayText(nextText);

      if (progress < text.length) {
        frameRef.current = requestAnimationFrame(scramble);
      } else {
        setDisplayText(text);
        isAnimating.current = false;
      }
    };

    frameRef.current = requestAnimationFrame(scramble);
  };

  useEffect(() => {
    if (triggerOn === "hover") return;

    if (isInView) {
      const timer = setTimeout(() => {
        startScramble();
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isInView, text, delay, triggerOn]);

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (triggerOn === "view") return;
    startScramble();
  };

  return (
    <span
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      className={`inline-block select-none cursor-default ${className}`}
    >
      {displayText}
    </span>
  );
}
