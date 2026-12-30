"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { projectsData } from "@/content/projects";

interface ProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectsModal({ isOpen, onClose }: ProjectsModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on Escape and handle body scroll locking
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

  const totalProjects = projectsData.length;
  const uniqueTagsCount = new Set(projectsData.flatMap((p) => p.tags)).size;
  const uniqueCategoriesCount = new Set(projectsData.map((p) => p.category)).size;
  const liveDemosCount = projectsData.filter((p) => p.links?.live).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="projects-overlay"
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[99999998] bg-paper/95 backdrop-blur-xl overflow-hidden block overscroll-contain flex flex-col"
        >
          {/* Close Button (Top Right) */}
          <button
            onClick={onClose}
            aria-label="Close Projects Archive"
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
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-folder-git-2 text-ink/70">
                        <path d="M9 14v1" />
                        <path d="M9 19v2" />
                        <path d="M3 21h18" />
                        <path d="M12 21v-3" />
                        <path d="M4 14V4a2 2 0 0 1 2-2h4l2 3h6a2 2 0 0 1 2 2v7" />
                      </svg>
                      Selected Works Archive
                    </span>
                  </div>
                  <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-ink leading-[1.03]">
                    Project<br />
                    <span className="italic">Chronicles &amp; Lab</span>
                  </h1>
                  <p className="font-body text-ink/60 text-sm sm:text-[15px] max-w-lg mt-6 leading-relaxed">
                    The complete collection: websites from my internship, hackathon prototypes, and the side projects where I try things I do not know yet.
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 p-6 rounded-3xl border border-ink/10 bg-ink/5 backdrop-blur-md shadow-sm">
                  <div className="p-4 rounded-2xl bg-paper border border-ink/5">
                    <span className="block text-3xl font-black text-ink font-display leading-none">
                      {totalProjects < 10 ? `0${totalProjects}` : totalProjects}
                    </span>
                    <span className="text-[9px] text-ink/40 font-mono uppercase tracking-widest block mt-2">Projects</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-paper border border-ink/5">
                    <span className="block text-3xl font-black text-ink font-display leading-none">
                      {uniqueTagsCount < 10 ? `0${uniqueTagsCount}` : uniqueTagsCount}
                    </span>
                    <span className="text-[9px] text-ink/40 font-mono uppercase tracking-widest block mt-2">Tech Tags</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-paper border border-ink/5">
                    <span className="block text-3xl font-black text-ink font-display leading-none">
                      {uniqueCategoriesCount < 10 ? `0${uniqueCategoriesCount}` : uniqueCategoriesCount}
                    </span>
                    <span className="text-[9px] text-ink/40 font-mono uppercase tracking-widest block mt-2">Domains</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-paper border border-ink/5">
                    <span className="block text-3xl font-black text-ink font-display leading-none">
                      {liveDemosCount < 10 ? `0${liveDemosCount}` : liveDemosCount}
                    </span>
                    <span className="text-[9px] text-ink/40 font-mono uppercase tracking-widest block mt-2">Live Demos</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-ink/10 mb-14" />

            {/* Archive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {projectsData.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between border border-ink/10 bg-paper/60 p-6 sm:p-8 rounded-3xl relative overflow-hidden group hover:border-ink/20 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <div>
                    {/* ID & Category */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-mono text-xs uppercase tracking-widest text-ink/40">
                        ({String(index + 1).padStart(2, "0")})
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-ink/[0.04] text-ink/75 border border-ink/5">
                        {project.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="font-display text-2xl sm:text-3xl font-black text-ink mb-3 group-hover:text-ink/80 transition-colors">
                      {project.title}
                    </h2>

                    {/* Description */}
                    <p className="font-body text-sm text-ink/70 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span key={tag} className="border border-ink/10 rounded-full font-mono uppercase text-[9px] sm:text-[10px] tracking-widest px-2.5 py-0.5 text-ink/60 bg-paper">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Links */}
                    <div className="flex gap-4 pt-4 border-t border-ink/5">
                      {project.links?.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs uppercase tracking-widest text-ink/70 hover:text-ink border-b border-ink/20 hover:border-ink pb-0.5 transition-colors"
                          data-cursor="subtle"
                        >
                          GitHub Repo
                        </a>
                      )}
                      {project.links?.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs uppercase tracking-widest text-ink/70 hover:text-ink border-b border-ink/20 hover:border-ink pb-0.5 transition-colors"
                          data-cursor="subtle"
                        >
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
