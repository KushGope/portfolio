"use client";

import React from "react";
import Link from "next/link";
import Button from "../../ui/Button";
import type { NavItem } from "./Navbar";
// import { NavItem } from "./Navbar";

interface MobileDrawerProps {
  id: string;
  isOpen: boolean;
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

export default function MobileDrawer({
  id,
  isOpen,
  navItems,
  activeSection,
  ctaLabel,
  ctaHref,
  onNavigate,
}: MobileDrawerProps) {
  return (
    <div
      id={id}
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={`md:hidden fixed inset-x-4 top-20 bottom-4 transition-all duration-300 ease-out ${
        isOpen
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-3 pointer-events-none"
      }`}
    >
      <div className="h-full w-full overflow-y-auto rounded-2xl bg-brand-dark/95 backdrop-blur-2xl border border-white/15 shadow-2xl px-5 py-6 flex flex-col justify-between">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={(e) => onNavigate(e, item.href, item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold no-underline hover:no-underline focus:no-underline transition-colors duration-200 ${
                    isActive
                      ? "bg-white/10 text-brand-yellow"
                      : "text-brand-white hover:bg-white/10"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="pt-5 border-t border-white/10">
          <Button
            href={ctaHref}
            onClick={(e) => onNavigate(e, ctaHref)}
            variant="primary"
            size="md"
            className="w-full"
          >
            {ctaLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function MenuToggleIcon({ isOpen }: { isOpen: boolean }) {
  return isOpen ? (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ) : (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
