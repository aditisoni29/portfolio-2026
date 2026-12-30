import React from "react";

// Slideshow Section: full-viewport section shell for slideshow layout.
// The section itself is 100vh x 100vw and does not shrink in the slide strip.
// Content is centered and constrained for readability inside an inner wrapper.
// Sections that need internal scrolling (Projects) pass overflowInner="auto".
export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  children: React.ReactNode;
  /** Extra classes forwarded to the inner content wrapper (not the section shell) */
  innerClassName?: string;
  /** Allow the inner content area to scroll if content overflows (for Projects placeholder) */
  overflowInner?: "hidden" | "auto";
}

export default function Section({
  id,
  children,
  className = "",
  innerClassName = "",
  overflowInner = "hidden",
  ...props
}: SectionProps) {
  const isHero = id === "hero";
  return (
    <section
      id={id}
      className={`${isHero ? "min-h-screen" : "min-h-screen py-16"} w-full flex flex-col justify-center relative ${className}`}
      {...props}
    >
      <div
        className={`w-full text-left pl-4 sm:pl-8 md:pl-12 lg:pl-16 xl:pl-20 pr-8 sm:pr-16 md:pr-28 lg:pr-44 xl:pr-56 ${overflowInner === "auto" ? "overflow-y-auto" : ""} ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
