import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function Button({ children, className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`hover-invert font-mono px-4 py-2 border border-ink bg-transparent cursor-pointer text-xs uppercase tracking-wider transition-all select-none ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
