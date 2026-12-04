"use client";

import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  brandName: string;
  homeHref: string;
  homeId: string;
  onNavigate: (
    e: React.MouseEvent<HTMLElement>,
    href: string,
    sectionId?: string,
  ) => void;
}

export default function BrandLogo({
  brandName,
  homeHref,
  homeId,
  onNavigate,
}: BrandLogoProps) {
  return (
    <Link
      href={homeHref}
      onClick={(e) => onNavigate(e, homeHref, homeId)}
      className="group inline-flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-brand-white no-underline hover:no-underline focus:no-underline [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded-md"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-brand-yellow transition-transform duration-200 group-hover:scale-125" />
      <span>{brandName}</span>
    </Link>
  );
}
