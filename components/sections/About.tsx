"use client";

import { aboutData } from "@/content/about";
import Section from "@/components/ui/Section";
import BlurReveal from "@/components/ui/BlurReveal";

export default function About() {
  return (
    // Outer wrapper: no background so Hero video shows through the overlap area.
    // -mt-32 pulls About up by 128px to overlap the very bottom of Hero.
    <div className="relative w-full z-30 -mt-32 text-ink pointer-events-none">

      {/* ── BLEED BRIDGE: video shows through transparent top, fades to paper ── */}
      <div className="h-32 w-full bg-gradient-to-b from-transparent via-paper/60 to-paper pointer-events-none" />

      {/* Content sits on a solid paper background, fully opaque below the fade */}
      <div className="bg-paper overflow-hidden pointer-events-auto">
        {/* 
          Natural height container (min-h-screen) so users can scroll downward through the full About content
          before Specialization rolls upward from the bottom of the section.
        */}
        <Section
        id="about"
        className="!bg-transparent !min-h-fit"
        innerClassName="flex flex-col py-4 sm:py-4 md:py-4"
      >
        {/* Top / Main Editorial Presentation Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-2 sm:mt-6">
          {/* Left Column: Massive Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-ink/60 mb-3 sm:mb-4 inline-flex items-center gap-3">
              <span className="w-8 sm:w-12 h-[1px] bg-ink/40 inline-block flex-shrink-0" />
              <span>{aboutData.eyebrow}</span>
            </div>
            
            <h2 className="flex flex-col mb-4 sm:mb-6">
              <BlurReveal
                text={aboutData.headlineLine1}
                className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.88] tracking-tight text-ink"
                viewportAmount={0.3}
              />
              <BlurReveal
                text={aboutData.headlineLine2Italic}
                className="font-display italic text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.88] tracking-normal text-ink/90 mt-1"
                delayOffset={aboutData.headlineLine1.length * 0.02}
                viewportAmount={0.3}
              />
            </h2>

            <p className="font-mono text-base sm:text-lg md:text-xl font-semibold uppercase tracking-wide text-ink/85 leading-snug max-w-2xl">
              {aboutData.summary}
            </p>
          </div>

          {/* Right Column: Editorial Narrative & Bio */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-6 lg:pt-8 border-l border-ink/15 pl-0 lg:pl-8">
            {aboutData.narrativeParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="font-body text-sm sm:text-base md:text-lg leading-relaxed text-ink/80 font-normal"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </Section>
      </div>
    </div>
  );
}
