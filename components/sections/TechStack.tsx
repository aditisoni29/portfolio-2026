import { techStackData } from "@/content/techStack";
import Section from "@/components/ui/Section";
import ScrollTextReveal from "@/components/ui/ScrollTextReveal";
import TextScramble from "@/components/ui/TextScramble";

export default function TechStack() {
  return (
    <Section 
      id="tech-stack" 
      className="bg-paper text-ink relative z-10"
      innerClassName="!pr-4 sm:!pr-8 md:!pr-12 lg:!pr-16 xl:!pr-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
        
        {/* Left Column: Tech Stack Data */}
        <div className="lg:col-span-8 order-2 lg:order-1 w-full mt-12 lg:mt-0">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-4 w-full">
            {techStackData.map((categoryData, idx) => (
              <div 
                key={idx} 
                className="relative flex flex-col w-full max-sm:p-5 max-sm:rounded-2xl max-sm:border max-sm:border-ink/15 max-sm:bg-paper/80 max-sm:shadow-sm"
              >
                
                {/* Subtle vertical separator perfectly centered in the gap on desktop */}
                {idx > 0 && (
                  <div className="hidden sm:block absolute left-[-1.5rem] lg:left-[-2rem] top-0 w-px h-32 bg-gradient-to-b from-transparent via-ink/20 to-transparent pointer-events-none" />
                )}

                {/* Category label */}
                <div className="font-mono text-xs sm:text-sm uppercase tracking-widest text-ink/50 mb-4 sm:mb-8 w-full text-left max-sm:pb-2.5 max-sm:border-b max-sm:border-ink/10 font-bold">
                  {categoryData.category}
                </div>
                
                {/* Skills list: pills on mobile, clean plain lines on desktop */}
                <ul className="flex flex-row flex-wrap gap-2 sm:flex-col sm:gap-4 font-mono text-sm md:text-base text-ink/70 text-left">
                  {categoryData.skills.map((skill, skillIdx) => (
                    <li 
                      key={skillIdx}
                      className="max-sm:px-3 max-sm:py-1.5 max-sm:rounded-lg max-sm:border max-sm:border-ink/10 max-sm:bg-ink/[0.03] max-sm:text-xs"
                    >
                      <TextScramble 
                        text={skill} 
                        delay={skillIdx * 80} 
                        speed={45}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Title Region */}
        <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col items-end text-right justify-start w-full">
          {/* Eyebrow tag removed per user request */}
          
          {/* Strictly Right-aligned title */}
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.88] tracking-tight text-ink text-right flex flex-col items-end">
            <span>
              <ScrollTextReveal text="Tech Stack I've" />
            </span>
            <em className="italic font-bold tracking-normal text-ink/90 mt-1 sm:mt-2">
              <ScrollTextReveal text="learned" />
            </em>
          </h2>
        </div>

      </div>
    </Section>
  );
}
