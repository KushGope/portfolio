"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import type { NavItem } from "./Navbar";

interface UseNavbarStateOptions {
  navItems: NavItem[];
  defaultActiveId: string;
  scrollOffset?: number;
}

export function useNavbarState({
  navItems,
  defaultActiveId,
  scrollOffset = -92,
}: UseNavbarStateOptions) {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>(
    navItems[0]?.id ?? defaultActiveId,
  );

  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionElements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]?.target.id) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navItems]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen, lenis]);

  const scrollToTarget = useCallback(
    (e: React.MouseEvent<HTMLElement>, href: string, sectionId?: string) => {
      setIsMobileMenuOpen(false);

      if (!href.startsWith("#")) return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      if (sectionId) {
        setActiveSection(sectionId);
      }

      if (lenis) {
        lenis.scrollTo(href, { offset: scrollOffset });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis, scrollOffset],
  );

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  return {
    isScrolled,
    isMobileMenuOpen,
    activeSection,
    toggleMobileMenu,
    scrollToTarget,
  };
}