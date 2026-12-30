"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useThemeContext } from "@/components/ui/ThemeContext";
import Section from "@/components/ui/Section";
import { specializationData } from "@/content/specialization";

export default function Specialization() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { setTheme } = useThemeContext();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest >= 0.4) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  });

  const { scrollYProgress: sectionScrollY } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  // Shift the stack collectively upward by 18vh as the cards stack to ensure full visibility of the active card
  const stackY = useTransform(sectionScrollY, [0.15, 0.85], ["0vh", "-18vh"]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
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
    <div ref={sectionRef}>
      <Section id="specialization" className="!pb-0">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mb-16 flex flex-col xl:flex-row xl:items-center gap-6 xl:gap-12"
        >
          <motion.h2 variants={itemVariants} className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.88] tracking-tight text-ink flex-shrink-0">
            I specialize in
          </motion.h2>

          <motion.div variants={itemVariants} className="hidden xl:block w-[1px] h-24 bg-ink/20 self-center" />

          <motion.p variants={itemVariants} className="font-body text-base md:text-lg text-ink/70 max-w-xl mt-4 xl:mt-0 leading-relaxed">
            {specializationData.subtitle}
          </motion.p>
        </motion.div>

        {/* Stacking Layout */}
        <motion.div style={{ y: stackY }} className="relative w-full mt-12 md:mt-24 z-10 flex flex-col">
          {specializationData.cards.map((item, index) => {
            // Shrinking margin-bottom array to dictate scroll distance before next item arrives
            const mbValues = ["10rem", "7rem", "2rem"];
            const mb = mbValues[index] || "2rem";

            return (
              <div
                key={item.id}
                className="sticky w-full bg-paper border-t border-ink/20 pb-12"
                style={{
                  top: `calc(12vh + ${index * 6}rem)`,
                  marginBottom: mb,
                  zIndex: 10 + index
                }}
              >
                {/* Header Container */}
                <div className="flex flex-row items-start pt-6 md:pt-8 min-h-[4.5rem] md:min-h-[6rem] h-auto">
                  <div className="w-[15%] md:w-[15%] font-mono text-lg md:text-xl font-bold text-ink/40 uppercase leading-none mt-1">
                    ({item.id})
                  </div>
                  <div className="w-[85%] md:w-[85%] pr-4">
                    <h3 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-ink leading-none">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Content Box */}
                <div className="flex flex-row">
                  <div className="w-[15%] md:w-[15%] hidden sm:block"></div>
                  <div className="w-full sm:w-[85%] md:w-[85%] pb-8 md:pb-16 pr-4 md:pr-16 pt-4 md:pt-8">
                    <p className="font-body text-lg md:text-xl lg:text-2xl text-ink/70 leading-relaxed max-w-2xl">
                      {item.desc}
                    </p>

                    <ul className="font-mono text-sm md:text-base text-ink/70 flex flex-col gap-4 mt-12 md:mt-16 max-w-xl">
                      {item.sublist.map((sub, i) => {
                        const prefix = (i + 1).toString().padStart(2, '0'); // "01", "02", "03"
                        return (
                          <li key={i} className="flex gap-6 items-start border-b border-ink/10 pb-4">
                            <span className="opacity-40 font-mono">{prefix}</span>
                            <span>{sub}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </Section>
    </div>
  );
}
