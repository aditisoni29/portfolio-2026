"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent } from "framer-motion";

interface ScrollTextRevealProps {
  text: string;
  mode?: "word" | "character";
  className?: string;
  style?: React.CSSProperties;
}

export default function ScrollTextReveal({
  text,
  mode = "word",
  className = "",
  style = {},
}: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Start revealing when the text enters the bottom of the viewport, and finish by end center
    offset: ["start end", "end center"],
  });

  // Track max progress to lock the reveal state on forward scroll
  const maxProgress = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > maxProgress.get()) {
      maxProgress.set(latest);
    }
  });

  const progressToUse = useSpring(maxProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const renderText = () => {
    if (!text) return null;
    let items: string[] = [];

    if (mode === "character") {
      items = text.split("");
    } else {
      // Split into exact word blocks and space blocks
      items = text.match(/([\S]+|\s+)/g) || [];
    }

    let totalValids = 0;
    items.forEach((item) => {
      if (item.trim().length > 0) totalValids++;
    });

    let currentIdx = 0;
    return items.map((itemStr, idx) => {
      // Render spaces and line breaks natively
      if (itemStr.trim().length === 0 && itemStr !== "\n") {
        return <React.Fragment key={`${mode}-space-${idx}`}>{itemStr}</React.Fragment>;
      }
      if (itemStr === "\n") {
        return <br key={`${mode}-br-${idx}`} />;
      }

      const start = currentIdx / Math.max(totalValids, 1);
      const end = (currentIdx + 1) / Math.max(totalValids, 1);
      currentIdx++;

      return (
        <RevealItem
          key={`${mode}-${idx}`}
          progress={progressToUse}
          range={[start, end]}
        >
          {itemStr}
        </RevealItem>
      );
    });
  };

  return (
    <span ref={containerRef} className={className} style={style}>
      {renderText()}
    </span>
  );
}

interface RevealItemProps {
  children: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  progress: any;
  range: [number, number];
}

function RevealItem({ children, progress, range }: RevealItemProps) {
  // Animating opacity naturally works across all text colors and light/dark theme shifts
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }} className="inline-block">{children}</motion.span>;
}
