"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { totalSkills } from "@/content/techStack";
import { certificationsData, CertificationEntry, isVerified } from "@/content/certifications";
import { BadgeIcon, BADGE_LOGO_SIZE, LOGO_INNER_PADDING } from "./Certifications";

interface CredentialsModalProps {
  isOpen: boolean;
  onClose: () => void;
  handleCardClick: (cert: CertificationEntry) => void;
  isColorEnabled: boolean;
}

export default function CredentialsModal({ 
  isOpen, 
  onClose,
  handleCardClick,
  isColorEnabled
}: CredentialsModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden"; // Prevent background scrolling
      document.body.classList.add("hide-nav");
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      document.body.classList.remove("hide-nav");
    };
  }, [isOpen, onClose]);

  // Handle local Lenis smooth scrolling for overlay
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;

    const lenis = new Lenis({
      wrapper: containerRef.current,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [isOpen]);

  const uniquePlatformsCount = new Set(certificationsData.map((c) => c.issuer)).size;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="credentials-overlay"
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[99999998] bg-paper/95 backdrop-blur-xl overflow-hidden block overscroll-contain flex flex-col"
        >
          {/* Close Button (Top Right) */}
          <button
            onClick={onClose}
            aria-label="Close Credentials"
            className="group absolute top-9 right-8 z-[99999999] p-3 bg-paper hover:bg-ink text-ink hover:text-paper rounded-full shadow-lg border border-ink/15 transition-colors duration-200"
            data-cursor="large"
          >
            <svg width="35" height="35" viewBox="0 0 35 35">
              <line
                x1="10"
                y1="10"
                x2="25"
                y2="25"
                className="stroke-ink group-hover:stroke-paper transition-colors duration-200"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="10"
                y1="25"
                x2="25"
                y2="10"
                className="stroke-ink group-hover:stroke-paper transition-colors duration-200"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div
            ref={containerRef}
            data-lenis-prevent="true"
            className="w-full h-full overflow-y-auto px-4 sm:px-6 lg:px-8 py-24"
          >
            <div className="container mx-auto max-w-6xl w-full">
            {/* Header Section */}
            <div className="mb-14">
              <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-6 items-end">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] text-ink uppercase font-bold py-1.5 px-4 rounded-full border border-ink/10 bg-ink/[0.03]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-badge-check text-ink/70">
                        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      Credentials Ledger
                    </span>
                  </div>
                  <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-ink leading-[1.03]">
                    Certifications &amp;<br />
                    <span className="italic">Achievements</span>
                  </h1>
                  <p className="font-body text-ink/60 text-sm sm:text-[15px] max-w-lg mt-6 leading-relaxed">
                    Industry courses in front-end development, interface design, automation, cybersecurity, generative AI, networking, databases and computer graphics, alongside two hackathons.
                  </p>
                </div>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 p-6 rounded-3xl border border-ink/10 bg-ink/5 backdrop-blur-md shadow-sm">
                  <div className="p-4 rounded-2xl bg-paper border border-ink/5">
                    <span className="block text-3xl font-black text-ink font-display leading-none">
                      {certificationsData.length < 10 ? `0${certificationsData.length}` : certificationsData.length}
                    </span>
                    <span className="text-[9px] text-ink/40 font-mono uppercase tracking-widest block mt-2">Certifications</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-paper border border-ink/5">
                    <span className="block text-3xl font-black text-ink font-display leading-none">
                      {uniquePlatformsCount < 10 ? `0${uniquePlatformsCount}` : uniquePlatformsCount}
                    </span>
                    <span className="text-[9px] text-ink/40 font-mono uppercase tracking-widest block mt-2">Platforms</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-paper border border-ink/5">
                    <span className="block text-3xl font-black text-ink font-display leading-none">{totalSkills}</span>
                    <span className="text-[9px] text-ink/40 font-mono uppercase tracking-widest block mt-2">Skills</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-paper border border-ink/5">
                    <span className="block text-3xl font-black text-ink font-display leading-none">02</span>
                    <span className="text-[9px] text-ink/40 font-mono uppercase tracking-widest block mt-2">Hackathons</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {certificationsData.map((cert) => (
                <div 
                  key={cert.id} 
                  onClick={() => handleCardClick(cert)}
                  className="group relative overflow-hidden w-full max-w-[500px] mx-auto rounded-[28px] bg-paper border border-ink/10 p-5 pb-0 cursor-pointer transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-1"
                  data-cursor="large"
                >
                  
                  {/* Verified Badge */}
                  <span className="absolute left-1/2 top-4 -translate-x-1/2 flex items-center gap-1 text-ink text-[9.5px] tracking-wider uppercase font-bold font-mono whitespace-nowrap opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 z-20 bg-paper/90 px-3 py-1.5 rounded-full shadow-sm">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3">
                      <path d="M20 6L9 17l-5-5"></path>
                    </svg>
                    {isVerified(cert) ? "Verified" : "Certificate"}
                  </span>

                  {/* Image Section */}
                  <div className="h-[180px] sm:h-[220px] rounded-[17px] relative overflow-hidden mb-5 border border-ink/5 bg-ink/5">
                    <div className="absolute inset-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        alt={cert.title} 
                        className={`object-cover w-full h-full opacity-100 transition-all duration-500 group-hover:scale-[1.03] ${
                          isColorEnabled ? "grayscale-0" : "grayscale group-hover:grayscale-0"
                        }`}
                        src={cert.image} 
                      />
                    </div>
                    
                    {/* Floating badge with logo custom ring border */}
                    <div className="absolute right-3.5 bottom-[-20px] w-12 h-12 z-[3] drop-shadow-[0_4px_8px_rgba(0,0,0,0.06)]">
                      <BadgeIcon className="w-full h-full text-ink" />
                      <div 
                        className="absolute overflow-hidden rounded-full bg-white flex items-center justify-center transition-colors duration-300"
                        style={{
                          left: "50%",
                          top: "34.375%",
                          width: BADGE_LOGO_SIZE,
                          height: BADGE_LOGO_SIZE,
                          transform: "translate(-50%, -50%)",
                          border: `2px solid ${cert.color || "#111110"}`
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={cert.logo} 
                          alt={cert.issuer} 
                          className="object-contain"
                          style={{
                            width: LOGO_INNER_PADDING,
                            height: LOGO_INNER_PADDING
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="pt-2 pb-5">
                    <div className="flex items-center justify-between mb-3">
                      <span 
                        className="inline-block text-[9.5px] font-bold tracking-widest uppercase py-1.5 px-3 rounded-full font-mono border"
                        style={{
                          color: cert.color || "currentColor",
                          borderColor: cert.color ? `${cert.color}35` : "rgba(0,0,0,0.15)",
                          backgroundColor: cert.color ? `${cert.color}05` : "rgba(0,0,0,0.02)"
                        }}
                      >
                        {cert.issuer}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-[22px] font-bold leading-[1.25] text-ink mb-3 group-hover:text-ink/80 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="font-body text-[13px] sm:text-[14px] text-ink/60 leading-relaxed font-normal">
                      {cert.note ??
                        `Completed in ${cert.year} through ${cert.platform}.${cert.certId && cert.certId.length <= 16 ? ` Certificate ID ${cert.certId}.` : ""}`}
                    </p>
                  </div>

                  {/* Footer / CTA */}
                  <div className="relative -mx-5 px-6 py-5 flex items-center justify-between border-t border-dashed border-ink/10 mt-auto bg-ink/[0.01]">
                    <div className="absolute left-[-8px] top-[-8px] w-4 h-4 rounded-full bg-paper border border-ink/10"></div>
                    <div className="absolute right-[-8px] top-[-8px] w-4 h-4 rounded-full bg-paper border border-ink/10"></div>
                    
                    <span className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-ink/50 font-mono font-bold group-hover:text-ink transition-colors duration-300">
                      View Credential
                    </span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right text-ink/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink">
                      <path d="m9 18 6-6-6-6"></path>
                    </svg>
                  </div>

                </div>
              ))}
            </div>
          </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
