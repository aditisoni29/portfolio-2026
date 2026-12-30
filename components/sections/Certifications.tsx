"use client";

import { useMemo, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Section from "@/components/ui/Section";
import { certificationsData, CertificationEntry, isVerified } from "@/content/certifications";
import { totalSkills } from "@/content/techStack";
import CredentialsModal from "./CredentialsModal";
import CountUp from "@/components/ui/CountUp";

// LOGO SIZE CUSTOMIZATION VARIABLES:
// Edit BADGE_LOGO_SIZE to adjust the circular container diameter relative to the badge SVG container.
// Edit LOGO_INNER_PADDING to adjust the size/scale of the image itself inside that circular area.
export const BADGE_LOGO_SIZE = "58%"; 
export const LOGO_INNER_PADDING = "95%";

const CARD_CONFIG = [
  // Left 1
  { transform: "lg:-rotate-[6deg] lg:-translate-y-[5px]", startX: "max-lg:[--start-x:0px] lg:[--start-x:150px]" },
  // Left 2 (Same as Left 1)
  { transform: "lg:-rotate-[6deg] lg:translate-y-[10px]", startX: "max-lg:[--start-x:0px] lg:[--start-x:80px]" },
  // Right 1 (Opposite to Left 1)
  { transform: "lg:rotate-[6deg] lg:-translate-y-[5px]", startX: "max-lg:[--start-x:0px] lg:[--start-x:-150px]" },
  // Right 2 (Opposite to Left 2, same as Right 1)
  { transform: "lg:rotate-[6deg] lg:translate-y-[10px]", startX: "max-lg:[--start-x:0px] lg:[--start-x:-80px]" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  // Center content falls back to 0px, cards will use their startX custom var
  hidden: { opacity: 0, y: 30, x: "var(--start-x, 0px)" },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: {
      duration: 0.8, // Slightly longer for the sweeping fan effect
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

// Inline Badge SVG component
export function BadgeIcon({ className = "" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 32 32" 
      className={className} 
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M31.908 26.249l-5.852-10.822c0.597-1.355 0.931-2.852 0.931-4.428 0-6.072-4.922-10.994-10.994-10.994-6.073 0-10.995 4.923-10.995 10.994 0 1.614 0.351 3.145 0.974 4.524l-5.878 10.721c-0.19 0.345-0.158 0.77 0.079 1.084 0.237 0.314 0.638 0.461 1.022 0.371l5.019-1.151 1.718 4.785c0.134 0.372 0.474 0.63 0.867 0.659 0.025 0.002 0.050 0.003 0.074 0.003 0.366 0 0.706-0.201 0.881-0.527l5.116-9.53c0.369 0.038 0.744 0.057 1.123 0.057 0.347 0 0.69-0.018 1.029-0.050l5.227 9.532c0.177 0.323 0.514 0.52 0.877 0.52 0.026 0 0.052-0.001 0.078-0.003 0.392-0.032 0.73-0.289 0.863-0.659l1.718-4.785 5.020 1.151c0.385 0.093 0.782-0.057 1.020-0.369s0.27-0.735 0.084-1.081zM9.056 28.542l-1.258-3.505c-0.172-0.477-0.671-0.754-1.165-0.637l-3.712 0.852 4.231-7.718c1.393 1.883 3.373 3.303 5.67 3.994zM7.007 10.999c0-4.955 4.032-8.986 8.986-8.986s8.985 4.031 8.985 8.986-4.031 8.986-8.986 8.986c-4.955 0-8.986-4.032-8.986-8.986zM25.367 24.4c-0.496-0.117-0.993 0.16-1.165 0.636l-1.267 3.53-3.849-7.017c2.357-0.691 4.386-2.148 5.797-4.085l4.214 7.791z" />
    </svg>
  );
}

export default function Certifications() {
  const sectionRef = useRef<HTMLDivElement>(null);
  // Detects when the user scrolls near the certifications section (150px before entering viewport)
  const isColorEnabled = useInView(sectionRef, { once: true, margin: "150px 0px 150px 0px" });

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (cert: CertificationEntry) => {
    const destination = cert.href || cert.image;
    window.open(destination, "_blank", "noopener,noreferrer");
  };

  // Main fanning animation uses the first 4 cards. The rest are modal-only.
  const leftCards = certificationsData.slice(0, 2);
  const rightCards = certificationsData.slice(2, 4);

  return (
    <Section
      id="certifications"
      className="bg-paper text-ink relative z-10 overflow-hidden"
      innerClassName="!px-4 sm:!px-8 md:!px-12 lg:!px-16 xl:!px-20"
    >
      <motion.div
        ref={sectionRef}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="fit-certs flex flex-col lg:grid lg:grid-cols-[1fr_minmax(320px,420px)_1fr] gap-12 lg:gap-8 items-center w-full"
      >
        
        {/* CENTER CONTENT (Rendered first on mobile via order classes) */}
        <div className="order-1 lg:order-2 flex flex-col items-center lg:items-center text-center w-full relative z-20">

          
          <motion.h2 variants={itemVariants} className="font-display text-4xl sm:text-5xl md:text-6xl font-black leading-[0.9] tracking-tight text-ink mb-6 flex flex-col items-center">
            <span>Certifications</span>
          </motion.h2>

          <motion.p variants={itemVariants} className="font-body text-sm sm:text-base text-ink/60 max-w-sm mb-6 leading-relaxed">
            Courses in front-end development, interface design, automation, and cybersecurity.<br />Because there is always more to learn.
          </motion.p>

          <motion.div variants={itemVariants} className="font-mono text-xs uppercase tracking-widest text-ink/50 mb-8 flex items-center justify-center gap-2 flex-wrap">
            <span>{certificationsData.length < 10 ? `0${certificationsData.length}` : certificationsData.length} CERTIFICATIONS</span>
            <span>•</span>
            <span>
              <CountUp to={totalSkills} /> SKILLS
            </span>
          </motion.div>

          <motion.button 
            variants={itemVariants}
            onClick={() => setIsModalOpen(true)}
            className="group relative inline-flex items-center justify-center font-mono text-xs sm:text-sm uppercase tracking-widest px-8 py-4 rounded-full border border-ink overflow-hidden transition-colors duration-300 hover:text-paper"
            data-cursor="large"
          >
            {/* Hover fill background */}
            <div className="absolute inset-0 bg-ink translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[0.16,1,0.3,1] z-0" />
            <span className="relative z-10 flex items-center gap-2">
              View All Credentials
              <span className="transform transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 inline-block text-lg leading-none">↗</span>
            </span>
          </motion.button>
        </div>

        {/* LEFT CARDS COLUMN */}
        <div className="order-2 lg:order-1 flex flex-col items-center lg:items-end gap-8 lg:gap-8 w-full relative z-10">
          {leftCards.map((cert, idx) => (
            <CertificationCard 
              key={cert.id} 
              cert={cert} 
              config={CARD_CONFIG[idx]} 
              isColorEnabled={isColorEnabled}
              onClick={() => handleCardClick(cert)}
            />
          ))}
        </div>

        {/* RIGHT CARDS COLUMN */}
        <div className="order-3 flex flex-col items-center lg:items-start gap-8 lg:gap-8 w-full relative z-10">
          {rightCards.map((cert, idx) => (
            <CertificationCard 
              key={cert.id} 
              cert={cert} 
              config={CARD_CONFIG[idx + leftCards.length]} 
              isColorEnabled={isColorEnabled}
              onClick={() => handleCardClick(cert)}
            />
          ))}
        </div>

      </motion.div>

      {/* Full-Screen Credentials Overlay */}
      <CredentialsModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        handleCardClick={handleCardClick}
        isColorEnabled={isColorEnabled}
      />
    </Section>
  );
}

function CertificationCard({ 
  cert, 
  config,
  isColorEnabled,
  onClick
}: { 
  cert: CertificationEntry, 
  config: { transform: string, startX: string },
  isColorEnabled: boolean,
  onClick: () => void
}) {
  return (
    <motion.div
      variants={itemVariants}
      className={`fit-cert-card group relative flex flex-col w-[280px] sm:w-[300px] flex-shrink-0 z-10 cursor-pointer ${config.startX}`}
      onClick={onClick}
      data-cursor="large"
    >
      <div 
        className={`w-full h-full flex flex-col relative bg-paper border border-ink/10 rounded-[24px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.03)] transition-all duration-500 ease-[0.16,1,0.3,1] ${config.transform} lg:group-hover:!rotate-0 lg:group-hover:!-translate-y-2 lg:group-hover:z-20`}
      >
        {/* Top Image Area */}
        <div className="relative w-full h-[140px] md:h-[150px] p-2">
          <div className="w-full h-full rounded-[16px] overflow-hidden relative bg-ink/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={cert.image} 
              alt={cert.title} 
              className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
                isColorEnabled ? "grayscale-0" : "grayscale"
              }`}
            />

            {/* Verified Tag - Fades in on hover */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 font-mono text-[10px] uppercase font-bold text-ink bg-paper/90 backdrop-blur-md px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {isVerified(cert) ? "Verified" : "Certificate"}
            </div>
          </div>

          {/* Overlapping Badge SVG with logo custom ring border */}
          <div className="absolute -bottom-5 right-6 w-12 h-12 z-10 drop-shadow-[0_4px_10px_rgba(0,0,0,0.08)]">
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

        {/* Content Area */}
        <div className="flex flex-col px-6 pt-8 pb-6 flex-grow">
          {/* Meta Row (Eyebrow colored to match company logo color) */}
          <div className="flex items-center gap-3 mb-3">
            <div 
              className="font-mono text-[10px] uppercase tracking-widest border rounded-full px-2.5 py-0.5 font-bold transition-all duration-300"
              style={{
                color: cert.color || "currentColor",
                borderColor: cert.color ? `${cert.color}35` : "rgba(0,0,0,0.15)",
                backgroundColor: cert.color ? `${cert.color}05` : "rgba(0,0,0,0.02)"
              }}
            >
              {cert.issuer}
            </div>
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-lg text-ink leading-tight mb-2 line-clamp-2">
            {cert.title}
          </h3>
        </div>

        {/* Divider */}
        <div className="relative w-full border-t border-dashed border-ink/15 my-2">
          {/* Notches */}
          <div className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-paper rounded-full border-r border-ink/15" />
          <div className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-paper rounded-full border-l border-ink/15" />
        </div>

        {/* Footer / CTA */}
        <div className="flex items-center justify-between px-6 py-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink/60 group-hover:text-ink transition-colors">
            Explore Credentials
          </span>
          <span className="font-display text-xl text-ink/40 transform transition-all duration-300 group-hover:text-ink group-hover:translate-x-1 group-hover:-translate-y-1">
            ↗
          </span>
        </div>
      </div>
    </motion.div>
  );
}
