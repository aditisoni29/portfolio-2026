"use client";

import React, { createContext, useContext, useCallback, useMemo, useRef, useEffect } from "react";

export type ThemeMode = "light" | "dark";

export interface ThemeContextType {
  setTheme: (theme: ThemeMode) => void;
}

export const ThemeContext = createContext<ThemeContextType | null>(null);

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeContext must be used within a ThemeProvider");
  }
  return context;
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const currentThemeRef = useRef<ThemeMode>("light");

  // The theme lives on <html data-theme> and is applied via CSS only, so
  // flipping it never triggers a React re-render of the consumers.
  const setTheme = useCallback((newTheme: ThemeMode) => {
    if (currentThemeRef.current === newTheme) return;
    currentThemeRef.current = newTheme;
    document.documentElement.setAttribute("data-theme", newTheme);
  }, []);

  // Ensure default theme attribute is applied on mount
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
  }, []);

  const value = useMemo(() => ({ setTheme }), [setTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}
