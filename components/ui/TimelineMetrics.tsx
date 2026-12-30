"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projectsData } from "@/content/projects";
import SharedCountUp from "@/components/ui/CountUp";

function CountUp(props: { to: number; duration?: number; suffix?: string }) {
  return (
    <SharedCountUp
      {...props}
      className="font-display font-black text-3xl md:text-4xl text-ink"
    />
  );
}

export default function TimelineMetrics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <div 
      ref={containerRef}
      className="grid grid-cols-2 gap-3 w-[360px] md:w-[420px]"
    >
      {/* Column 1 */}
      <div className="flex flex-col gap-3">
        {/* Projects Card */}
        <motion.div 
          className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 flex flex-col justify-between h-[120px]"
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex justify-between items-start w-full">
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink/40">[ Projects ]</span>
            <span className="font-mono text-[10px] text-ink/60">↗</span>
          </div>
          <div className="flex flex-col">
            <CountUp to={projectsData.length} />
            <span className="font-body text-xs text-ink/60 mt-1">Projects So Far</span>
          </div>
        </motion.div>

        {/* Design Card */}
        <motion.div 
          className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 flex flex-col justify-between h-[160px]"
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex justify-between items-start w-full">
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink/40">[ Design ]</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="flex flex-col">
            <CountUp to={40} suffix="+" />
            <span className="font-body text-xs text-ink/60 mt-1">Design Deliverables</span>
            <p className="font-mono text-[8px] text-ink/30 mt-2">A3LOGICS INTERNSHIP</p>
          </div>
        </motion.div>
      </div>

      {/* Column 2 */}
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          {/* Websites Card */}
          <motion.div 
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-3.5 flex flex-col justify-between h-[120px]"
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink/40">[ Shipped ]</span>
            <div className="flex flex-col">
              <CountUp to={2} />
              <span className="font-body text-[10px] text-ink/60 mt-1">Websites Deployed</span>
            </div>
          </motion.div>

          {/* Hackathons Card */}
          <motion.div 
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-3.5 flex flex-col justify-between h-[120px]"
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink/40">[ Builds ]</span>
            <div className="flex flex-col">
              <CountUp to={2} />
              <span className="font-body text-[10px] text-ink/60 mt-1">Hackathons Participated</span>
            </div>
          </motion.div>
        </div>

        {/* Organizations Card */}
        <motion.div 
          className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 flex flex-col justify-between h-[160px]"
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="flex justify-between items-start w-full">
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink/40">[ Collaborations ]</span>
            <span className="font-mono text-[10px] text-ink/60">🤝</span>
          </div>
          <div className="flex flex-col">
            <CountUp to={5} />
            <span className="font-body text-xs text-ink/60 mt-1">Companies Worked With</span>
            <p className="font-mono text-[8px] text-ink/30 mt-2">INTERNSHIPS & FULL-TIME</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
