"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface InteractiveImageStackProps {
  fallbackImages?: string[];
  className?: string;
  isRevealed?: boolean;
}

const ROTATIONS = [4, -8, 8, -5, 6, -7, 9, -4];

// Campus first, then the convocation photo, then anything else in the folder, portrait last.
const imageRank = (src: string) => {
  const name = src.toLowerCase();
  if (name.includes("muj")) return 0;
  if (name.includes("convocation")) return 1;
  if (name.includes("portrait")) return 3;
  return 2;
};

const sortTimelineImages = (images: string[]) =>
  [...images].sort((a, b) => imageRank(a) - imageRank(b));

export default function InteractiveImageStack({
  fallbackImages = [
    "/media/timeline-media/MUJ.jpg",
    "/media/timeline-media/convocation.webp",
    "/media/timeline-media/podium.webp",
    "/media/timeline-media/portrait.png"
  ],
  className = "",
  isRevealed = false,
}: InteractiveImageStackProps) {
  const [deck, setDeck] = useState<string[]>([]);
  const [originalOrder, setOriginalOrder] = useState<string[]>([]);
  const [isSwiping, setIsSwiping] = useState(false);

  // Fetch images from the API on mount
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch("/api/timeline-images");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const sortedData = sortTimelineImages(data);
            setDeck(sortedData);
            setOriginalOrder(sortedData);
            return;
          }
        }
      } catch (err) {
        console.warn("Failed to fetch timeline images, using fallback:", err);
      }
      
      // Sort fallback images
      const sortedFallback = sortTimelineImages(fallbackImages);
      setDeck(sortedFallback);
      setOriginalOrder(sortedFallback);
    };

    fetchImages();
  }, []);

  const handleTap = () => {
    if (deck.length <= 1 || isSwiping) return;
    
    setIsSwiping(true);
    
    // Swipe animation timing (matches transition duration)
    setTimeout(() => {
      setDeck((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
      setIsSwiping(false);
    }, 400);
  };

  if (deck.length === 0) return null;

  return (
    <div 
      className={`relative cursor-pointer select-none group ${className}`}
      onClick={handleTap}
      style={{ width: "400px", height: "400px" }}
      data-cursor="large"
    >
      {deck.map((src, index) => {
        const isTop = index === 0;
        const total = deck.length;
        
        // Dynamic stack layer calculations
        const zIndex = total - index;
        const scale = 1 - index * 0.035;
        const yOffset = index * -20;
        const rotation = isTop && isSwiping ? 8 : ROTATIONS[index % ROTATIONS.length];
        const xOffset = isTop && isSwiping ? 220 : 0;
        const yAdjust = isTop && isSwiping ? -40 : yOffset;
        const scaleAdjust = isTop && isSwiping ? 0.9 : scale;
        const opacity = index >= 3 ? 0 : 1; // Keep swiped card opaque as it shuffles to the back

        const absoluteNumber = originalOrder.indexOf(src) + 1;

        return (
          <motion.div
            key={src}
            className="absolute inset-0 bg-paper border border-ink/10 rounded-[32px] p-4 shadow-[0_16px_40px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col justify-between"
            style={{ 
              zIndex,
              transformOrigin: "bottom center"
            }}
            animate={{
              x: xOffset,
              y: yAdjust,
              scale: scaleAdjust,
              rotate: rotation,
              opacity,
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 24,
            }}
          >
            {/* Image Wrapper */}
            <div className="relative w-full h-[90%] rounded-[20px] overflow-hidden bg-ink/5 border border-ink/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={src} 
                alt={`Timeline gallery image ${index}`}
                style={{
                  filter: isRevealed ? "grayscale(0%)" : undefined,
                }}
                className={`w-full h-full object-cover select-none pointer-events-none transition-[filter] duration-700 ease-out ${
                  isRevealed ? "grayscale-0" : "grayscale group-hover:grayscale-0"
                }`}
              />
            </div>
            
            {/* Card Footer / indicator */}
            <div className="flex justify-center items-center py-1 font-mono text-[10px] text-ink/40">
              <span>[ {absoluteNumber || index + 1} / {total} ]</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
