"use client";

import React from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-blue text-brand-white shadow-sm hover:bg-brand-blue/90 hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-white/10 text-brand-white border border-white/15 hover:bg-white/20",
  ghost: "bg-transparent text-brand-white hover:bg-white/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-base",
  lg: "px-6 py-3.5 text-base",
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  className = "",
  onClick,
}: ButtonProps) {
  const combinedClasses = [
    "inline-flex items-center justify-center rounded-xl font-semibold",
    "no-underline hover:no-underline focus:no-underline active:no-underline",
    "transition-all duration-200",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow",
    "disabled:opacity-50 disabled:pointer-events-none",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        className={combinedClasses}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={combinedClasses}
    >
      {children}
    </button>
  );
}
