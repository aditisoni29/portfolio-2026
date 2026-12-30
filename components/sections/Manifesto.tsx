"use client";

import { useRef } from "react";
import { motion, useScroll, useMotionValueEvent, useTransform, useSpring } from "framer-motion";
import { useSlideshowContext } from "@/components/ui/SlideshowContext";
import { useThemeContext } from "@/components/ui/ThemeContext";
import ScrollTextReveal from "@/components/ui/ScrollTextReveal";
import BlurReveal from "@/components/ui/BlurReveal";

export default function Manifesto() {
  const { currentIndex } = useSlideshowContext();
  const sectionRef = useRef<HTMLDivElement>(null);
  const middleGridRef = useRef<HTMLDivElement>(null);
  const { setTheme } = useThemeContext();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "start start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // When scrolling into Manifesto, switch to light (latest >= 0.4), otherwise keep dark
    if (latest >= 0.4) {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  });

  // Option D: Scroll-drawn architectural divider lines (paced directly with middle section scroll)
  const { scrollYProgress: middleScrollProgress } = useScroll({
    target: middleGridRef,
    offset: ["start 65%", "center 35%"],
  });

  const smoothLineProgress = useSpring(middleScrollProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.001,
  });

  const scaleXLine = useTransform(smoothLineProgress, [0, 1], [0, 1]);
  const scaleYLine = useTransform(smoothLineProgress, [0, 1], [0, 1]);

  // Option C: Scroll-linked curtain reveal for right column
  const rightTopOpacity = useTransform(smoothLineProgress, [0.08, 0.45], [0.35, 1]);
  const rightTopY = useTransform(smoothLineProgress, [0.08, 0.45], [16, 0]);

  const rightBottomOpacity = useTransform(smoothLineProgress, [0.25, 0.65], [0.35, 1]);
  const rightBottomY = useTransform(smoothLineProgress, [0.25, 0.65], [16, 0]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative w-full min-h-[100vh] h-auto bg-paper text-ink p-2 sm:p-4 lg:p-6 flex flex-col shrink-0"
    >
      <div className="flex-1 w-full p-4 sm:p-6 lg:p-8 flex flex-col gap-6 relative">

        {/* Top Region */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 flex-1 items-start">
          {/* Top Left: Long Body Text */}
          <div className="w-full lg:col-span-1 flex flex-col">
            <p className="font-body text-sm sm:text-base md:text-lg leading-relaxed text-ink/80 font-normal text-justify">
              I like to study what already exists before I add to it. At Bharat Datacenter the first three weeks went on the site as it was: its components, its state, its sign-in flow. Building came after. That order has stayed with me. Name the parts, agree on what is shared, and only then start on the pages. Most of the later work becomes assembly, and the people who come next can follow what you did.
            </p>
          </div>

          {/* Top Right: Headline & Subheadline */}
          <div className="w-full lg:col-span-2 flex flex-col justify-start items-end text-right mt-8 lg:mt-0">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.88] tracking-tight text-ink mt-[-0.05em] max-w-full">
              My methodology
            </h2>
            <div className="w-full mt-4 lg:mt-8 border-b border-ink/20 pb-4">
              <BlurReveal
                text="Read before you write"
                as="h3"
                className="font-display italic font-normal tracking-widest text-ink text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl w-full"
                justify="end"
                viewportAmount={0.3}
              />
            </div>
            <p className="font-body text-sm sm:text-base md:text-lg leading-relaxed text-ink/80 font-normal mt-6 lg:mt-8 w-full lg:w-[85%] self-end">
              I have worked on design, on code, and on the data that models are trained on. In all three, the result was decided early, by how carefully the inputs were chosen and how clearly the rules were written down.
            </p>
          </div>
        </div>

        {/* Middle Region */}
        <div
          ref={middleGridRef}
          className="relative flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 py-6 lg:py-8 my-2 items-stretch"
        >
          {/* Option D: Scroll-Drawn Top & Bottom Architectural Divider Lines */}
          <motion.div
            style={{ scaleX: scaleXLine, transformOrigin: "left" }}
            className="absolute top-0 left-0 right-0 h-[1.5px] bg-ink pointer-events-none"
          />
          <motion.div
            style={{ scaleX: scaleXLine, transformOrigin: "right" }}
            className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-ink pointer-events-none"
          />

          {/* Col 1 - Option B: Interactive Technical Telemetry & HUD Visuals */}
          <div className="relative w-full lg:col-span-1 flex flex-col justify-between pb-8 lg:pb-0 lg:pr-6 gap-8 lg:gap-0">
            {/* Option D: Scroll-Drawn Right Vertical Divider */}
            <motion.div
              style={{ scaleY: scaleYLine, transformOrigin: "top" }}
              className="hidden lg:block absolute right-0 top-0 bottom-0 w-[1.5px] bg-ink pointer-events-none"
            />

            {/* Top Unit: Systems Thinking */}
            <div className="group/unit">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-ink/15">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-ink/70 uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>SYS_ARCH // ACTIVE</span>
                </div>
                {/* Interactive 3-node connected DAG SVG */}
                <svg width="60" height="18" viewBox="0 0 60 18" className="opacity-60 group-hover/unit:opacity-100 transition-opacity duration-300">
                  <line x1="8" y1="9" x2="30" y2="9" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" className="text-ink/60" />
                  <line x1="30" y1="9" x2="52" y2="9" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" className="text-ink/60" />
                  <circle cx="8" cy="9" r="3" fill="currentColor" className="text-ink/70" />
                  <circle cx="30" cy="9" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-ink" />
                  <circle cx="52" cy="9" r="3" fill="currentColor" className="text-ink/70" />
                  <circle cx="30" cy="9" r="1.5" fill="currentColor" className="text-emerald-500" />
                </svg>
              </div>

              <h4 className="font-display tracking-tight text-ink text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-[0.9] max-w-full">
                Systems <br className="hidden lg:block" />Thinking. <br className="hidden lg:block" />Relentless <br className="hidden lg:block" />Execution.
              </h4>
              <p className="font-body text-sm sm:text-base md:text-lg leading-relaxed text-ink/80 font-normal text-justify mt-4 lg:mt-6">
                Buttons, inputs and navigation come first, as one shared library. A new page is then mostly assembly.
              </p>
            </div>

            {/* Bottom Unit: Design for Clarity */}
            <div className="group/unit mt-4 lg:mt-auto">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-ink/15">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-ink/70 uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
                  <span>PRECISION // 1:1</span>
                </div>
                {/* Interactive precision focal reticle SVG */}
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="opacity-60 group-hover/unit:opacity-100 group-hover/unit:rotate-90 transition-all duration-500 text-ink">
                  <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2.5" />
                  <line x1="10" y1="1" x2="10" y2="5" stroke="currentColor" strokeWidth="1.2" />
                  <line x1="10" y1="15" x2="10" y2="19" stroke="currentColor" strokeWidth="1.2" />
                  <line x1="1" y1="10" x2="5" y2="10" stroke="currentColor" strokeWidth="1.2" />
                  <line x1="15" y1="10" x2="19" y2="10" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="10" cy="10" r="1.5" fill="currentColor" />
                </svg>
              </div>

              <h4 className="italic font-display tracking-tight text-ink text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-[0.9] mb-4 max-w-full">
                Design for Clarity.
              </h4>
              <p className="font-body text-sm sm:text-base md:text-lg leading-relaxed text-ink/80 font-normal text-justify">
                I would rather explain a boring architecture than debug a clever one. Two routes can be enough.
              </p>
            </div>
          </div>

          {/* Col 2 - Center */}
          <div className="w-full lg:col-span-2 flex flex-col justify-center px-0 lg:px-6 py-8 lg:py-0">
            <h2 className="font-display tracking-tight text-ink text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl leading-[0.85] text-center mb-8 max-w-full">
              <ScrollTextReveal text="BUILD" /><br />
              <em className="italic tracking-normal text-ink/90">
                <ScrollTextReveal text="THE SYSTEM," />
              </em><br />
              <ScrollTextReveal text="NOT JUST" /><br />
              <ScrollTextReveal text="THE SCREEN" />
            </h2>
            <div className="font-body text-sm sm:text-base md:text-lg leading-relaxed text-ink/80 font-normal text-justify flex flex-col gap-6">
              <p>
                <ScrollTextReveal text="A screen is the part people see, but it is rarely the part that decides whether a product works. Behind it are states, rules, names and data, and they need as much care as the layout. Preparing training data taught me the same thing about AI: a model's behaviour is shaped long before anyone opens the interface." />
              </p>
              <p>
                <ScrollTextReveal text="So I build the smallest version that can be tested, and I write down what broke. The README for GPTEcho has a section for its known bugs, because an experiment without one is only a demo. A prototype asks a question. The answer comes later, when people are still opening it months after the launch." />
              </p>
            </div>
          </div>

          {/* Col 3 - Option C: Editorial Masked Curtain Slide & Staggered Reveal */}
          <div className="relative w-full lg:col-span-1 flex flex-col justify-between pt-8 lg:pt-0 lg:pl-6 gap-8 lg:gap-0">
            {/* Option D: Scroll-Drawn Left Vertical Divider */}
            <motion.div
              style={{ scaleY: scaleYLine, transformOrigin: "top" }}
              className="hidden lg:block absolute left-0 top-0 bottom-0 w-[1.5px] bg-ink pointer-events-none"
            />

            {/* Top Unit: Measure what matters */}
            <motion.div
              style={{ opacity: rightTopOpacity, y: rightTopY }}
              className="flex flex-col"
            >
              <h4 className="font-display tracking-tight text-ink text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-[0.9] text-right lg:text-left max-w-full">
                Measure<br className="hidden lg:block" />what<br className="hidden lg:block" />matters.
              </h4>
              <p className="font-body text-sm sm:text-base md:text-lg leading-relaxed text-ink/80 font-normal text-justify mt-4 lg:mt-6">
                Daily use is a better test than a good demo.
              </p>
            </motion.div>

            {/* Bottom Unit: People First. Always. */}
            <motion.div
              style={{ opacity: rightBottomOpacity, y: rightBottomY }}
              className="flex flex-col mt-4 lg:mt-auto"
            >
              <h4 className="font-display tracking-tight text-ink text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-[0.9] text-right lg:text-left mb-4 max-w-full">
                People<br className="hidden lg:block" />First.<br className="hidden lg:block" /><em className="italic tracking-normal text-ink/90">Always.</em>
              </h4>
              <p className="font-body text-sm sm:text-base md:text-lg leading-relaxed text-ink/80 font-normal text-justify">
                Someone has to read the table, fill in the form and find the button. I plan the words and the spacing for that person.
              </p>
            </motion.div>
          </div>

        </div>

        {/* Bottom Region */}
        <div className="h-auto w-full pt-2 lg:pt-4">
          <div className="font-display font-normal text-center text-ink text-sm sm:text-base md:text-lg lg:text-xl w-full flex flex-row flex-wrap justify-center items-center leading-loose md:leading-none gap-4 lg:gap-6 px-4 lg:px-8">
            <span className="shrink-0"><em className="italic">core values</em>: CLARITY OVER COMPLEXITY</span>
            <span className="shrink-0 hidden md:inline">|</span>
            <span className="shrink-0">LONG-TERM OVER SHORTCUTS</span>
            <span className="shrink-0 hidden md:inline">|</span>
            <span className="shrink-0">IMPACT OVER ACTIVITY</span>
            <span className="shrink-0 hidden md:inline">|</span>
            <span className="shrink-0">LEARN CONTINUOUSLY</span>
            <span className="shrink-0 hidden md:inline">|</span>
            <span className="shrink-0">BUILD WITH INTEGRITY</span>
          </div>
        </div>

      </div>
    </section>
  );
}
