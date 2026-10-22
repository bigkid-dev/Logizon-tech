"use client";
import React from "react";

export function PurpleSquiggle({ className = "w-20 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 114 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M6 36C18 36 18 12 30 12C42 12 42 30 54 30C66 30 66 6 78 6C90 6 90 24 102 24C108 24 110 20 112 18"
        stroke="#A5B4FC"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function YellowSquiggle({ className = "w-20 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 114 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M4 14C16 14 16 34 28 34C40 34 40 12 52 12C64 12 64 32 76 32C88 32 88 10 100 10C106 10 108 14 110 16"
        stroke="#FDE68A"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DotGrid({ rows = 4, cols = 5, className = "" }: { rows?: number; cols?: number; className?: string }) {
  return (
    <div className={`grid gap-2 pointer-events-none opacity-40 ${className}`} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {Array.from({ length: rows * cols }).map((_, i) => (
        <span key={i} className="w-1.5 h-1.5 rounded-full bg-slate-400" />
      ))}
    </div>
  );
}

export function PinkTriangle({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <polygon points="20,4 36,36 4,36" stroke="#F472B6" strokeWidth="3" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

export function YellowPlus({ className = "w-5 h-5 text-amber-400" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className={className}>
      <line x1="12" y1="4" x2="12" y2="20" />
      <line x1="4" y1="12" x2="20" y2="12" />
    </svg>
  );
}

export function BrandLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
        <rect width="44" height="44" rx="12" fill="#6C5CE7" />
        <path
          d="M14 16C14 13.7909 15.7909 12 18 12H24C27.3137 12 30 14.6863 30 18C30 20.8 28.1 23.1 25.5 23.8C28.5 24.6 30.5 27.3 30.5 30.5C30.5 34.1 27.6 37 24 37H16C14.8954 37 14 36.1046 14 35V16Z"
          fill="white"
          fillOpacity="0.15"
        />
        <path
          d="M17 15C17 13.8954 17.8954 13 19 13H24C26.7614 13 29 15.2386 29 18C29 20.7614 26.7614 23 24 23H17V15Z"
          fill="white"
        />
        <path
          d="M20 22H25C27.7614 22 30 24.2386 30 27C30 29.7614 27.7614 32 25 32H19C17.8954 32 17 31.1046 17 30V22H20Z"
          fill="#FBBF24"
        />
      </svg>
    </div>
  );
}
