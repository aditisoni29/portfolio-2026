"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { profileData } from "@/content/profile";
import Section from "@/components/ui/Section";

// ── CUSTOMIZE HERO TYPOGRAPHY & FONT SIZES HERE ──────────────────────────────
// To customize or adjust the scale of the Hero section typography, modify the
// classes in this configuration object.
//
// Note on "5x scale": We use responsive viewport width (vw) and clamp units so
// that the first name renders at ~350px–450px on widescreen desktops (~5x larger than
// standard text-8xl / 96px) while dynamically scaling down on tablets/mobile to
// prevent overflow clipping.
export const HERO_TYPOGRAPHY_CONFIG = {
  // Eyebrow label at the top — corner-tag style with inline fit-content sizing and added top margin
  eyebrow: "font-mono text-xs sm:text-sm md:text-base lg:text-lg uppercase tracking-[0.25em] text-ink/60 mb-4 mt-2 sm:mt-4 inline-flex items-center gap-3.5 w-fit",

  // Centerpiece First Name — hyper-oversized brutalist display scale
  firstName: "font-display text-[12vw] sm:text-[13.5vw] md:text-[14.5vw] lg:text-[15vw] xl:text-[12.5vw] font-black leading-[0.82] tracking-tighter text-ink block",

  // Last Name — placed just below, in italics, ~8% smaller, editorial elegance
  lastName: "font-display italic text-[11vw] sm:text-[12.4vw] md:text-[13.3vw] lg:text-[13.8vw] xl:text-[11.5vw] font-bold leading-[0.82] tracking-tight text-ink block mt-1 sm:mt-2 pb-2 sm:pb-4",

  // Tagline — 2.5x to 3x scale increase
  tagline: "font-mono text-lg sm:text-xl md:text-2xl lg:text-3xl uppercase tracking-widest text-ink/80 mb-6 max-w-5xl leading-tight font-semibold",
};

// ── CUSTOMIZE HERO BACKGROUND VIDEO & SCRIM OVERLAY HERE ─────────────────────
// To adjust which video is shown or how the off-white soft-brutalist scrim
// blends with the text and background, modify these settings:
export const HERO_BACKGROUND_CONFIG = {
  // Path to background video in /public/media
  videoPath: "/media/trees-1-video.mp4",

  // Poster shown while the video loads — must be the video's own first frame
  // (regenerate it whenever the video changes) so there is no visual jump
  imagePath: "/media/trees-1-video-poster.jpg",

  // Object position for centering/anchoring the video composition (e.g. "object-center", "object-top")
  objectPosition: "object-center",

  // Grayscale & high contrast filter applied to maintain pure B&W monochrome soft brutalism
  imageFilterClass: "grayscale contrast-[1.25] brightness-100",

  // Layered Scrim Overlays (z-10): Reduced to showcase crystal-clear mountains on the right
  // while keeping a solid paper wash on the left directly behind the text reading measure.
  scrimBase: "bg-transparent",
  scrimHorizontal: "bg-gradient-to-r from-paper via-paper/90 via-50% to-transparent w-full md:w-3/4 lg:w-2/3 xl:w-3/5",
  scrimVertical: "bg-gradient-to-b from-paper/40 via-transparent to-transparent",
};
// ─────────────────────────────────────────────────────────────────────────────

export default function Hero() {
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      if (typeof window !== "undefined" && window.__loaderCompleted) {
        setLoaderDone(true);
      }
    });
    const handleLoaderComplete = () => setLoaderDone(true);
    window.addEventListener("loader-complete", handleLoaderComplete);
    return () => window.removeEventListener("loader-complete", handleLoaderComplete);
  }, []);

  // ── Choreography Timing & Durations ─────────────────────────────────────────
  // Ultra-slow, hypnotic museum-exhibition pacing. The name block reveals in a long 5.0s sweep,
  // while the tagline, bio, and scroll cue emerge simultaneously alongside it.
  const nameDuration = 5.0;

  const taglineDelay = 0.4;
  const taglineDuration = 1.8;

  // Gentle editorial ease-out curve used consistently across all four stages
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  // Parallax removed as per user request — text remains completely static.

  // ── Animation Variants ──────────────────────────────────────────────────────
  const rootContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        // We drive child delays explicitly via calculated timeline delays
        // so each beat is precisely choreographed without overlapping.
      },
    },
  };

  const eyebrowVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2,
        duration: 1.8,
        ease: editorialEase,
      },
    },
  };

  const nameContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0, // All lines revealed simultaneously in one full-block sweep
        delayChildren: 0.15,
      },
    },
  };

  // Stage 1a: Full-block left-to-right curtain reveal via clipPath inset
  const nameRevealVariants = {
    hidden: {
      clipPath: "inset(-50% 100% -50% 0%)",
      opacity: 0,
    },
    visible: {
      clipPath: "inset(-50% 0% -50% 0%)",
      opacity: 1,
      transition: {
        duration: nameDuration,
        ease: editorialEase,
      },
    },
  };

  // Stage 2: Tagline (secondary beat, quieter motion)
  const taglineVariants = {
    hidden: {
      opacity: 0,
      y: 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: taglineDelay,
        duration: taglineDuration,
        ease: editorialEase,
      },
    },
  };

  return (
    <Section
      id="hero"
      className="relative !min-h-[100dvh] !h-[100dvh] overflow-hidden"
      innerClassName="flex flex-col justify-center my-auto py-12 sm:py-16 md:py-20 relative z-40"
    >
      {/* ── LAYER 0: BACKGROUND VIDEO (Lowest layer behind everything) ──────── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={HERO_BACKGROUND_CONFIG.imagePath}
          className={`w-full h-full object-cover ${HERO_BACKGROUND_CONFIG.objectPosition} ${HERO_BACKGROUND_CONFIG.imageFilterClass}`}
        >
          <source src={HERO_BACKGROUND_CONFIG.videoPath} type="video/mp4" />
        </video>
      </div>

      {/* ── LAYER 1: GRADIENT SCRIM OVERLAYS (z-10) ─────────────────────────── */}
      {/* Top fade gradient: eliminates hard top cut-off */}
      <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-paper via-paper/70 to-transparent z-10 pointer-events-none" />

      {/* Horizontal scrim: strongest directly behind the left-aligned text column, fading toward right edge */}
      <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/90 via-50% to-transparent w-full md:w-3/4 lg:w-2/3 z-10 pointer-events-none" />

      {/* Bottom fade gradient: seamlessly transitions into the paper color of the About section */}
      <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-paper via-paper/85 to-transparent z-10 pointer-events-none" />

      {/* ── LAYER 2: EXISTING HERO TEXT CONTENT & ANIMATIONS (z-40) ─────────── */}
      {/*
        whileInView="visible" viewport={{ once: true, amount: 0.1 }} ensures exact SSR
        hydration matching while playing the entrance choreography only once on mount.
      */}
      <motion.div
        variants={rootContainerVariants}
        initial="hidden"
        whileInView={loaderDone ? "visible" : "hidden"}
        viewport={{ once: true, amount: 0.1 }}
        className="w-full relative z-40"
      >
        {/* Eyebrow label — small corner-tag style with inline horizontal rule */}
        <motion.div
          variants={eyebrowVariants}
          className={HERO_TYPOGRAPHY_CONFIG.eyebrow}
        >
          <span className="w-10 sm:w-14 h-[1px] bg-ink/40 inline-block flex-shrink-0" />
          <span>{profileData.role}</span>
        </motion.div>

        {/* Stage 1: Hero headline — full-block left-to-right reveal */}
        <motion.h1
          variants={nameContainerVariants}
          className="relative w-fit mb-4 sm:mb-8 md:mb-10 flex flex-col"
        >
          {/* Full-block left-to-right curtain reveal */}
          <motion.div variants={nameRevealVariants} className="w-full">
            <div className="py-2 sm:py-4 overflow-visible">
              <span className={HERO_TYPOGRAPHY_CONFIG.firstName}>
                {profileData.name}
              </span>
              {profileData.lastName && (
                <span className={HERO_TYPOGRAPHY_CONFIG.lastName}>
                  {profileData.lastName}
                </span>
              )}
            </div>
          </motion.div>
        </motion.h1>

        {/* Stage 2: Circular Resume Button (Left) & Tagline (Right) — Side by Side with minimal gap */}
        <motion.div
          variants={taglineVariants}
          className="flex flex-row items-center gap-3 sm:gap-6 md:gap-8 max-w-6xl"
        >
          {/* Circular Resume Button */}
          <a
            href={profileData.resumePath || "/resume.pdf"}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex-shrink-0 flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-full border border-ink/25 bg-transparent hover-invert overflow-hidden cursor-pointer select-none transition-all duration-300 relative z-50 pointer-events-auto"
            data-cursor="large"
            aria-label="Open Resume"
          >
            <span className="font-mono text-[10px] sm:text-xs md:text-sm uppercase tracking-widest mb-0.5 sm:mb-1 transition-colors">
              Resume
            </span>
            <span className="font-display text-lg sm:text-xl md:text-2xl font-light transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 ease-[0.16,1,0.3,1]">
              ↗
            </span>
          </a>

          {/* Tagline */}
          <p className={`${HERO_TYPOGRAPHY_CONFIG.tagline} !mb-0`}>
            {profileData.tagline}
          </p>
        </motion.div>
      </motion.div>
    </Section>
  );
}
