"use client";

import { createContext, useContext } from "react";

export interface SlideshowCtx {
  /** Index of the currently visible section (0 = Hero, 5 = Contact) */
  currentIndex: number;
  previousIndex: number;
  totalSections: number;
  goToSection: (index: number) => void;
}

export const SlideshowContext = createContext<SlideshowCtx>({
  currentIndex: 0,
  previousIndex: 0,
  totalSections: 6,
  goToSection: () => {},
});

export const useSlideshowContext = () => useContext(SlideshowContext);
