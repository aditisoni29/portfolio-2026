"use client";

import React from "react";
import { motion } from "framer-motion";

interface BlurRevealProps {
  text: string;
  className?: string;
  delayOffset?: number;
  charDelay?: number;
  duration?: number;
  viewportAmount?: number;
  as?: "span" | "div" | "h2" | "h3" | "h4" | "p";
  justify?: "start" | "center" | "end";
}

export default function BlurReveal({
  text,
  className = "",
  delayOffset = 0,
  charDelay = 0.02,
  duration = 0.5,
  viewportAmount = 0.3,
  as = "span",
  justify = "start",
}: BlurRevealProps) {
  const words = text.split(" ");
  let charCount = 0;

  const justifyClass =
    justify === "end"
      ? "justify-end"
      : justify === "center"
      ? "justify-center"
      : "justify-start";

  const MotionComponent = motion[as] as React.ElementType;

  return (
    <MotionComponent
      className={`flex flex-wrap ${justifyClass} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: viewportAmount }}
    >
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.25em]">
          {word.split("").map((char, cIdx) => {
            const delay = delayOffset + charCount * charDelay;
            charCount++;
            return (
              <motion.span
                key={cIdx}
                variants={{
                  hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                }}
                transition={{
                  duration,
                  delay,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </MotionComponent>
  );
}
