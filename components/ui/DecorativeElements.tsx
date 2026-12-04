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

/**
 * The Logizon mark: navy rounded square, white "L", teal dot.
 * Drawn as SVG (rather than using /logizon-logo.png) so it stays crisp at
 * favicon-to-hero sizes — the PNG is a full lockup with heavy whitespace
 * padding, which renders tiny inside a 36px navbar slot and duplicates the
 * "Logizon" wordmark that already sits beside it.
 */
export function BrandLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logizon"
      className={className}
    >
      <rect width="100" height="100" rx="22" fill="#1B2559" />
      {/* L */}
      <path d="M19 18.5h19.1v46.6H64.3v15.1H19V18.5z" fill="#ffffff" />
      {/* Dot */}
      <circle cx="69.5" cy="31.3" r="11.4" fill="#2BB596" />
    </svg>
  );
}
