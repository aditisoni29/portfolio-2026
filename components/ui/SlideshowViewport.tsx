"use client";

import React from "react";

/**
 * Viewport container for smooth scrolling layout.
 * Replaced previous discrete transform strip with natural vertical layout.
 */
export default function SlideshowViewport({ children }: { children: React.ReactNode }) {
  return (
    <main className="w-full relative flex flex-col">
      {children}
    </main>
  );
}
