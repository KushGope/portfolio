"use client";

import React from "react";

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  hover?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  glow = true,
  hover = true,
}: GlassCardProps) {
  return (
    <article
      className={`
        group relative isolate overflow-hidden
        rounded-2xl
        border border-brand-white/10
        bg-brand-dark/70
        shadow-[0_8px_32px_var(--color-overlay)]
        backdrop-blur-lg
        transition-all duration-500 ease-out

        ${
          hover
            ? `
          hover:-translate-y-2
          hover:border-brand-white/15
          hover:bg-brand-dark/85
          hover:shadow-[0_16px_48px_var(--color-overlay)]
        `
            : ""
        }

        ${className}
      `}
    >
      {/* Ambient Yellow Glow */}
      {glow && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -right-20 -top-20
            h-48 w-48 rounded-full
            bg-brand-yellow/10 blur-3xl
            opacity-0 transition-opacity duration-700
            group-hover:opacity-100
          "
        />
      )}

      {/* Card Content */}
      <div className="relative z-10 h-full">{children}</div>
    </article>
  );
}
