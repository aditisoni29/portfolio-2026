"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValueEvent } from "framer-motion";
import { projectsData, featuredProjectIds } from "@/content/projects";
import ProjectsModal from "./ProjectsModal";

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter only the featured projects for the scrolling track, in the requested order
  const featuredProjects = featuredProjectIds
    .map((id) => projectsData.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);

  const runwayHeightNum = Math.max(featuredProjects.length, 4) * 150; // Ensure a minimum runway
  const runwayHeight = `${runwayHeightNum}vh`;
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  // Calculate dynamic phase boundaries so the entry animation takes ~100vh of scroll,
  // regardless of how long the horizontal runway is.
  const phase1End = 90 / runwayHeightNum;
  const phase2End = 108 / runwayHeightNum;

  // PHASE 1: Title animates DOWNWARDS to a center-left position
  const titleY = useTransform(scrollYProgress, [0, phase1End], ["0vh", "35vh"]);

  // PHASE 1: Cards shift RIGHT by 40vw to create a true 50/50 center split layout
  const cardsShiftVw = useTransform(scrollYProgress, [0, phase1End], [0, 40]);

  // PHASE 1: Cards grow in height (Desktop only) from 60vh to 75vh
  const cardsHeightVh = useTransform(scrollYProgress, [0, phase1End], [60, 75]);

  // PHASE 2: Blur overlay fades in once horizontal scroll has started
  const dividerOpacity = useTransform(scrollYProgress, [phase2End, phase2End + 0.03], [0, 1]);

  const [showBlur, setShowBlur] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowBlur(latest >= phase2End);
  });

  // PHASE 3: After the shift and fade is complete, initiate the horizontal scroll
  const cardsScrollPercent = useTransform(scrollYProgress, [phase2End, 1], [0, 100]);

  // Combine translations. On mobile, we use a CSS variable to force the shift to 0vw
  // so the layout stays stacked and cards don't awkwardly shift right on small screens.
  const x = useMotionTemplate`calc(-${cardsScrollPercent}% + var(--mobile-shift-override, ${cardsShiftVw}vw) + ${cardsScrollPercent}vw)`;

  const handleCardClick = (e: React.MouseEvent, project: (typeof projectsData)[number]) => {
    // If user clicks directly on nested text links, let them open normally
    if ((e.target as HTMLElement).closest("a")) return;

    // Prefer what visitors can try (live demo, then store listing) over source code
    const targetLink = project.links?.live || project.links?.chromeExtension || project.links?.github;
    if (targetLink) {
      window.open(targetLink, "_blank", "noopener,noreferrer");
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section ref={sectionRef} id="projects" className="relative w-full bg-transparent" style={{ height: runwayHeight }}>
      {/* Sticky Wrapper - Full Screen Overlay Flow */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-paper relative">
        
        {/* HORIZONTAL SCROLL CONTAINER: Takes full height, cards pushed to bottom */}
        {/* On mobile: no shift. On desktop: shifts right */}
        <motion.div 
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          style={{ "--cards-h": cardsHeightVh } as any}
          className="w-full h-full relative z-0 overflow-hidden flex flex-col justify-end pb-[5vh] max-md:[--mobile-shift-override:0vw]"
        >
          <motion.div 
            style={{ x }} 
            className="flex gap-6 md:gap-16 w-max pl-[5vw] md:pl-[10vw] pr-[20vw] md:pr-[50vw] items-center h-[65vh] md:h-[calc(var(--cards-h)*1vh)] max-h-[600px] md:max-h-[800px] relative"
          >
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              onClick={(e) => handleCardClick(e, project)}
              className="fit-project group relative flex flex-col w-[85vw] sm:w-[400px] md:w-[500px] h-full max-h-[600px] md:max-h-[800px] flex-shrink-0 border border-ink/10 bg-paper p-6 md:p-8 rounded-3xl cursor-pointer select-none transition-all duration-300 hover:border-ink/20"
              data-cursor="large"
            >
              {/* Text Block */}
              <div className="flex flex-col mb-4 md:mb-5 relative z-10 pointer-events-none">
                <div className="font-mono text-xs uppercase tracking-widest text-ink/50 mb-2 md:mb-3">
                  ({String(index + 1).padStart(2, "0")}) — {project.category}
                </div>
                <h3 className="font-display text-2xl md:text-4xl font-bold text-ink mb-3 md:mb-4 leading-tight">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="border border-ink/20 rounded-full font-mono uppercase text-[9px] md:text-[10px] tracking-wider px-2.5 py-0.5 text-ink/70">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Image Area with Hover Reveal */}
              <div className="relative flex-grow rounded-2xl border border-ink/10 overflow-hidden bg-ink/5">
                {/* Render the actual image with absolute fill, grayscale + high contrast style */}
                <img
                  src={project.imagePath}
                  alt={project.title}
                  onError={(e) => {
                    // Hide broken image icon, fall back gracefully to the placeholder text
                    (e.target as HTMLElement).style.display = "none";
                  }}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[0.16,1,0.3,1] z-0"
                />

                {/* Fallback Placeholder (behind image, shows if image is missing or hidden) */}
                <div className="absolute inset-0 flex items-center justify-center z-[-1] bg-ink/5">
                  <span className="font-mono text-ink/20 uppercase tracking-widest text-xs text-center px-4">
                    Media Placeholder<br/><span className="text-[9px] opacity-50 mt-1 block">{project.imagePath}</span>
                  </span>
                </div>
                
                {/* Hover Overlay Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/95 to-ink/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 md:p-6 z-10">
                  {/* Sliding Text Content */}
                  <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] max-h-full overflow-y-auto pr-1 scrollbar-none">
                    <p className="font-body text-paper text-xs md:text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                    
                    {/* Links */}
                    <div className="flex gap-4">
                      {project.links?.github && (
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="font-mono text-xs uppercase tracking-widest text-paper border-b border-paper/30 hover:border-paper pb-1 transition-colors" data-cursor="subtle">
                          GitHub
                        </a>
                      )}
                      {project.links?.chromeExtension && (
                        <a href={project.links.chromeExtension} target="_blank" rel="noopener noreferrer" className="font-mono text-xs uppercase tracking-widest text-paper border-b border-paper/30 hover:border-paper pb-1 transition-colors" data-cursor="subtle">
                          Chrome Extension
                        </a>
                      )}
                      {project.links?.live && (
                        <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="font-mono text-xs uppercase tracking-widest text-paper border-b border-paper/30 hover:border-paper pb-1 transition-colors" data-cursor="subtle">
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* View More Button */}
          <div className="flex-shrink-0 flex items-center justify-center h-full ml-4 md:ml-8">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="group flex flex-col items-center justify-center w-40 h-40 md:w-56 md:h-56 rounded-full border border-ink/20 bg-transparent hover-invert overflow-hidden cursor-none"
              data-cursor="large"
            >
              <span className="font-mono text-xs md:text-sm uppercase tracking-widest mb-2 transition-colors">View More</span>
              <span className="font-display text-3xl md:text-5xl font-light transform group-hover:translate-x-4 transition-transform duration-500 ease-[0.16,1,0.3,1]">→</span>
            </button>
          </div>
          </motion.div>
        </motion.div>

        {/* BLUR BOUNDARY (Imaginary Line) */}
        {/* Adds heavy blur over the left side to obscure cards moving behind the title. */}
        {showBlur && (
          <motion.div 
            className="absolute top-0 left-0 h-full w-[35vw] z-40 pointer-events-none hidden md:block bg-paper/10"
            style={{ 
              opacity: 1,
              backdropFilter: "blur(80px)",
              WebkitBackdropFilter: "blur(80px)",
              maskImage: "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to right, black 0%, black 70%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to right, black 0%, black 70%, transparent 100%)",
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in"
            }}
          />
        )}

        {/* TITLE AREA: Absolute positioned at top-left initially */}
        <div className="fit-projects-title absolute top-[12vh] md:top-[12vh] left-[5vw] md:left-[10vw] z-50 pointer-events-none flex flex-col justify-start">
           <motion.div 
             style={{ y: titleY }}
             variants={containerVariants}
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, amount: 0.1 }}
             className="will-change-transform max-md:!transform-none"
           >
             <motion.div variants={itemVariants} className="font-mono text-xs md:text-sm uppercase tracking-widest text-ink/40 mb-2 md:mb-4">
               Portfolio / Selected Dev Works
             </motion.div>
             <motion.h2 variants={itemVariants} className="font-display text-4xl sm:text-5xl md:text-7xl font-black text-ink tracking-tight">
               Projects
             </motion.h2>
           </motion.div>
        </div>
      </div>
      <ProjectsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
