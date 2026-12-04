"use client";

import Reveal from "../animations/Reveal";
import GlassCard from "./GlassCard";

export interface ProjectCardProps {
  className?: string;
  children?: React.ReactNode;
  delay?: number;
  title?: string;
  description?: string;
  number?: string;
  tags?: string[];
  category?: string;
}

export default function ProjectCard({
  className = "",
  children,
  delay = 0,
  title = "Creative Portfolio",
  description = "A modern digital experience.",
  number = "01",
  tags = ["Next.js", "Motion"],
  category = "Featured",
}: ProjectCardProps) {
  return (
    <Reveal
      direction="up"
      distance={40}
      duration={0.8}
      delay={delay}
      once
      amount={0.2}
      className="h-full"
    >
      <GlassCard
        className={`flex h-full min-w-[680px] min-h-[480px] flex-col justify-between p-6 ${className}`}
      >
        {/* Project Information */}
        <div>
          <div className="flex items-center justify-between">
            <span
              className="
              text-sm font-medium tracking-widest
              text-brand-white/60
              [text-shadow:0_1px_4px_var(--color-overlay)]
            "
            >
              PROJECT / {number}
            </span>

            <span
              className="
              rounded-full border border-brand-white/10
              bg-brand-white/5 px-3 py-1
              text-xs font-medium text-brand-yellow
              backdrop-blur-md
            "
            >
              {category}
            </span>
          </div>

          <div className="mt-12">
            <h2
              className="
              text-2xl font-bold tracking-tight
              text-brand-white
              [text-shadow:0_2px_8px_var(--color-overlay)]
              transition-colors duration-300
              group-hover:text-brand-yellow
            "
            >
              {title}
            </h2>

            <p
              className="
              mt-3 text-sm leading-6
              text-brand-white/65
              [text-shadow:0_1px_4px_var(--color-overlay)]
            "
            >
              {description}
            </p>
          </div>
        </div>

        {/* Project Actions */}
        <div className="mt-12">
          <div className="mb-5 h-px w-full bg-brand-white/10" />

          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="
                    rounded-md border border-brand-white/10
                    bg-brand-white/5 px-2 py-1
                    text-xs text-brand-white/70
                    backdrop-blur-sm
                    transition-colors duration-300
                    group-hover:border-brand-yellow/20
                  "
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              type="button"
              className="
                shrink-0 rounded-full
                border border-brand-white/15
                bg-brand-white/5 px-4 py-2
                text-sm font-medium text-brand-white
                backdrop-blur-md
                transition-all duration-300
                hover:border-brand-yellow
                hover:bg-brand-yellow
                hover:text-brand-dark
              "
            >
              Explore <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        {children}
      </GlassCard>
    </Reveal>
  );
}
