"use client";

import Reveal from "../animations/Reveal";
import GlassCard from "./GlassCard";

export interface ProjectCardProps {
  className?: string;
  children?: React.ReactNode;
  title?: string;
  description?: string;
  tags?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export default function ProjectCard({
  className = "",
  children,
  title = "Creative Portfolio",
  description = "A modern digital experience.",
  tags = ["Next.js", "Motion"],
  githubUrl,
  liveUrl,
}: ProjectCardProps) {
  return (
    // <Reveal
    //   direction="up"
    //   distance={40}
    //   duration={0.8}
    //   delay={delay}
    //   once
    //   amount={0.2}
    //   className="h-full"
    // >
    <GlassCard
      className={`group flex h-full min-h-[300px] flex-col justify-between p-6 ${className}`}
    >
      {/* Project Information */}
      <div>
        <div className="mt-6">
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
              mt-4 text-sm leading-7
              text-brand-white/65
              [text-shadow:0_1px_4px_var(--color-overlay)]
            "
          >
            {description}
          </p>
        </div>
      </div>

      {/* Project Actions */}
      <div className="mt-8">
        <div className="mb-5 h-px w-full bg-brand-white/10" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="
                    rounded-md border border-brand-white/10
                    bg-brand-white/5 px-2.5 py-1.5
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

          {(githubUrl || liveUrl) && (
            <div className="flex shrink-0 items-center gap-3">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${title} on GitHub`}
                  className="
                    text-sm font-medium text-brand-white/70
                    transition-colors hover:text-brand-yellow
                  "
                >
                  Code ↗
                </a>
              )}

              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View live ${title}`}
                  className="
                    text-sm font-medium text-brand-white/70
                    transition-colors hover:text-brand-yellow
                  "
                >
                  Link ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {children}
    </GlassCard>
    // </Reveal>
  );
}
