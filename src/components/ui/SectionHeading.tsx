"use client";

export type SectionHeadingAlignment = "left" | "center" | "right";

export interface SectionHeadingProps {
  title: string;
  alignment?: SectionHeadingAlignment;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export default function SectionHeading({
  title,
  alignment = "left",
  actionLabel,
  actionHref,
  className = "",
}: SectionHeadingProps) {
  const alignmentClasses: Record<SectionHeadingAlignment, string> = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  };

  return (
    <div
      className={`
      relative isolate flex flex-col gap-2
      rounded-xl
      border border-white/10
      bg-minion-black/40
      px-4 py-3 sm:px-5 sm:py-4 
      shadow-lg
      backdrop-blur-sm
      ${alignmentClasses[alignment]}
      ${className}
    `}
    >
      <h2 className="text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl lg:text-3xl">
        {title}
        <span className="text-brand-yellow">.</span>
      </h2>

      <div
        className={`
        h-1 w-12 rounded-full bg-brand-yellow
        ${alignment === "center" ? "mx-auto" : ""}
        ${alignment === "right" ? "ml-auto" : ""}
      `}
      />

      {actionLabel && actionHref && (
        <a
          href={actionHref}
          className="text-xs sm:text-sm font-medium text-brand-yellow transition-colors hover:text-white"
        >
          {actionLabel} →
        </a>
      )}
    </div>
  );
}
