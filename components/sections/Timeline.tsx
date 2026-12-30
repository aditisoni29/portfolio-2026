"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, MotionValue, useMotionValueEvent } from "framer-motion";
import { TIMELINE_DATA, TimelineEntry } from "@/content/timeline";
import InteractiveImageStack from "@/components/ui/InteractiveImageStack";
import TimelineMetrics from "@/components/ui/TimelineMetrics";

const ITEM_FRACTIONS = [0.08, 0.16, 0.27, 0.37, 0.51, 0.62, 0.75, 0.90];


// Unique vibrant glow colors for each checkpoint
const MARKER_COLORS = [
  "#FF3366", // Vivid Pink/Red
  "#33CCFF", // Cyan/Blue
  "#FFCC00", // Yellow/Gold
  "#33FF66", // Neon Green
  "#9933FF", // Purple
  "#FF6633", // Orange
  "#00FFCC", // Mint
  "#FF33CC"  // Magenta
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  
  const [isRevealed, setIsRevealed] = useState(false);
  const [pathLength, setPathLength] = useState(0);
  const pathLengthMV = useMotionValue(0);
  
  const [itemPositions, setItemPositions] = useState<{ x: number; y: number }[]>([]);
  const [endPoint, setEndPoint] = useState<{ x: number; y: number } | null>(null);
  
  // Dynamically calculate mask gap size based on real rendered position and bounds
  const [itemMaskRects, setItemMaskRects] = useState<{top: number, bottom: number, left: number, right: number}[]>(
    new Array(ITEM_FRACTIONS.length).fill({ top: -100, bottom: 500, left: -50, right: 150 }) // Conservative large placeholder
  );

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Offset makes the scroll progress map exactly as the section passes the center of the screen
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Track when Timeline title word arrives at the top of the screen visually
  const { scrollYProgress: titleProgress } = useScroll({
    target: titleRef,
    offset: ["start end", "start 60px"]
  });

  useMotionValueEvent(titleProgress, "change", (latest) => {
    setIsRevealed(latest >= 0.95);
  });

  useEffect(() => {
    if (titleRef.current) {
      const rect = titleRef.current.getBoundingClientRect();
      if (rect.top <= 120) {
        setIsRevealed(true);
      }
    }
  }, []);

  // Adding a spring for smooth line drawing and dot tracking
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 70, damping: 20, restDelta: 0.001 });

  // Calculate path length, item positions, and endpoint on mount
  useEffect(() => {
    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      setPathLength(length);
      pathLengthMV.set(length);

      const positions = ITEM_FRACTIONS.map(fraction => {
        const point = pathRef.current!.getPointAtLength(fraction * length);
        return { x: point.x, y: point.y };
      });
      setItemPositions(positions);

      const endPt = pathRef.current.getPointAtLength(length);
      setEndPoint({ x: endPt.x, y: endPt.y });
    }
  }, [pathLengthMV]);

  // Separate effect for measuring heights after cards are rendered
  useEffect(() => {
    if (itemPositions.length === 0) return;

    const measureHeights = () => {
      if (!containerRef.current || !pathRef.current) return;
      
      // We must measure relative to the SVG container itself to perfectly map to viewBox units
      const svgElement = pathRef.current.ownerSVGElement;
      if (!svgElement) return;
      
      const svgRect = svgElement.getBoundingClientRect();
      const heightPx = svgRect.height;
      if (heightPx === 0) return;
      
      const ratio = heightPx / 400; // viewBox height is 400
      
      const newRects = ITEM_FRACTIONS.map((_, i) => {
        const cardEl = cardRefs.current[i];
        if (!cardEl) return { top: -100, bottom: 500, left: -50, right: 150 }; // fallback if not measured

        const cardRect = cardEl.getBoundingClientRect();
        
        // Measure real top/bottom/left/right relative to the SVG bounding box
        const realTop = cardRect.top - svgRect.top;
        const realBottom = cardRect.bottom - svgRect.top;
        const realLeft = cardRect.left - svgRect.left;
        const realRight = cardRect.right - svgRect.left;

        if (realTop === 0 && realBottom === 0) return { top: -100, bottom: 500, left: -50, right: 150 }; // fallback

        // Add small fixed padding to the text block's real edges
        const paddedTopPx = realTop - 0;
        const paddedBottomPx = realBottom + 0;
        const paddedLeftPx = realLeft - 0;
        const paddedRightPx = realRight + 0;

        const widthRatio = svgRect.width / 100;

        return {
          top: paddedTopPx / ratio,
          bottom: paddedBottomPx / ratio,
          left: paddedLeftPx / widthRatio,
          right: paddedRightPx / widthRatio
        };
      });

      setItemMaskRects(newRects);
    };

    // Need a small timeout to let the DOM paint
    const initialTimeout = setTimeout(measureHeights, 50);

    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(measureHeights, 200);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(initialTimeout);
      clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
    };
  }, [itemPositions]);

  // Use a simple 0-to-1 transform mapping smoothProgress natively for the line draw
  const dashOffset = useTransform(smoothProgress, [0, 1], [1, 0]);

  // Native motion values for dot coordinates, deriving directly from smoothProgress
  const dotX = useTransform(() => {
    if (!pathRef.current) return "50%";
    const p = smoothProgress.get();
    const l = pathLengthMV.get();
    if (l === 0) return "50%";
    const pt = pathRef.current.getPointAtLength(p * l);
    return `${pt.x}%`;
  });

  const dotY = useTransform(() => {
    if (!pathRef.current) return "0%";
    const p = smoothProgress.get();
    const l = pathLengthMV.get();
    if (l === 0) return "0%";
    const pt = pathRef.current.getPointAtLength(p * l);
    return `${(pt.y / 400) * 100}%`;
  });

  // Hook calls for the closing beat animation - widened scroll range for a slower, smoother reveal
  const closingOpacity = useTransform(smoothProgress, [0.91, 0.98], [0, 1]);
  const closingY = useTransform(smoothProgress, [0.91, 0.98], [24, 0]);

  // Handwriting mask reveal for "To be continued..." across a longer scroll distance
  const revealProgress = useTransform(smoothProgress, [0.92, 0.99], [0, 100]);
  const maskImage = useTransform(revealProgress, (v) => 
    `linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) ${v}%, rgba(0,0,0,0) ${v + 20}%, rgba(0,0,0,0) 100%)`
  );

  return (
    <div id="timeline" ref={containerRef} className="relative w-full bg-paper text-ink pt-24 sm:pt-32 pb-20 sm:pb-32 overflow-x-clip px-2 sm:px-4 md:px-8" style={{ minHeight: "440vh" }}>
      
      {/* Title & Mobile Image Stack */}
      <div className="w-full flex flex-col items-center justify-center mb-12 sm:mb-24 relative z-20">
        <h1 ref={titleRef} className="font-display text-5xl md:text-7xl italic font-bold text-ink text-center">
          Timeline
        </h1>

        {/* STRICTLY Mobile-Only: Image Stack placed directly below the Timeline header */}
        <div className="lg:hidden flex justify-center w-full mt-6 mb-2 relative z-20 pointer-events-auto">
          <div className="scale-[0.72] sm:scale-85 origin-top">
            <InteractiveImageStack isRevealed={isRevealed} />
          </div>
        </div>
      </div>

      {/* SVG Container bounds: starts at top-[480px] on mobile (below image stack), top-64 on desktop */}
      <div className="absolute top-[480px] lg:top-64 left-0 w-full bottom-[440px] lg:bottom-32 z-10">
        {/* SVG Path */}
        <svg
          viewBox="0 0 100 400"
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <mask id="timeline-mask">
              <rect x="0" y="0" width="100" height="400" fill="white" />
              {/* Punch out gaps at each item position based on actual text block top/bottom/left/right */}
              {itemPositions.map((_, i) => {
                const rectBounds = itemMaskRects[i] || { top: -100, bottom: 500, left: -50, right: 150 };
                const h = rectBounds.bottom - rectBounds.top;
                const w = rectBounds.right - rectBounds.left;
                return (
                  <rect key={i} x={rectBounds.left} y={rectBounds.top} width={Math.max(0, w)} height={Math.max(0, h)} fill="black" />
                );
              })}
            </mask>
          </defs>

          {/* Layer 1: Glow layer (No mask, drawn continuously) */}
          <motion.path
            pathLength="1"
            d="M 50 0 C 90 30, 90 70, 50 100 C 10 130, 10 170, 50 200 C 90 230, 90 270, 50 300 C 10 330, 10 370, 50 400"
            fill="none"
            stroke="white"
            strokeWidth="2"
            style={{
              strokeDasharray: 1,
              strokeDashoffset: dashOffset,
              filter: "blur(4px)",
              opacity: 0.5
            }}
          />

          {/* Layer 2: Solid line (Masked to avoid text) */}
          <motion.path
            ref={pathRef}
            pathLength="1"
            d="M 50 0 C 90 30, 90 70, 50 100 C 10 130, 10 170, 50 200 C 90 230, 90 270, 50 300 C 10 330, 10 370, 50 400"
            fill="none"
            stroke="white"
            strokeWidth="0.4"
            mask="url(#timeline-mask)"
            style={{
              strokeDasharray: 1,
              strokeDashoffset: dashOffset
            }}
          />
        </svg>

        {/* Traveling dot (Rendered as HTML div mapped to motion values directly) */}
        {pathLength > 0 && (
          <motion.div
            className="absolute bg-white rounded-full pointer-events-none z-20"
            style={{
              width: "12px",
              height: "12px",
              left: dotX,
              top: dotY,
              transform: "translate(-50%, -50%)",
              boxShadow: "0 0 12px 3px rgba(255, 255, 255, 0.8)",
              willChange: "top, left"
            }}
          />
        )}

        {/* Timeline Entries */}
        {itemPositions.length > 0 && TIMELINE_DATA.map((item, index) => {
          const fraction = ITEM_FRACTIONS[index];
          const pos = itemPositions[index];
          
          return (
            <TimelineCard 
              key={index} 
              item={item} 
              pos={pos} 
              fraction={fraction} 
              progress={smoothProgress} 
              cardRef={(el) => { cardRefs.current[index] = el; }}
              index={index}
            />
          );
        })}

        {/* Dynamic Interactive Image Stack beside B.Tech (0) and A3Logics (1) - DESKTOP ONLY */}
        {itemPositions.length >= 2 && (
          <div 
            className="fit-photos absolute hidden lg:block pointer-events-auto"
            style={{
              left: "8vw",
              top: `${((itemPositions[0].y + itemPositions[1].y) / 2 / 400) * 100}%`,
              transform: "translateY(-50%)",
              zIndex: 30
            }}
          >
            <InteractiveImageStack isRevealed={isRevealed} />
          </div>
        )}

        {/* Dynamic Interactive Metrics Collage beside Nvidia card (index 7) - DESKTOP ONLY */}
        {itemPositions.length >= 8 && (
          <div 
            className="absolute hidden lg:block pointer-events-auto"
            style={{
              right: "8vw",
              top: `${(itemPositions[7].y / 400) * 100}%`,
              transform: "translateY(-50%)",
              zIndex: 30
            }}
          >
            <TimelineMetrics />
          </div>
        )}

        {/* Closing Beat - DESKTOP ONLY */}
        {endPoint && (
          <motion.div 
            className="absolute hidden lg:flex flex-col justify-center items-center pointer-events-none w-max"
            style={{
              left: `${endPoint.x}%`,
              top: `${(endPoint.y / 400) * 100}%`,
              transform: "translate(-50%, -50%)",
              opacity: closingOpacity,
              y: closingY
            }}
          >
            <motion.h2 
              style={{ maskImage, WebkitMaskImage: maskImage }}
              className="fit-closing font-display text-4xl md:text-5xl lg:text-7xl italic font-black tracking-tight text-ink"
            >
              To be continued...
            </motion.h2>
          </motion.div>
        )}
      </div>

      {/* STRICTLY Mobile-Only: "To be continued..." and Metrics placed centered after the dot end and before Certifications */}
      <div className="lg:hidden absolute bottom-6 inset-x-0 flex flex-col items-center justify-center w-full z-30 pointer-events-auto px-4 gap-6">
        <motion.div
          style={{ opacity: closingOpacity, y: closingY }}
          className="flex justify-center items-center w-full text-center px-4"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl italic font-black tracking-tight text-ink text-center select-none">
            To be continued...
          </h2>
        </motion.div>

        <div className="scale-[0.82] sm:scale-90 origin-center max-w-[95vw] flex justify-center">
          <TimelineMetrics />
        </div>
      </div>
    </div>
  );
}

const renderTitle = (title: string) => {
  if (title.includes("Nvidia")) {
    const parts = title.split("Nvidia");
    return (
      <>
        {parts[0]}
        <span style={{ color: "#89b93d" }}>Nvidia</span>
        {parts[1]}
      </>
    );
  }
  return title;
};

// First match wins. Each keyword is looked for in the entry's title.
const LOGOS: [keyword: string, path: string][] = [
  ["manipal", "/media/logos/MUJ.jpg"],
  ["a3logics", "/media/logos/A3Logics.webp"],
  ["bobble", "/media/logos/Bobble AI logo.png"],
  ["smart india", "/media/logos/SIH.png"],
  ["bharat datacenter", "/media/logos/Bharatdatacenter.png"],
  ["luthra", "/media/logos/Luthra.png"],
  ["spectrum", "/media/logos/Spectrum.png"],
  ["zensar", "/media/logos/Zensar Technologies.webp"],
];

const getLogoPath = (title: string): string | null => {
  const lower = title.toLowerCase();
  return LOGOS.find(([keyword]) => lower.includes(keyword))?.[1] ?? null;
};

function TimelineCard({ 


  item, 
  pos, 
  fraction, 
  progress,
  cardRef,
  index
}: { 
  item: TimelineEntry; 
  pos: { x: number; y: number };
  fraction: number;
  progress: MotionValue<number>;
  cardRef: React.Ref<HTMLDivElement>;
  index: number;
}) {
  // Reveal when the line approaching this card's fraction
  const startReveal = Math.max(0, fraction - 0.1);
  const endReveal = Math.min(1, fraction);
  
  const opacity = useTransform(progress, [startReveal, endReveal], [0, 1]);
  const yOffset = useTransform(progress, [startReveal, endReveal], [20, 0]);

  // Determine side based on x position. If x >= 50, it's on the right curve, so put text on left.
  const isRightSide = pos.x >= 50;
  const logoPath = getLogoPath(item.title);

  // Step-like transform for persistent marker visibility (dot appears instantly when crossed)
  const markerOpacity = useTransform(progress, [Math.max(0, fraction - 0.001), fraction], [0, 1]);
  
  // Smooth fade-in and bottom-to-up pop animation for the pin SVG
  const popStart = Math.max(0, fraction - 0.025);
  const pinOpacity = useTransform(progress, [popStart, fraction], [0, 1]);
  const pinScale = useTransform(progress, [popStart, fraction], [0.3, 1]);
  const pinY = useTransform(progress, [popStart, fraction], ["0%", "-100%"]);

  const markerColor = MARKER_COLORS[index % MARKER_COLORS.length];

  return (
    <>
      {/* Persistent scroll-linked marker */}
      <motion.div
        className="absolute bg-white rounded-full pointer-events-none z-10"
        style={{
          width: "8px",
          height: "8px",
          left: `${pos.x}%`,
          top: `${(pos.y / 400) * 100}%`,
          transform: 'translate(-50%, -50%)',
          boxShadow: `0 0 12px 3px ${markerColor}`,
          opacity: markerOpacity
        }}
      />
      
      {/* Location Pin SVG Pop-up directly above the dot */}
      <motion.div
        className="absolute pointer-events-none z-20"
        style={{
          left: `${pos.x}%`,
          top: `calc(${(pos.y / 400) * 100}% - 8px)`, // 8px gap above the dot center
          x: "-50%",
          y: pinY, // Starts slightly lower and pops up to -100% (sitting above the point)
          scale: pinScale,
          opacity: pinOpacity, // <-- Updated from markerOpacity to pinOpacity
          color: markerColor,
          filter: `drop-shadow(0 0 8px ${markerColor})`,
          transformOrigin: "bottom center"
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 21C15.5 17.4 19 14.1764 19 10.2C19 6.22355 15.866 3 12 3C8.13401 3 5 6.22355 5 10.2C5 14.1764 8.5 17.4 12 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 12C13.1046 12 14 11.1046 14 10C14 8.89543 13.1046 8 12 8C10.8954 8 10 8.89543 10 10C10 11.1046 10.8954 12 12 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
      
      <div 
        className="absolute pointer-events-none"
        style={{
          left: `${pos.x}%`,
          top: `${(pos.y / 400) * 100}%`,
          transform: 'translateY(-50%)',
          zIndex: 10
        }}
      >
        {logoPath && (
          <motion.div
            className="absolute pointer-events-none hidden md:flex items-center justify-center"
            style={{
              margin: 0,
              opacity,
              y: yOffset,
              x: isRightSide 
                ? (index === 0 ? '48px' : '36px') 
                : (index === 0 ? 'calc(-100% - 48px)' : 'calc(-100% - 36px)'), // Make logos after MUJ closer to S-curve line (and MUJ closer using 48px)
              top: '-4px', // Centered vertically with the title header
              width: 'max-content',
              height: 'max-content',
              overflow: 'visible',
              borderRadius: '0px',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={logoPath} 
              alt={`${item.title} logo`} 
              className={`fit-logo select-none pointer-events-none ${
                logoPath.includes("Spectrum")
                  ? "h-20 w-auto object-contain rounded-sm" // Enlarge Spectrum + Nvidia logo
                  : logoPath.includes("MUJ")
                  ? "h-16 w-auto object-contain rounded-none" // Remove cropping completely (rounded-none)
                  : "h-16 w-auto object-contain rounded-lg" // Other logos
              }`}
            />
          </motion.div>
        )}

        <motion.div
          ref={cardRef}
          className={`flex flex-col relative w-[42vw] max-w-[200px] sm:max-w-[260px] md:max-w-[320px] break-words ${
            isRightSide ? 'items-end text-right' : 'items-start text-left'
          }`}
          style={{
            margin: 0,
            padding: 0,
            border: 'none',
            background: 'transparent',
            opacity,
            y: yOffset,
            x: isRightSide ? 'calc(-100% - clamp(14px, 3.5vw, 48px))' : 'clamp(14px, 3.5vw, 48px)',
          }}
        >
          <div className={`font-mono text-[10px] sm:text-xs md:text-sm text-ink/60 mb-0.5 flex items-center gap-1.5 sm:gap-2 flex-wrap ${isRightSide ? 'justify-end' : 'justify-start'}`}>
            <span>[{item.year}]</span>
            {item.eyebrow && (
              <>
                <span className="opacity-40">·</span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-widest border border-ink/20 rounded-full px-1.5 sm:px-2 py-0.5 font-bold leading-none">{item.eyebrow}</span>
              </>
            )}
          </div>
          <div className={`font-display font-bold text-sm sm:text-base md:text-xl text-ink leading-snug break-words ${item.type === 'description' ? 'mb-1' : ''}`}>
            {renderTitle(item.title)}
          </div>
          {item.type === "description" && item.description && (
            <div 
              className="font-body text-xs sm:text-sm md:text-base text-ink/80 leading-relaxed break-words"
              style={{ textAlign: isRightSide ? 'right' : 'left' }}
            >
              {item.description}
            </div>
          )}
        </motion.div>
      </div>


    </>
  );
}
