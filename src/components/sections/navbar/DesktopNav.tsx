"use client";

import React from "react";
import Link from "next/link";
import Button from "../../ui/Button";
import type { NavItem } from "./Navbar";

interface DesktopNavProps {
  navItems: NavItem[];
  activeSection: string;
  ctaLabel: string;
  ctaHref: string;
  onNavigate: (
    e: React.MouseEvent<HTMLElement>,
    href: string,
    sectionId?: string,
  ) => void;
}

export default function DesktopNav({
  navItems,
  activeSection,
  ctaLabel,
  ctaHref,
  onNavigate,
}: DesktopNavProps) {
  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden md:flex items-center gap-1 lg:gap-2"
    >
      <ul className="flex items-center gap-1 lg:gap-1.5">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                onClick={(e) => onNavigate(e, item.href, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`px-3 py-1.5 text-sm font-medium rounded-xl no-underline hover:no-underline focus:no-underline transition-colors duration-200 [text-shadow:0_1px_2px_rgba(0,0,0,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow ${
                  isActive
                    ? "text-brand-yellow bg-white/10"
                    : "text-brand-white/90 hover:text-brand-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="ml-2 pl-2.5 border-l border-white/15">
        <Button
          href={ctaHref}
          onClick={(e) => onNavigate(e, ctaHref)}
          variant="primary"
          size="sm"
        >
          {ctaLabel}
        </Button>
      </div>
    </nav>
  );
}
