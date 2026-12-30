"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSlideshowContext } from "@/components/ui/SlideshowContext";
import { profileData } from "@/content/profile";

const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "specialization", label: "Specialization" },
  { id: "projects", label: "Projects" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "timeline", label: "Timeline" },
  { id: "certifications", label: "Certifications" },
  { id: "manifesto", label: "Methodology" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const { goToSection, currentIndex } = useSlideshowContext();
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setIsMounted(true));
  }, []);

  // Prevent background scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Button should only appear if user is on a section other than hero (currentIndex > 0) OR if menu is currently open
  const isVisible = isMounted && (currentIndex > 0 || isOpen);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    e.preventDefault();
    goToSection(index);
    setIsOpen(false);
  };

  return (
    <>
      {/* Navigation Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            key="nav-button"
            id="global-nav-button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            data-cursor="large"
            className="group fixed top-9 right-8 z-[99999999] p-3 bg-paper hover:bg-ink text-ink hover:text-paper rounded-full shadow-lg border border-ink/15 transition-colors duration-200"
            style={{ cursor: "pointer" }}
          >
            <svg width="35" height="35" viewBox="0 0 35 35">
              <motion.line
                x1="2"
                y1="13.5"
                x2="33"
                y2="13.5"
                className="stroke-ink group-hover:stroke-paper transition-colors duration-200"
                strokeWidth="2"
                strokeLinecap="round"
                animate={
                  isOpen
                    ? { y1: 17.5, y2: 17.5, rotate: 45 }
                    : { y1: 13.5, y2: 13.5, rotate: 0 }
                }
                style={{ originX: "50%", originY: "50%" }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.line
                x1="2"
                y1="21.5"
                x2="33"
                y2="21.5"
                className="stroke-ink group-hover:stroke-paper transition-colors duration-200"
                strokeWidth="2"
                strokeLinecap="round"
                animate={
                  isOpen
                    ? { y1: 17.5, y2: 17.5, rotate: -45 }
                    : { y1: 21.5, y2: 21.5, rotate: 0 }
                }
                style={{ originX: "50%", originY: "50%" }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Navigation Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent="true"
            className="fixed inset-0 z-[99999998] bg-paper/95 backdrop-blur-xl flex flex-col justify-center items-center px-6 overflow-hidden overscroll-contain py-20"
            onClick={() => setIsOpen(false)}
          >
            <div
              className="w-full max-w-5xl flex flex-col md:grid md:grid-cols-[7fr_3fr] gap-8 md:gap-16"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Column: Navigation (70%) */}
              <nav className="flex flex-col gap-1 sm:gap-2 md:gap-4">
                <div className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50 mb-4 pb-4 border-b border-ink/10 flex items-center justify-between">
                  <span>Navigation</span>
                  <span>[ {(currentIndex + 1).toString().padStart(2, "0")} / {sections.length.toString().padStart(2, "0")} ]</span>
                </div>
                
                <ul className="flex flex-col gap-0 sm:gap-1 md:gap-2 m-0 p-0 list-none">
                  {sections.map((section, index) => {
                    const isActive = currentIndex === index;
                    return (
                      <motion.li
                        key={section.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: index * 0.05,
                          duration: 0.4,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <a
                          href={`#${section.id}`}
                          data-cursor="large"
                          onClick={(e) => handleNavClick(e, index)}
                          className={`group flex items-baseline justify-between py-1 md:py-2 border-b border-transparent transition-all ${
                            isActive
                              ? "text-ink font-bold border-ink/20 pl-4"
                              : "text-ink/70 hover:text-ink hover:pl-4"
                          }`}
                        >
                          <span className="font-display text-xl sm:text-2xl md:text-3xl uppercase tracking-tight transition-transform duration-200">
                            {section.label}
                          </span>
                          <span className={`font-mono text-xs sm:text-sm tracking-widest transition-opacity ${
                            isActive ? "opacity-100 text-ink font-bold" : "opacity-40 group-hover:opacity-100"
                          }`}>
                            {isActive ? "[ CURRENT ]" : `0${index + 1}`}
                          </span>
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              {/* Right Column: Links (30%) */}
              <div className="flex flex-col gap-1 sm:gap-2 md:gap-4">
                <div className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50 mb-4 pb-4 border-b border-ink/10 flex items-center justify-between">
                  <span>Connect</span>
                </div>

                {/* User Avatar Badge - Prominent circular oval shape above LinkedIn */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: sections.length * 0.05,
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-center mb-1 sm:mb-2"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full border border-ink/20 overflow-hidden bg-ink/5 p-1 shadow-md transition-transform duration-300 hover:scale-105">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/media/favicon.png"
                      alt={`${profileData.name} ${profileData.lastName}`}
                      className="w-full h-full object-cover rounded-full select-none pointer-events-none"
                    />
                  </div>
                </motion.div>
                
                <ul className="flex flex-col gap-4 m-0 p-0 list-none mt-2">
                  {[
                    { label: "LinkedIn", href: profileData.socials.linkedin, target: "_blank" },
                    { label: "GitHub", href: profileData.socials.github, target: "_blank" },
                    { 
                      label: profileData.contactEmail, 
                      href: "#contact", 
                      target: "_self",
                      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                        e.preventDefault();
                        const el = document.getElementById("contact");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                        setIsOpen(false);
                      }
                    },
                  ].map((link, index) => (
                    <motion.li
                      key={link.label}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: (sections.length + index + 1) * 0.05,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="max-w-full"
                    >
                      <a
                        href={link.href}
                        target={link.target}
                        rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
                        onClick={link.onClick}
                        data-cursor="large"
                        className="group flex items-center justify-between py-2 text-ink/70 hover:text-ink transition-colors font-display border-b border-transparent hover:border-ink/20 overflow-hidden"
                      >
                         <span className={`group-hover:pl-2 transition-all duration-300 whitespace-nowrap overflow-hidden text-ellipsis ${link.label.includes('@') ? 'text-base sm:text-lg lg:text-xl tracking-tighter' : 'text-xl md:text-2xl'}`}>
                          {link.label}
                        </span>
                        <svg className="w-5 h-5 flex-shrink-0 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </a>
                    </motion.li>
                  ))}
                </ul>

                {/* Resume Button matching Certifications section styling */}
                <motion.a 
                  href={profileData.resumePath || "/resume"}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: (sections.length + 4) * 0.05,
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative inline-flex items-center justify-center font-mono text-xs sm:text-sm uppercase tracking-widest px-8 py-3.5 sm:py-4 rounded-full border border-ink overflow-hidden transition-colors duration-300 hover:text-paper w-fit mt-4 sm:mt-6 select-none"
                  data-cursor="large"
                >
                  {/* Hover fill background */}
                  <div className="absolute inset-0 bg-ink translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[0.16,1,0.3,1] z-0" />
                  <span className="relative z-10 flex items-center gap-2">
                    Resume
                    <span className="transform transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 inline-block text-base sm:text-lg leading-none">↗</span>
                  </span>
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
