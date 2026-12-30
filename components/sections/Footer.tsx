"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useThemeContext } from "@/components/ui/ThemeContext";
import { profileData } from "@/content/profile";
import { useSlideshowContext } from "@/components/ui/SlideshowContext";

const SECTION_IDS = [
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

const ABOUT_ME_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "timeline", label: "Timeline" },
  { id: "manifesto", label: "Methodology" },
];

const MY_WORK_LINKS = [
  { id: "specialization", label: "Specialization" },
  { id: "projects", label: "Projects" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "certifications", label: "Certifications" },
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: profileData.socials.linkedin, target: "_blank" },
  { label: "GitHub", href: profileData.socials.github, target: "_blank" },
  { label: "LeetCode", href: profileData.socials.leetcode, target: "_blank" },
];

const QUOTES = [
  "Read before you write.",
  "Build the system, not the screen.",
  "Two routes can be enough.",
  "The data is part of the product.",
  "Write down what broke.",
  "A prototype is a question. Daily use is the answer."
];

function RollUpLink({ label, href, onClick, target }: { label: string, href: string, onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void, target?: string }) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className="group relative block w-fit text-ink"
      data-cursor="large"
    >
      <div className="relative overflow-hidden h-[1.2em]">
        <span className="block group-hover:-translate-y-full transition-transform duration-300 ease-[0.16,1,0.3,1]">{label}</span>
        <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300 ease-[0.16,1,0.3,1]" aria-hidden="true">{label}</span>
      </div>
    </a>
  );
}

export default function Footer() {
  const [quote, setQuote] = useState("");
  const [time, setTime] = useState("");
  const { setTheme } = useThemeContext();
  const { goToSection } = useSlideshowContext();

  // Randomize quote on mount
  useEffect(() => {
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  // Clock updating IST time
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour12: true,
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit'
      };
      setTime(new Date().toLocaleTimeString('en-US', options) + ", IST");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const index = SECTION_IDS.indexOf(id);
    if (index !== -1) {
      goToSection(index);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Force reset theme in case native smooth scroll misses the final scroll event 
    // when bypassing the Specialization section.
    setTimeout(() => {
      if (window.scrollY === 0) {
        setTheme("light");
      }
    }, 800);
  };

  const quoteWords = quote.split(" ");
  let charCount = 0;

  return (
    <footer className="w-full bg-paper text-ink px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 md:py-24 flex flex-col relative z-10 border-t border-ink/10 overflow-hidden">

      {/* ── LAYER 0: BACKGROUND IMAGE (trees-1.jpg, matching Hero section) ───── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/trees-1.jpg"
          alt="Atmospheric Landscape Background"
          className="w-full h-full object-cover object-bottom md:object-center grayscale contrast-[2.0] brightness-100"
        />
      </div>

      {/* ── LAYER 1: GRADIENT SCRIM OVERLAYS (z-10) ─────────────────────────── */}
      {/* Top to Bottom Scrim: Fades smoothly from paper at top into the landscape */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-paper via-paper/90 to-paper/60" />

      {/* Horizontal Scrim: Stronger wash on the left to keep wordmark and links razor sharp */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-paper via-paper/95 via-40% to-transparent" />

      {/* Bottom Scrim: Soft bottom edge wash */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-paper/40 to-transparent" />

      {/* ── LAYER 2: FOOTER CONTENT (z-20) ─────────────────────────────────── */}
      <div className="relative z-20 flex flex-col gap-16 md:gap-24 w-full">
        {/* TOP ROW: Three columns on desktop (equal width, spaced alignments), stack on mobile */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-0 w-full">
          {/* About Me Column (1/3) - Left aligned */}
          <div className="flex flex-col gap-6 w-full md:w-1/3 items-start md:items-start">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-ink pb-2 border-b border-ink/20 w-fit">
              About me
            </div>
            <nav className="flex flex-col gap-3 font-display text-2xl sm:text-3xl md:text-4xl tracking-tight items-start md:items-start">
              {ABOUT_ME_LINKS.map((link) => (
                <RollUpLink
                  key={link.id}
                  label={link.label}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                />
              ))}
            </nav>
          </div>

          {/* My Work Column (1/3) - Center aligned */}
          <div className="flex flex-col gap-6 w-full md:w-1/3 items-start md:items-center">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-ink pb-2 border-b border-ink/20 w-fit">
              My work
            </div>
            <nav className="flex flex-col gap-3 font-display text-2xl sm:text-3xl md:text-4xl tracking-tight items-start md:items-center">
              {MY_WORK_LINKS.map((link) => (
                <RollUpLink
                  key={link.id}
                  label={link.label}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                />
              ))}
            </nav>
          </div>

          {/* Socials Column (1/3) - Right aligned */}
          <div className="flex flex-col gap-6 w-full md:w-1/3 items-start md:items-end">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-ink pb-2 border-b border-ink/20 w-fit">
              Socials
            </div>
            <nav className="flex flex-col gap-3 font-display text-2xl sm:text-3xl md:text-4xl tracking-tight items-start md:items-end">
              {SOCIAL_LINKS.map((link) => (
                <RollUpLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  target={link.target}
                />
              ))}
              <RollUpLink
                label="Contact"
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
              />
            </nav>
          </div>
        </div>

        {/* QUOTE ROW */}
        <div className="w-full max-w-5xl relative pt-4 md:pt-12 z-10">

          {/* Massive decorative quote watermark behind the text */}
          <div
            className="absolute -top-6 md:-top-12 -left-4 md:-left-12 font-display text-[10rem] sm:text-[14rem] md:text-[20rem] leading-none text-ink/[0.04] select-none pointer-events-none z-0"
            aria-hidden="true"
          >
            “
          </div>

          {/* Eyebrow Label */}
          <div className="relative z-10 font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-ink/40 mb-6 sm:mb-8 flex items-center gap-4">
            <span className="w-12 h-px bg-ink/20"></span>
            Core Belief
          </div>

          <motion.div
            className="relative z-10 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.1] tracking-tight flex flex-wrap"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            {quoteWords.map((word, wIdx) => (
              <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.25em]">
                {word.split("").map((char, cIdx) => {
                  const delay = charCount * 0.02;
                  charCount++;
                  return (
                    <motion.span
                      key={cIdx}
                      variants={{
                        hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
                        visible: { opacity: 1, y: 0, filter: "blur(0px)" }
                      }}
                      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </motion.div>
        </div>

        {/* BOTTOM ROW */}
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end pt-8 border-t border-ink/10 gap-6 md:gap-0">
          <div className="flex flex-col gap-1 w-full md:w-1/3">
            <span className="font-display font-bold text-base sm:text-lg text-ink tracking-tight">{profileData.name} {profileData.lastName}</span>
            <span className="font-mono text-[11px] sm:text-xs text-ink/50 uppercase tracking-widest">© 2026 · All Rights Reserved</span>
          </div>

          <div className="flex flex-col gap-1.5 w-full md:w-1/3 text-left md:text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-ink/60">Local Time</span>
            <span className="font-mono text-sm sm:text-base text-ink font-medium">{time || "LOADING..."}</span>
          </div>

          <div className="flex justify-start md:justify-end w-full md:w-1/3">
            <button
              onClick={handleScrollToTop}
              className="w-12 h-12 rounded-full border border-ink flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-colors duration-300 group"
              aria-label="Scroll to top"
              data-cursor="large"
            >
              <svg
                className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}
